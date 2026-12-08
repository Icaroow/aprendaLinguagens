/* Busca no texto das aulas e no glossário (sem diferenciar acentos nem maiúsculas). */
(function (AC) {
  'use strict';
  const { el } = AC.ui;
  const { normalizar, textoDeHtml, escapar } = AC.util;
  const t = (chave, params) => AC.i18n.t(chave, params);

  // Um índice por idioma, montado na primeira busca.
  const indices = {};
  function montarIndice() {
    const idioma = AC.i18n.idioma;
    if (indices[idioma]) return indices[idioma];
    const indice = [];
    Object.values(AC.conteudo.aulas).forEach((a) => {
      const trilha = AC.trilhas.daAula(a.id);
      // Só as seções de texto (exercícios e desafio têm tela própria de correção).
      trilha.secoes.filter((s) => !s.tipo).forEach((s) => {
        const texto = textoDeHtml(a.secoes[s.id]);
        indice.push({ tipo: 'aula', aula: a, trilha, secao: s.rotulo(), texto, normal: normalizar(texto) });
      });
    });
    Object.values(AC.conteudo.glossario).forEach((g) => {
      const texto = `${g.termo}: ${g.definicao}`;
      indice.push({ tipo: 'termo', termo: g, texto, normal: normalizar(texto) });
    });
    indices[idioma] = indice;
    return indice;
  }

  /** Trecho em volta da primeira ocorrência, com a ocorrência marcada. */
  function trecho(texto, normal, q) {
    // normalizar() remove acentos sem mudar o comprimento das letras na maioria dos casos;
    // o índice aproximado basta para escolher o trecho.
    const pos = Math.max(0, normal.indexOf(q));
    const inicio = Math.max(0, pos - 70);
    const fim = Math.min(texto.length, pos + q.length + 90);
    const antes = escapar(texto.slice(inicio, pos));
    const achado = escapar(texto.slice(pos, pos + q.length));
    const depois = escapar(texto.slice(pos + q.length, fim));
    return `${inicio > 0 ? '…' : ''}${antes}<mark>${achado}</mark>${depois}${fim < texto.length ? '…' : ''}`;
  }

  function render(main) {
    const campo = el('input', { type: 'search', id: 'campo-busca', autocomplete: 'off', 'aria-describedby': 'resumo-busca' });
    const resumo = el('p', { class: 'texto-secundario', id: 'resumo-busca', 'aria-live': 'polite' });
    const lista = el('ul', { class: 'resultados-busca' });
    let espera;

    function buscar() {
      const q = normalizar(campo.value);
      if (q.length < 2) {
        resumo.textContent = t('Digite pelo menos 2 letras.');
        lista.replaceChildren();
        return;
      }
      const achados = montarIndice().filter((i) => i.normal.includes(q));
      if (!achados.length) resumo.textContent = t('Nada encontrado. Tente outra palavra ou consulte o glossário.');
      else if (achados.length === 1) resumo.textContent = t('1 resultado.');
      else resumo.textContent = t('{n} resultados.', { n: achados.length });
      lista.replaceChildren(...achados.slice(0, 40).map((i) => {
        const link = i.tipo === 'aula'
          ? el('a', { href: `#aula-${i.aula.id}`, text: t('{trilha}, aula {n}: {titulo}, seção {secao}', { trilha: i.trilha.curto, n: i.aula.numero, titulo: i.aula.titulo, secao: i.secao }) })
          : el('a', { href: `#aula-${i.termo.aula}`, text: t('Glossário: {termo}', { termo: i.termo.termo }) });
        return el('li', null, link, el('p', { class: 'trecho', html: trecho(i.texto, i.normal, q) }));
      }));
    }
    campo.addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(buscar, 150); });

    main.replaceChildren(el('div', { class: 'tela tela-estreita' },
      el('div', { class: 'cabecalho-tela' },
        el('h1', { tabindex: '-1', text: t('Buscar') }),
        el('p', { class: 'linha-fina', text: t('Procure em todas as aulas e no glossário.') })),
      el('form', { role: 'search', novalidate: true, on: { submit: (e) => { e.preventDefault(); buscar(); } } },
        el('div', { class: 'campo' }, el('label', { for: 'campo-busca', text: t('O que você procura?') }), campo, resumo)),
      lista));
    return { titulo: t('Buscar'), focar: campo };
  }

  AC.telas = AC.telas || {};
  AC.telas.busca = { render };
})(globalThis.AC = globalThis.AC || {});
