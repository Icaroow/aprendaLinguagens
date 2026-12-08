/* Glossário: todos os termos, com filtro e link para a aula onde cada um aparece. */
(function (AC) {
  'use strict';
  const { el } = AC.ui;
  const { normalizar } = AC.util;
  const t = (chave, params) => AC.i18n.t(chave, params);

  function render(main) {
    const termos = Object.values(AC.conteudo.glossario).sort((a, b) => a.termo.localeCompare(b.termo, AC.i18n.locale));
    const filtro = el('input', { type: 'search', id: 'filtro-glossario', autocomplete: 'off', 'aria-describedby': 'contagem-glossario' });
    const contagem = el('p', { class: 'texto-secundario', id: 'contagem-glossario', 'aria-live': 'polite' });
    const lista = el('dl', { class: 'glossario' });

    function desenhar() {
      const q = normalizar(filtro.value);
      const visiveis = termos.filter((g) => !q || normalizar(g.termo).includes(q) || normalizar(g.definicao).includes(q));
      contagem.textContent = visiveis.length === termos.length
        ? t('{n} termos.', { n: termos.length })
        : t('{a} de {b} termos.', { a: visiveis.length, b: termos.length });
      lista.replaceChildren(...visiveis.flatMap((g) => {
        const aula = AC.conteudo.aulas[g.aula];
        const mod = aula ? AC.progresso.modulo(aula.modulo) : null;
        return [
          el('dt', { id: `termo-${g.id}`, style: 'font-weight:700;font-family:var(--fonte-texto);font-size:1.1rem;margin-top:1.25rem', text: g.termo }),
          el('dd', { style: 'margin:0.25rem 0 0' },
            el('p', { style: 'margin:0 0 .25rem', text: g.definicao }),
            aula ? el('a', { href: `#aula-${aula.id}`, style: 'font-size:.9rem',
              text: t('Apresentado na aula {n} do {modulo}: {titulo}', { n: aula.numero, modulo: AC.trilhas.rotuloModulo(mod, true), titulo: aula.titulo }) }) : null),
        ];
      }));
    }
    filtro.addEventListener('input', desenhar);
    desenhar();

    main.replaceChildren(el('div', { class: 'tela tela-estreita' },
      el('div', { class: 'cabecalho-tela' },
        el('h1', { tabindex: '-1', text: t('Glossário') }),
        el('p', { class: 'linha-fina', text: t('Os termos técnicos das aulas. Nas aulas, termos sublinhados com pontos mostram esta definição quando você passa o mouse, toca ou chega neles pelo teclado.') })),
      el('div', { class: 'campo' }, el('label', { for: 'filtro-glossario', text: t('Filtrar termos') }), filtro, contagem),
      lista));
    return { titulo: t('Glossário') };
  }

  AC.telas = AC.telas || {};
  AC.telas.glossario = { render };
})(globalThis.AC = globalThis.AC || {});
