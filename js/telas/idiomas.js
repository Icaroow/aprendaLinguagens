/* Aba de idiomas: escolha do idioma da plataforma e o que muda (e o que não muda) em cada um. */
(function (AC) {
  'use strict';
  const { el } = AC.ui;
  const t = (chave, params) => AC.i18n.t(chave, params);

  const SITUACAO = {
    pt: () => t('Idioma original. Interface e todo o conteúdo publicado.'),
    en: () => t('Tradução completa: interface, Módulo 1 de C e Módulo 00 de Elixir, com exercícios, avaliações, desafios e glossário.'),
  };

  function render(main) {
    const atual = AC.i18n.idioma;
    const opcoes = Object.values(AC.i18n.IDIOMAS).map((i) => {
      const input = el('input', { type: 'radio', name: 'idioma-plataforma', value: i.codigo, checked: i.codigo === atual,
        'aria-describedby': `idioma-desc-${i.codigo}` });
      input.addEventListener('change', () => AC.app.mudarIdioma(i.codigo));
      return el('li', null, el('label', { class: 'opcao opcao-idioma' },
        input,
        el('span', null,
          el('span', { class: 'idioma-nome', lang: i.html, text: i.nome }),
          el('span', { class: 'idioma-desc', id: `idioma-desc-${i.codigo}`, text: SITUACAO[i.codigo] ? SITUACAO[i.codigo]() : '' }))));
    });

    main.replaceChildren(el('div', { class: 'tela tela-estreita' },
      el('div', { class: 'cabecalho-tela' },
        el('h1', { tabindex: '-1', text: t('Idiomas') }),
        el('p', { class: 'linha-fina', text: t('Escolha o idioma da plataforma. O seu progresso é o mesmo em todos os idiomas: exercícios resolvidos, notas e anotações continuam valendo.') })),
      el('section', { class: 'painel', 'aria-labelledby': 'idiomas-titulo' },
        el('fieldset', { style: 'border:0;padding:0;margin:0' },
          el('legend', null, el('h2', { id: 'idiomas-titulo', style: 'margin:0 0 .75rem', text: t('Idioma da plataforma') })),
          el('ul', { class: 'opcoes' }, opcoes))),
      el('section', { 'aria-labelledby': 'idiomas-notas' },
        el('h2', { id: 'idiomas-notas', text: t('O que muda e o que não muda') }),
        el('ul', null,
          el('li', { text: t('Mudam os textos das aulas, os exercícios, o glossário, a interface e as mensagens dos programas de exemplo.') }),
          el('li', { text: t('O código C é o mesmo em todos os idiomas: palavras como int, printf e return fazem parte da linguagem.') }),
          el('li', { text: t('Na trilha Elixir, o código não é traduzido: nomes de funções e variáveis seguem a convenção internacional, em inglês, e são idênticos nos dois idiomas.') }),
          el('li', { text: t('As anotações do caderno ficam como você escreveu.') }),
          el('li', { text: t('O livro de leitura complementar, de André Backes, existe só em português.') })))));
    return { titulo: t('Idiomas') };
  }

  AC.telas = AC.telas || {};
  AC.telas.idiomas = { render };
})(globalThis.AC = globalThis.AC || {});
