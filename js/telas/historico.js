/* Histórico de aprendizagem: avaliações e tentativas de exercícios, das mais recentes às mais antigas. */
(function (AC) {
  'use strict';
  const { el } = AC.ui;
  const { formatarDataHora } = AC.util;
  const t = (chave, params) => AC.i18n.t(chave, params);
  const LOTE = 50;

  const LUGARES = {
    aula: () => t('Exercício de aula'),
    desafio: () => t('Desafio da aula'),
    modulo: () => t('Desafio do módulo'),
  };

  function linhaTentativa(tent) {
    const ex = AC.conteudo.exercicios[tent.ex];
    const aula = ex && ex.aula ? AC.conteudo.aulas[ex.aula] : null;
    const mod = ex && ex.modulo ? AC.progresso.modulo(ex.modulo) : null;
    const trilha = AC.trilhas.doExercicio(ex);
    const onde = aula ? el('a', { href: `#aula-${aula.id}`, text: t('{trilha}, aula {n}', { trilha: trilha.curto, n: aula.numero }) })
      : mod ? el('a', { href: `#desafio-${mod.id}`, text: AC.trilhas.rotuloModulo(mod, true) }) : '';
    const segundos = Math.round((tent.t || 0) / 1000);
    const lugar = LUGARES[tent.c] ? LUGARES[tent.c]() : tent.c;
    return el('tr', null,
      el('td', { text: formatarDataHora(tent.em) }),
      el('td', null, ex ? ex.conceito : tent.ex, ' ', el('span', { class: 'texto-secundario', text: `(${lugar})` })),
      el('td', null, onde),
      el('td', { class: tent.ok ? 'resultado-ok' : 'resultado-erro', text: tent.ok ? t('Acertou') : t('Errou ({pct}%)', { pct: Math.round(tent.n * 100) }) }),
      el('td', { text: tent.d ? String(tent.d) : t('nenhuma') }),
      el('td', { text: segundos < 60 ? `${segundos} s` : `${Math.round(segundos / 60)} min` }));
  }

  function render(main) {
    const estado = AC.armazenamento.estado;
    const tentativas = estado.tentativas.slice().reverse();
    const avaliacoes = estado.avaliacoes.slice().reverse();
    let mostradas = Math.min(LOTE, tentativas.length);

    const corpo = el('tbody');
    const botaoMais = el('button', { type: 'button', class: 'botao' });
    function desenhar() {
      corpo.replaceChildren(...tentativas.slice(0, mostradas).map(linhaTentativa));
      botaoMais.hidden = mostradas >= tentativas.length;
      botaoMais.textContent = t('Mostrar mais {n}', { n: Math.min(LOTE, tentativas.length - mostradas) });
    }
    botaoMais.addEventListener('click', () => { mostradas = Math.min(tentativas.length, mostradas + LOTE); desenhar(); });
    desenhar();

    const cabecalhos = (lista) => el('thead', null, el('tr', null, lista.map((c) => el('th', { scope: 'col', text: c }))));

    main.replaceChildren(el('div', { class: 'tela' },
      el('div', { class: 'cabecalho-tela' },
        el('h1', { tabindex: '-1', text: t('Histórico') }),
        el('p', { class: 'linha-fina', text: t('Tudo o que você respondeu, do mais recente ao mais antigo. Errar e acertar depois é o caminho normal do aprendizado; o histórico mostra esse caminho.') })),
      el('section', { 'aria-labelledby': 'h-avaliacoes' },
        el('h2', { id: 'h-avaliacoes', text: t('Avaliações') }),
        avaliacoes.length ? el('div', { class: 'tabela-rolavel' }, el('table', { class: 'historico' },
          el('caption', { class: 'visualmente-oculto', text: t('Avaliações') }),
          cabecalhos([t('Data'), t('Módulo'), t('Nota'), t('Resultado')]),
          el('tbody', null, avaliacoes.map((a) => el('tr', null,
            el('td', { text: formatarDataHora(a.fim) }),
            el('td', null, el('a', { href: `#avaliacao-${a.modulo}`, text: AC.trilhas.rotuloModulo(AC.progresso.modulo(a.modulo), true) })),
            el('td', { text: `${a.nota}%` }),
            el('td', { class: a.aprovado ? 'resultado-ok' : 'resultado-erro', text: a.aprovado ? t('Aprovado') : t('Abaixo da nota mínima') }))))))
          : el('p', { class: 'vazio', text: t('Nenhuma avaliação feita ainda.') })),
      el('section', { 'aria-labelledby': 'h-exercicios' },
        el('h2', { id: 'h-exercicios', text: t('Exercícios') }),
        tentativas.length ? el('div', null,
          el('div', { class: 'tabela-rolavel' }, el('table', { class: 'historico' },
            el('caption', { class: 'visualmente-oculto', text: t('Tentativas de exercícios') }),
            cabecalhos([t('Data'), t('Conceito'), t('Onde'), t('Resultado'), t('Dicas usadas'), t('Tempo')]),
            corpo)),
          botaoMais)
          : el('p', { class: 'vazio', text: t('Nenhum exercício feito ainda.') }))));
    return { titulo: t('Histórico') };
  }

  AC.telas = AC.telas || {};
  AC.telas.historico = { render };
})(globalThis.AC = globalThis.AC || {});
