/*
 * Currículo de uma trilha: as partes e os módulos, com a situação de cada um.
 * A aba "Linguagem C" (#curriculo) e a aba "Elixir" (#elixir) usam esta tela.
 */
(function (AC) {
  'use strict';
  const { el, etiquetaSituacao, medidor } = AC.ui;
  const P = AC.progresso;
  const t = (chave, params) => AC.i18n.t(chave, params);

  function itemModulo(m) {
    const sit = P.situacaoModulo(m.id);
    const lado = [etiquetaSituacao(sit.estado)];
    if (sit.temConteudo) {
      lado.push(el('span', { class: 'texto-secundario', style: 'font-size:.85rem', text: t('{a} de {b} aulas', { a: sit.aulasConcluidas, b: sit.aulas }) }));
    } else if (m.entrega) {
      lado.push(el('span', { class: 'texto-secundario', style: 'font-size:.85rem', text: t('Previsto para a entrega {n}', { n: m.entrega.slice(1) }) }));
    }
    return el('li', null, el('a', { class: 'item-modulo', href: `#modulo-${m.id}` },
      el('span', { class: 'num', 'aria-hidden': 'true', text: String(m.numero) }),
      el('span', { class: 'titulo' }, el('span', { class: 'visualmente-oculto', text: t('Módulo {m}: ', { m: m.numero }) }), m.titulo),
      el('span', { class: 'lado' }, lado),
      el('span', { class: 'descricao', text: m.descricao }),
      m.projetos.length ? el('span', { class: 'projetos', text: t('Projetos: {lista}.', { lista: m.projetos.join(', ') }) }) : null,
      sit.temConteudo ? el('span', { style: 'grid-column:2' }, medidor(sit.aulas ? sit.aulasConcluidas / sit.aulas : 0,
        t('{a} de {b} aulas concluídas', { a: sit.aulasConcluidas, b: sit.aulas }))) : null));
  }

  const APRESENTACAO = {
    c: () => [
      el('p', { class: 'linha-fina', text: t('Quinze módulos em quatro partes. Os projetos aparecem logo depois do módulo que ensina o necessário para fazê-los. Módulos em produção mostram o que vão ensinar e quando chegam.') }),
    ],
    elixir: () => [
      el('p', { class: 'linha-fina', text: t('Vinte e um módulos, do 00 ao 20: dos fundamentos da programação até sistemas concorrentes, distribuídos e tolerantes a falhas na BEAM. O Módulo 00 já está disponível; os outros estão planejados e mostram o que vão ensinar.') }),
      el('section', { class: 'painel como-funciona', 'aria-labelledby': 'como-trilha' },
        el('h2', { id: 'como-trilha', text: t('Como esta trilha funciona') }),
        el('ul', null,
          el('li', { text: t('Cada aula tem 14 seções: dos objetivos e pré-requisitos ao funcionamento interno, erros frequentes, boas práticas e uma revisão final.') }),
          el('li', { text: t('Os exercícios têm cinco níveis: compreensão, aplicação, resolução de problemas, depuração e análise, desafio avançado.') }),
          el('li', { text: t('Todo exemplo de código foi executado no Elixir antes de entrar na aula. Os exercícios ainda não rodam o seu código: isso depende de um laboratório com execução isolada, que está planejado.') }))),
    ],
  };

  function render(main, _param, trilhaId) {
    const trilha = AC.trilhas.obter(trilhaId || 'c');
    const { partes, modulos } = AC.trilhas.curriculo(trilha.id);
    main.replaceChildren(el('div', { class: 'tela' },
      el('div', { class: 'cabecalho-tela' },
        el('h1', { tabindex: '-1', text: trilha.nome() }),
        APRESENTACAO[trilha.id]()),
      partes.map((parte) => el('section', { class: 'parte', 'aria-labelledby': `parte-${parte.modulos[0]}` },
        el('h2', { id: `parte-${parte.modulos[0]}`, text: parte.titulo }),
        el('p', { text: parte.descricao }),
        el('ul', { class: 'lista-modulos' }, parte.modulos.map((id) => itemModulo(modulos[id])))))));
    return { titulo: trilha.nome() };
  }

  AC.telas = AC.telas || {};
  AC.telas.curriculo = { render: (main, param) => render(main, param, 'c') };
  AC.telas.elixir = { render: (main, param) => render(main, param, 'elixir') };
})(globalThis.AC = globalThis.AC || {});
