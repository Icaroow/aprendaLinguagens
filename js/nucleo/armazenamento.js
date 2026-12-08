/*
 * armazenamento.js — guarda o estado do estudante.
 *
 * Duas camadas:
 *  1. localStorage do navegador: sempre usado, inclusive abrindo o site direto
 *     do disco. É rápido, mas pertence a um navegador só.
 *  2. Conta Claude: quando o site roda como página publicada no claude.ai, o
 *     estado também é gravado no armazenamento privado da sua conta, que
 *     sobrevive a limpezas do navegador e acompanha você em outros aparelhos.
 *
 * O estado inteiro é um único objeto JSON. Ao conectar com a conta, vale a
 * versão alterada por último (campo atualizadoEm).
 */
(function (AC) {
  'use strict';

  const CHAVE = 'aprenda-c:v1';
  const VERSAO = 1;
  const MAX_TENTATIVAS = 1000;
  const LIMITE_NUVEM = 240000; // bytes; o documento da conta aceita até 256 KiB
  const ESPERA_NUVEM_MS = 2000;
  const t = (chave, params) => (AC.i18n ? AC.i18n.t(chave, params) : chave);

  function estadoInicial() {
    const agora = new Date().toISOString();
    return {
      versao: VERSAO,
      criadoEm: agora,
      atualizadoEm: agora,
      perfil: null,
      preferencias: { tema: 'auto', escala: 1, idioma: null },
      aulas: {},
      tentativas: [],
      estatisticasEx: {},
      dicas: {},
      solucoesVistas: {},
      avaliacoes: [],
      avaliacaoEmAndamento: {},
      notas: {},
      estudo: { totalMs: 0, dias: {} },
      conquistas: {},
    };
  }

  /** Completa campos ausentes (estados antigos ou importados) sem perder dados. */
  function migrar(bruto) {
    const base = estadoInicial();
    if (!bruto || typeof bruto !== 'object') return base;
    const estado = Object.assign(base, bruto);
    estado.preferencias = Object.assign(estadoInicial().preferencias, bruto.preferencias || {});
    estado.estudo = Object.assign({ totalMs: 0, dias: {} }, bruto.estudo || {});
    ['aulas', 'estatisticasEx', 'dicas', 'solucoesVistas', 'avaliacaoEmAndamento', 'notas', 'conquistas']
      .forEach((campo) => { if (!estado[campo] || typeof estado[campo] !== 'object') estado[campo] = {}; });
    ['tentativas', 'avaliacoes'].forEach((campo) => { if (!Array.isArray(estado[campo])) estado[campo] = []; });
    estado.versao = VERSAO;
    return estado;
  }

  /* ---------- Camada local ---------- */

  let localDisponivel = true;

  function lerLocal() {
    try {
      const texto = globalThis.localStorage.getItem(CHAVE);
      return texto ? JSON.parse(texto) : null;
    } catch (e) {
      localDisponivel = false;
      return null;
    }
  }

  function gravarLocal(estado) {
    try {
      globalThis.localStorage.setItem(CHAVE, JSON.stringify(estado));
      localDisponivel = true;
    } catch (e) {
      localDisponivel = false;
    }
  }

  /* ---------- Estado em memória e avisos de mudança ---------- */

  let estado = estadoInicial();
  const ouvintes = new Set();

  function avisar(origem) {
    ouvintes.forEach((fn) => {
      try { fn(estado, origem); } catch (e) { console.error(e); }
    });
  }

  function iniciar() {
    estado = migrar(lerLocal());
    return estado;
  }

  /**
   * Única forma de alterar o estado: recebe uma função que modifica o rascunho.
   * Grava localmente na hora e agenda a gravação na conta.
   */
  function alterar(fn, opcoes) {
    fn(estado);
    if (estado.tentativas.length > MAX_TENTATIVAS) {
      estado.tentativas = estado.tentativas.slice(-MAX_TENTATIVAS);
    }
    estado.atualizadoEm = new Date().toISOString();
    gravarLocal(estado);
    agendarNuvem();
    if (!(opcoes && opcoes.silencioso)) avisar('local');
    return estado;
  }

  function ouvir(fn) {
    ouvintes.add(fn);
    return () => ouvintes.delete(fn);
  }

  /* ---------- Exportar, importar, apagar ---------- */

  function exportar() {
    return JSON.stringify({ formato: 'aprenda-c', versao: VERSAO, exportadoEm: new Date().toISOString(), estado }, null, 2);
  }

  /** Lança um erro com mensagem clara se o texto não for uma cópia válida. */
  function importar(texto) {
    let dados;
    try {
      dados = JSON.parse(texto);
    } catch (e) {
      throw new Error(t('O arquivo não é um JSON válido. Use um arquivo gerado em "Fazer uma cópia".'));
    }
    if (!dados || dados.formato !== 'aprenda-c' || !dados.estado || typeof dados.estado !== 'object') {
      throw new Error(t('Este arquivo não é uma cópia do Aprenda C.'));
    }
    estado = migrar(dados.estado);
    estado.atualizadoEm = new Date().toISOString();
    gravarLocal(estado);
    agendarNuvem();
    avisar('importacao');
    return estado;
  }

  function apagarTudo() {
    estado = estadoInicial();
    gravarLocal(estado);
    agendarNuvem();
    avisar('apagar');
  }

  /* ---------- Camada da conta Claude ---------- */

  const nuvem = { situacao: 'inativa', mensagem: '', ref: null, timer: null, gravando: null, ultimoEnviado: '' };

  function definirSituacao(situacao, mensagem) {
    nuvem.situacao = situacao;
    nuvem.mensagem = mensagem || '';
    avisar('situacao');
  }

  function comTempoLimite(promessa, ms) {
    return Promise.race([
      promessa,
      new Promise((_, rejeitar) => setTimeout(() => rejeitar({ code: 'tempo_esgotado' }), ms)),
    ]);
  }

  /** Reduz o histórico de tentativas até o estado caber no documento da conta. */
  function serializarParaNuvem() {
    let copia = estado;
    let json = JSON.stringify(copia);
    while (json.length > LIMITE_NUVEM && copia.tentativas.length > 50) {
      copia = Object.assign({}, copia, { tentativas: copia.tentativas.slice(Math.ceil(copia.tentativas.length / 4)) });
      json = JSON.stringify(copia);
    }
    return json;
  }

  async function conectarNuvem() {
    // Na página publicada, o objeto "claude" pode surgir um instante depois dos scripts.
    let claude = globalThis.claude;
    for (let i = 0; i < 8 && !(claude && typeof claude.use === 'function') && globalThis.self !== globalThis.top; i++) {
      await new Promise((r) => setTimeout(r, 250));
      claude = globalThis.claude;
    }
    if (!claude || typeof claude.use !== 'function') {
      definirSituacao('inativa');
      return;
    }
    definirSituacao('conectando');
    try {
      const [db, usuario] = await Promise.all([claude.use('db'), claude.use('user')]);
      if (!db || !usuario) {
        definirSituacao('inativa');
        return;
      }
      const id = await usuario.id();
      if (!id) {
        definirSituacao('inativa');
        return;
      }
      nuvem.ref = db.collection('data/users/' + id).doc('progresso');
      const foto = await comTempoLimite(nuvem.ref.get(), 10000);
      if (foto.exists) {
        const remoto = foto.data();
        const local = estado;
        const remotoMaisNovo = remoto && remoto.json && remoto.atualizadoEm && remoto.atualizadoEm > local.atualizadoEm;
        const localVazio = !local.perfil;
        if (remoto && remoto.json && (remotoMaisNovo || localVazio)) {
          estado = migrar(JSON.parse(remoto.json));
          gravarLocal(estado);
          nuvem.ultimoEnviado = remoto.json;
          definirSituacao('ativa');
          avisar('nuvem');
          return;
        }
      }
      definirSituacao('ativa');
      if (estado.perfil) await enviarNuvem();
    } catch (erro) {
      nuvem.ref = null;
      definirSituacao('erro', mensagemDeErro(erro));
    }
  }

  function mensagemDeErro(erro) {
    const codigo = erro && erro.code;
    if (codigo === 'tempo_esgotado' || codigo === 'unavailable') {
      return t('Sua conta não respondeu agora. O progresso continua salvo neste navegador.');
    }
    if (codigo === 'quota_exceeded') return t('O espaço da conta para este site acabou. Faça uma cópia em arquivo.');
    if (codigo === 'revoked' || codigo === 'not_granted' || codigo === 'capability_disabled') {
      return t('Esta visualização não permite salvar na conta. O progresso fica neste navegador.');
    }
    return t('Não foi possível salvar na conta. O progresso continua salvo neste navegador.');
  }

  function agendarNuvem() {
    if (!nuvem.ref) return;
    clearTimeout(nuvem.timer);
    nuvem.timer = setTimeout(() => { enviarNuvem(); }, ESPERA_NUVEM_MS);
  }

  /** Grava na conta, uma gravação por vez e só quando algo mudou. */
  async function enviarNuvem() {
    if (!nuvem.ref) return;
    if (nuvem.gravando) {
      await nuvem.gravando;
      return enviarNuvem();
    }
    const json = serializarParaNuvem();
    if (json === nuvem.ultimoEnviado) return;
    nuvem.gravando = nuvem.ref.set({ versao: VERSAO, atualizadoEm: estado.atualizadoEm, json })
      .then(() => {
        nuvem.ultimoEnviado = json;
        if (nuvem.situacao !== 'ativa') definirSituacao('ativa');
      })
      .catch((erro) => definirSituacao('erro', mensagemDeErro(erro)))
      .finally(() => { nuvem.gravando = null; });
    await nuvem.gravando;
  }

  function situacao() {
    return { local: localDisponivel, nuvem: nuvem.situacao, mensagem: nuvem.mensagem };
  }

  AC.armazenamento = {
    iniciar,
    alterar,
    ouvir,
    exportar,
    importar,
    apagarTudo,
    conectarNuvem,
    situacao,
    get estado() { return estado; },
    _interno: { migrar, estadoInicial, serializarParaNuvem, CHAVE },
  };
})(globalThis.AC = globalThis.AC || {});
