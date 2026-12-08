/*
 * Desafio do módulo: exercício integrador. A conferência (o simulador de CPU,
 * em C, ou a execução passo a passo, em Elixir) só aparece depois da primeira
 * tentativa: primeiro o estudante prevê, depois confere.
 */
(function (AC) {
  'use strict';
  const { el, migalhas } = AC.ui;
  const P = AC.progresso;
  const t = (chave, params) => AC.i18n.t(chave, params);

  function render(main, modId) {
    const m = P.modulo(modId);
    const desafio = AC.conteudo.desafiosModulo[modId];
    if (!m || !desafio) return AC.app.irPara('curriculo');
    const trilha = AC.trilhas.doModulo(modId);
    const comSimulador = !!desafio.memoria;

    const areaSimulador = el('section', { 'aria-labelledby': 'conferir-titulo' });
    const tituloConferir = () => el('h2', { id: 'conferir-titulo', text: comSimulador ? t('Conferir no simulador') : t('Conferir passo a passo') });
    function desenharSimulador() {
      const tentou = desafio.exercicios.some((id) => P.estatisticaEx(id).tentativas > 0);
      if (!tentou) {
        areaSimulador.replaceChildren(tituloConferir(),
          el('p', { class: 'texto-secundario', text: comSimulador
            ? t('O simulador deste programa aparece depois da sua primeira tentativa. Primeiro preveja; depois confira.')
            : t('A execução passo a passo aparece depois da sua primeira tentativa. Primeiro preveja; depois confira.') }));
        return;
      }
      if (comSimulador) {
        const caixa = el('div');
        areaSimulador.replaceChildren(tituloConferir(),
          el('p', { text: t('Execute fase por fase e compare com a sua tabela. Onde os valores divergirem, está o ponto a revisar.') }),
          caixa);
        AC.ui.simuladorCpu.montar(caixa, { programas: ['desafio'] });
        return;
      }
      const caixa = el('div', { class: 'prosa', html: desafio.conferir });
      areaSimulador.replaceChildren(tituloConferir(), caixa);
      AC.ui.passos.montarTodos(caixa);
      AC.ui.prepararConteudo(caixa);
    }

    const exercicios = desafio.exercicios.map((id) => {
      const caixa = el('div');
      AC.ui.exercicio.montar(caixa, AC.conteudo.exercicios[id], {
        contexto: 'modulo',
        titulo: t('Desafio do módulo'),
        aoTentar: () => { if (!areaSimulador.querySelector('.simulador, .passos')) desenharSimulador(); },
      });
      return caixa;
    });

    // Em C, a memória da CPU de brinquedo; em Elixir, o programa a rastrear.
    const material = comSimulador ? [
      el('h2', { text: t('Memória no início') }),
      el('p', { class: 'texto-secundario', text: t('Os endereços 9, 14 e 15 guardam 0 e não são usados. A, B e o PC começam em 0.') }),
      el('ul', { class: 'memoria-estatica', 'aria-label': t('Conteúdo inicial da memória') },
        desafio.memoria.map(([end, conteudo]) => el('li', null, el('span', { class: 'end', text: end }), el('span', { text: conteudo })))),
    ] : [
      el('h2', { text: t('O programa') }),
      el('div', { class: 'prosa', html: desafio.programa }),
    ];

    const introducao = el('div', { class: 'prosa', html: desafio.introducao });
    material.filter((n) => n.classList.contains('prosa')).forEach((n) => AC.ui.prepararConteudo(n));
    main.replaceChildren(el('div', { class: 'tela tela-estreita', style: 'max-width:52rem' },
      migalhas([{ texto: trilha.nome(), href: `#${trilha.rota}` }, { texto: t('Módulo {m}', { m: m.numero }), href: `#modulo-${modId}` }, { texto: t('Desafio') }]),
      el('div', { class: 'cabecalho-tela' },
        el('p', { class: 'sobretitulo' }, AC.ui.seloTrilha(trilha), ' ', t('Desafio do Módulo {m}', { m: m.numero })),
        el('h1', { tabindex: '-1', text: desafio.titulo })),
      introducao,
      material,
      exercicios,
      areaSimulador,
      el('div', { class: 'botoes' },
        el('a', { class: 'botao', href: `#modulo-${modId}`, text: t('Voltar ao Módulo {m}', { m: m.numero }) }),
        el('a', { class: 'botao botao-primario', href: `#avaliacao-${modId}`, text: t('Ir para a avaliação') }))));
    AC.ui.prepararConteudo(introducao);
    desenharSimulador();
    return { titulo: `${t('Desafio do Módulo {m}', { m: m.numero })} (${trilha.nome()})` };
  }

  AC.telas = AC.telas || {};
  AC.telas.desafio = { render };
})(globalThis.AC = globalThis.AC || {});
