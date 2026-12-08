/*
 * util.js — utilitários compartilhados e o registro de conteúdo.
 *
 * Todos os arquivos do projeto são scripts clássicos (sem "import"), para que o
 * site funcione até abrindo o index.html direto do disco. Cada arquivo se
 * pendura no objeto global AC ("Aprenda C") e fica dentro de uma função
 * imediatamente executada, para não vazar variáveis para o escopo global.
 */
(function (AC) {
  'use strict';

  /* ---------- Texto e HTML ---------- */

  const MAPA_ESCAPE = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  /** Escapa texto para ser inserido com segurança dentro de HTML. */
  function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, (c) => MAPA_ESCAPE[c]);
  }

  /** Remove acentos, espaços repetidos e diferenças de maiúsculas. */
  function normalizar(texto) {
    return String(texto)
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  /** Remove as tags de um trecho de HTML (usado na busca). */
  function textoDeHtml(html) {
    return String(html).replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
  }

  /* ---------- Números e sorteio ---------- */

  /** Hash de 32 bits (FNV-1a) de um texto: identifica versões de exercícios. */
  function hash(texto) {
    let h = 0x811c9dc5;
    const s = String(texto);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16).padStart(8, '0');
  }

  /** Gerador pseudoaleatório determinístico (mulberry32): mesma semente, mesma sequência. */
  function geradorAleatorio(semente) {
    let a = (typeof semente === 'number' ? semente : parseInt(hash(semente), 16)) >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /** Embaralha uma cópia do vetor (Fisher-Yates) usando o gerador dado. */
  function embaralhar(vetor, aleatorio) {
    const copia = vetor.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(aleatorio() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  /* ---------- Datas e durações ---------- */

  /** Data local no formato AAAA-MM-DD (chave dos registros diários). */
  function diaLocal(data) {
    const d = data ? new Date(data) : new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
  }

  /** "1 h 05 min", "12 min" ou "menos de 1 min". */
  function formatarDuracao(ms) {
    const minutos = Math.floor((ms || 0) / 60000);
    if (minutos < 1) return traduzir('menos de 1 min');
    const h = Math.floor(minutos / 60);
    const m = minutos % 60;
    if (h === 0) return `${m} min`;
    return `${h} h ${String(m).padStart(2, '0')} min`;
  }

  /** "17/11/2026 às 20:31". */
  function formatarDataHora(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const locale = AC.i18n ? AC.i18n.locale : 'pt-BR';
    const data = d.toLocaleDateString(locale);
    const hora = d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    return traduzir('{data} às {hora}', { data, hora });
  }

  function porcentagem(parte, total) {
    if (!total) return 0;
    return Math.round((parte / total) * 100);
  }

  /** Concordância simples: plural(1, 'aula', 'aulas') → "1 aula". */
  function plural(n, singular, pluralTexto) {
    return `${n} ${n === 1 ? singular : pluralTexto}`;
  }

  /* ---------- Registro de conteúdo (um registro por idioma; ver i18n.js) ---------- */

  /** Registra uma aula e os exercícios que pertencem a ela, no idioma indicado (padrão: português). */
  function registrarAula(aula, exercicios, idioma) {
    const registro = AC.conteudos[idioma || 'pt'];
    if (registro.aulas[aula.id]) throw new Error(`Aula duplicada: ${aula.id} (${idioma || 'pt'})`);
    // Aulas da trilha Elixir separam exercícios guiados e independentes; para concluir a aula, valem todos.
    if (aula.secoes.guiados) aula.secoes.exercicios = aula.secoes.guiados.concat(aula.secoes.independentes || []);
    registro.aulas[aula.id] = aula;
    (exercicios || []).forEach((ex) => registrarExercicio(Object.assign({ aula: aula.id }, ex), idioma));
  }

  function registrarExercicio(ex, idioma) {
    const registro = AC.conteudos[idioma || 'pt'];
    if (registro.exercicios[ex.id]) throw new Error(`Exercício duplicado: ${ex.id} (${idioma || 'pt'})`);
    registro.exercicios[ex.id] = ex;
  }

  /** Versão de um exercício: muda sempre que o enunciado ou o gabarito mudam. */
  function versaoExercicio(ex) {
    return hash(JSON.stringify(ex));
  }

  /** Tradução tardia: util.js carrega antes de i18n.js. */
  function traduzir(chave, params) {
    if (AC.i18n) return AC.i18n.t(chave, params);
    return chave.replace(/\{(\w+)\}/g, (m, k) => (params && params[k] !== undefined ? String(params[k]) : m));
  }

  AC.util = {
    escapar,
    normalizar,
    textoDeHtml,
    hash,
    geradorAleatorio,
    embaralhar,
    diaLocal,
    formatarDuracao,
    formatarDataHora,
    porcentagem,
    plural,
    registrarAula,
    registrarExercicio,
    versaoExercicio,
  };
})(globalThis.AC = globalThis.AC || {});
