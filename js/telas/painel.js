/* Painel: próximo passo, números do estudo, painel de lâmpadas, atividade e conquistas. */
(function (AC) {
  'use strict';
  const { el, lampadas } = AC.ui;
  const P = AC.progresso;
  const { formatarDuracao, formatarDataHora } = AC.util;
  const t = (chave, params) => AC.i18n.t(chave, params);

  /** Próximo passo em uma trilha: a aula seguinte, o que falta no módulo ou, se tudo acabou, o currículo. */
  function cartaoTrilha(trilha) {
    const idTitulo = `proximo-${trilha.id}`;
    const cabeca = (texto) => el('p', { class: 'proximo-trilha' }, AC.ui.seloTrilha(trilha), texto ? ' ' : null, texto || null);
    const proxima = P.proximaAula(trilha.id);
    if (proxima) {
      const aula = AC.conteudo.aulas[proxima];
      const mod = P.modulo(aula.modulo);
      const sit = P.situacaoAula(proxima);
      const comecou = sit.aberta || sit.resolvidos > 0;
      return el('section', { class: `painel painel-destaque cartao-proximo cartao-${trilha.id}`, 'aria-labelledby': idTitulo },
        cabeca(comecou ? t('Continue de onde parou') : t('Próxima aula')),
        el('h2', { id: idTitulo, text: aula.titulo }),
        el('p', { class: 'texto-secundario', text: t('Módulo {m}, aula {a} de {total}. Cerca de {min} minutos. {r} de {e} exercícios resolvidos.', {
          m: mod.numero, a: aula.numero, total: P.aulasDoModulo(mod.id).length, min: aula.minutos, r: sit.resolvidos, e: sit.total,
        }) }),
        el('a', { class: 'botao botao-primario', href: `#aula-${proxima}`, text: comecou ? t('Continuar a aula') : t('Começar a aula') }));
    }
    // Todas as aulas concluídas: aponta para o que falta no módulo.
    const pendente = P.modulosEmOrdem(trilha.id).find((m) => P.aulasDoModulo(m.id).length && !P.situacaoModulo(m.id).concluido);
    if (pendente) {
      const sit = P.situacaoModulo(pendente.id);
      const acao = !sit.desafioResolvido
        ? { href: `#desafio-${pendente.id}`, texto: t('Fazer o desafio do módulo') }
        : { href: `#avaliacao-${pendente.id}`, texto: t('Fazer a avaliação') };
      return el('section', { class: `painel painel-destaque cartao-proximo cartao-${trilha.id}`, 'aria-labelledby': idTitulo },
        cabeca(null),
        el('h2', { id: idTitulo, text: t('Aulas do Módulo {m} concluídas', { m: pendente.numero }) }),
        el('p', { text: t('Para concluir o módulo, faltam os requisitos abaixo.') }),
        requisitos(sit),
        el('a', { class: 'botao botao-primario', href: acao.href, text: acao.texto }));
    }
    return el('section', { class: `painel painel-destaque cartao-proximo cartao-${trilha.id}`, 'aria-labelledby': idTitulo },
      cabeca(null),
      el('h2', { id: idTitulo, text: t('Todo o conteúdo disponível foi concluído') }),
      el('p', { text: t('Os próximos módulos chegam nas próximas entregas. Enquanto isso, refaça exercícios, revise o glossário ou releia as aulas que mais custaram.') }),
      el('a', { class: 'botao', href: `#${trilha.rota}`, text: t('Ver o currículo') }));
  }

  function cartoesProximoPasso() {
    const trilhas = AC.trilhas.lista().filter((tr) => P.modulosEmOrdem(tr.id).some((m) => P.aulasDoModulo(m.id).length));
    return el('div', { class: 'proximos' }, trilhas.map(cartaoTrilha));
  }

  function requisitos(sit) {
    return el('ul', { class: 'requisitos' }, sit.requisitos.map((r) => el('li', { class: r.ok ? 'ok' : '' },
      el('span', { class: 'marca-req', 'aria-hidden': 'true', text: r.ok ? '✓' : '' }),
      el('span', null, r.texto, el('span', { class: 'visualmente-oculto', text: r.ok ? t(' (cumprido)') : t(' (pendente)') })))));
  }

  function numeros(est) {
    const item = (valor, rotulo, detalhe) => el('div', { class: 'numero' },
      el('span', { class: 'numero-valor', text: valor }),
      el('span', { class: 'numero-rotulo', text: rotulo }),
      detalhe ? el('span', { class: 'numero-detalhe', text: detalhe }) : null);
    const curta = (ms) => (ms < 60000 ? '0 min' : formatarDuracao(ms));
    const tentativas = est.tentativas === 0 ? t('Nenhuma tentativa ainda.')
      : est.tentativas === 1 ? t('Em 1 tentativa.') : t('Em {n} tentativas.', { n: est.tentativas });
    const modulos = est.modulosDisponiveis === 1
      ? t('Módulos concluídos: {c} de {d} disponível.', { c: est.modulosConcluidos, d: est.modulosDisponiveis })
      : t('Módulos concluídos: {c} de {d} disponíveis.', { c: est.modulosConcluidos, d: est.modulosDisponiveis });
    return el('section', { 'aria-label': t('Seus números') },
      el('div', { class: 'numeros' },
        item(t('{a} de {b}', { a: est.aulasConcluidas, b: est.aulasTotal }), t('aulas concluídas'), modulos),
        item(t('{a} de {b}', { a: est.exResolvidos, b: est.exTotal }), t('exercícios resolvidos'), t('Inclui os desafios das aulas e do módulo.')),
        item(est.taxa === null ? '–' : `${est.taxa}%`, t('de acerto'), tentativas),
        item(curta(est.tempoTotal), t('de estudo'), t('Hoje: {hoje}. Últimos 7 dias: {semana}.', { hoje: curta(est.tempoHoje), semana: curta(est.tempo7dias) }))));
  }

  function painelFrontal() {
    const linhas = P.modulosEmOrdem().filter((m) => P.aulasDoModulo(m.id).length).map((m) => {
      const aulas = P.aulasDoModulo(m.id);
      const grupos = aulas.map((a) => P.exerciciosDaAula(a).map(P.resolvido));
      const total = grupos.flat().length;
      const acesas = grupos.flat().filter(Boolean).length;
      return el('div', { class: 'painel-frontal-linha' },
        el('a', { class: 'rotulo', href: `#modulo-${m.id}`, text: AC.trilhas.rotuloModulo(m, true) }),
        lampadas(null, t('{modulo}: {a} de {b} exercícios resolvidos', { modulo: AC.trilhas.rotuloModulo(m, true), a: acesas, b: total }), grupos),
        el('span', { class: 'contagem', text: t('{a} de {b}', { a: acesas, b: total }) }));
    });
    return el('section', { class: 'painel', 'aria-labelledby': 'frontal-titulo' },
      el('h2', { id: 'frontal-titulo', text: t('Painel de progresso') }),
      el('p', { class: 'texto-secundario', text: t('Cada lâmpada é um exercício de aula, agrupada por aula. Ela acende quando você o resolve. Os próximos módulos entram aqui quando o conteúdo deles chegar.') }),
      el('div', { class: 'painel-frontal' }, linhas));
  }

  function atividadeRecente() {
    const tentativas = AC.armazenamento.estado.tentativas.slice(-6).reverse();
    const corpo = tentativas.length
      ? el('ul', { class: 'lista-aulas' }, tentativas.map((tent) => {
        const ex = AC.conteudo.exercicios[tent.ex];
        const aula = ex && ex.aula ? AC.conteudo.aulas[ex.aula] : null;
        const href = aula ? `#aula-${aula.id}` : ex && ex.modulo ? `#desafio-${ex.modulo}` : '#historico';
        const trilha = AC.trilhas.doExercicio(ex);
        const onde = aula ? t('{trilha}, aula {n}: {titulo}', { trilha: trilha.curto, n: aula.numero, titulo: aula.titulo })
          : ex && ex.modulo ? t('Desafio: {modulo}', { modulo: AC.trilhas.rotuloModulo(P.modulo(ex.modulo), true) }) : t('Desafio do módulo');
        return el('li', null, el('a', { class: 'item-aula', href },
          el('span', { class: 'num', 'aria-hidden': 'true', text: tent.ok ? '✓' : '✗' }),
          el('span', { class: 'titulo', text: (tent.ok ? t('Acertou: {conceito}') : t('Errou: {conceito}')).replace('{conceito}', ex ? ex.conceito : tent.ex) }),
          el('span', { class: 'meta', text: `${onde}. ${formatarDataHora(tent.em)}.` })));
      }))
      : el('p', { class: 'vazio', text: t('Nenhum exercício feito ainda. Eles ficam no fim de cada aula.') });
    return el('section', { class: 'painel', 'aria-labelledby': 'atividade-titulo' },
      el('h2', { id: 'atividade-titulo', text: t('Atividade recente') }), corpo,
      tentativas.length ? el('p', { style: 'margin-top:1rem' }, el('a', { href: '#historico', text: t('Ver o histórico completo') })) : null);
  }

  function conquistas() {
    const obtidas = AC.armazenamento.estado.conquistas;
    return el('section', { class: 'painel', 'aria-labelledby': 'conquistas-titulo' },
      el('h2', { id: 'conquistas-titulo', text: t('Conquistas') }),
      el('p', { class: 'texto-secundario', text: t('Todas estão ligadas a aprendizado demonstrado, e o critério de cada uma está à vista.') }),
      el('ul', { class: 'conquistas' }, P.CONQUISTAS.map((c) => el('li', { class: obtidas[c.id] ? '' : 'bloqueada' },
        el('span', { class: obtidas[c.id] ? 'lampada acesa' : 'lampada', 'aria-hidden': 'true' }),
        el('span', { class: 'titulo' }, t(c.titulo), el('span', { class: 'visualmente-oculto', text: obtidas[c.id] ? t(' (obtida)') : t(' (ainda não obtida)') })),
        el('span', { class: 'criterio', text: t(c.criterio) })))));
  }

  function render(main) {
    P.avaliarConquistas();
    const est = P.estatisticas();
    const nome = AC.armazenamento.estado.perfil.nome;
    let linhaFina;
    if (est.exResolvidos === 0) linhaFina = t('Escolha por onde começar: o Módulo 1 de C mostra como um computador executa um programa, e o Módulo 00 de Elixir ensina a pensar em algoritmos, dados e funções.');
    else if (est.aulasConcluidas === 1) linhaFina = t('Você concluiu 1 aula de {total} disponíveis.', { total: est.aulasTotal });
    else linhaFina = t('Você concluiu {n} aulas de {total} disponíveis.', { n: est.aulasConcluidas, total: est.aulasTotal });
    main.replaceChildren(el('div', { class: 'tela' },
      el('div', { class: 'cabecalho-tela' },
        el('h1', { tabindex: '-1', text: t('Olá, {nome}', { nome }) }),
        el('p', { class: 'linha-fina', text: linhaFina })),
      cartoesProximoPasso(),
      numeros(est),
      painelFrontal(),
      atividadeRecente(),
      conquistas()));
    return { titulo: t('Painel') };
  }

  AC.telas = AC.telas || {};
  AC.telas.painel = { render };
})(globalThis.AC = globalThis.AC || {});
