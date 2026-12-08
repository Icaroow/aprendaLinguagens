/* Página de um módulo: requisitos de conclusão, aulas, tópicos e projetos. */
(function (AC) {
  'use strict';
  const { el, lampadas, etiquetaSituacao, migalhas } = AC.ui;
  const P = AC.progresso;
  const t = (chave, params) => AC.i18n.t(chave, params);

  function listaRequisitos(sit) {
    return el('ul', { class: 'requisitos' }, sit.requisitos.map((r) => el('li', { class: r.ok ? 'ok' : '' },
      el('span', { class: 'marca-req', 'aria-hidden': 'true', text: r.ok ? '✓' : '' }),
      el('span', null, r.texto, el('span', { class: 'visualmente-oculto', text: r.ok ? t(' (cumprido)') : t(' (pendente)') })))));
  }

  function itemAula(aulaId) {
    const aula = AC.conteudo.aulas[aulaId];
    const sit = P.situacaoAula(aulaId);
    const estado = sit.concluida ? 'concluida' : (sit.aberta || sit.resolvidos) ? 'andamento' : 'naoIniciada';
    const estados = P.exerciciosDaAula(aulaId).map(P.resolvido);
    const resolvidos = t('{a} de {b} exercícios resolvidos', { a: sit.resolvidos, b: sit.total });
    const meta = `${t('Cerca de {min} minutos.', { min: aula.minutos })} ${resolvidos}.` +
      (sit.desafioResolvido ? ` ${t('Desafio prático resolvido.')}` : '');
    return el('li', null, el('a', { class: 'item-aula', href: `#aula-${aulaId}` },
      el('span', { class: 'num', text: `${aula.numero}.` }),
      el('span', { class: 'titulo', text: aula.titulo }),
      el('span', { class: 'lado' }, etiquetaSituacao(estado), lampadas(estados, resolvidos)),
      el('span', { class: 'meta', text: meta })));
  }

  function render(main, id) {
    const m = P.modulo(id);
    if (!m) return AC.app.irPara('curriculo');
    const trilha = AC.trilhas.doModulo(id);
    const sit = P.situacaoModulo(id);
    const partes = [
      migalhas([{ texto: trilha.nome(), href: `#${trilha.rota}` }, { texto: t('Módulo {m}', { m: m.numero }) }]),
      el('div', { class: 'cabecalho-tela' },
        el('p', { class: 'sobretitulo' }, AC.ui.seloTrilha(trilha), ' ', t('Módulo {m}', { m: m.numero })),
        el('h1', { tabindex: '-1', text: m.titulo }),
        el('p', { class: 'linha-fina', text: m.descricao }),
        etiquetaSituacao(sit.estado)),
    ];

    if (sit.temConteudo) {
      const lib = P.liberacaoAvaliacao(id);
      const melhor = sit.tentativasAvaliacao === 1
        ? t('Melhor nota na avaliação: {nota}%, em 1 tentativa.', { nota: sit.melhorNota })
        : t('Melhor nota na avaliação: {nota}%, em {n} tentativas.', { nota: sit.melhorNota, n: sit.tentativasAvaliacao });
      partes.push(el('section', { class: 'painel', 'aria-labelledby': 'req-titulo' },
        el('h2', { id: 'req-titulo', text: sit.concluido ? t('Módulo concluído') : t('Para concluir o módulo') }),
        listaRequisitos(sit),
        sit.melhorNota !== null ? el('p', { class: 'texto-secundario', style: 'margin-top:.75rem', text: melhor }) : null,
        el('div', { class: 'botoes' },
          el('a', { class: 'botao', href: `#desafio-${id}`, text: sit.desafioResolvido ? t('Rever o desafio do módulo') : t('Fazer o desafio do módulo') }),
          el('a', { class: 'botao', href: `#avaliacao-${id}`, text: lib.liberada ? t('Fazer a avaliação') : t('Ver o que revisar antes da avaliação') }))));

      partes.push(el('section', { 'aria-labelledby': 'aulas-titulo' },
        el('h2', { id: 'aulas-titulo', text: t('Aulas') }),
        el('ul', { class: 'lista-aulas' }, P.aulasDoModulo(id).map(itemAula))));

      if (m.backes) {
        partes.push(el('p', { class: 'texto-secundario', style: 'margin-top:1.5rem',
          text: t('Leitura complementar: André Backes, Linguagem C: completa e descomplicada, {capitulo}. O livro é de 2013; onde ele diverge do padrão atual, as aulas avisam.', { capitulo: m.backes }) }));
      }
    } else {
      const proxima = P.proximaAula(trilha.id);
      partes.push(el('section', { class: 'painel' },
        el('h2', { text: m.entrega ? t('Em produção') : t('Planejado') }),
        el('p', { text: m.entrega
          ? t('O conteúdo deste módulo chega na entrega {n}. Abaixo está o que ele vai ensinar.', { n: m.entrega.slice(1) })
          : t('Este módulo ainda não tem data de publicação. Abaixo está o que ele vai ensinar e por onde estudar enquanto isso.') }),
        proxima ? el('a', { class: 'botao', href: `#aula-${proxima}`, text: t('Continuar de onde parei') }) : null));
    }

    partes.push(el('section', { 'aria-labelledby': 'topicos-titulo' },
      el('h2', { id: 'topicos-titulo', text: t('O que este módulo ensina') }),
      el('ul', { class: 'topicos' }, m.topicos.map((topico) => el('li', { text: topico })))));

    if (m.projetos.length) {
      partes.push(el('section', { 'aria-labelledby': 'projetos-titulo' },
        el('h2', { id: 'projetos-titulo', text: t('Projetos ao final do módulo') }),
        el('p', { class: 'texto-secundario', text: trilha.id === 'elixir'
          ? t('Cada projeto terá contexto, requisitos, arquitetura, etapas, testes e critérios de avaliação. Eles dependem do laboratório de Elixir, com execução isolada do código, que também está planejado.')
          : t('Cada projeto terá requisitos, etapas, testes automáticos e uma rubrica de avaliação. Eles chegam junto com o editor de C.') }),
        el('ul', null, m.projetos.map((p) => el('li', { text: p })))));
    }

    if (m.referencias && m.referencias.length) {
      partes.push(el('section', { 'aria-labelledby': 'referencias-titulo' },
        el('h2', { id: 'referencias-titulo', text: t('Leituras de referência') }),
        el('p', { class: 'texto-secundario', text: t('Os livros foram escritos para versões anteriores do Elixir; as aulas conferem cada exemplo com a documentação atual.') }),
        el('ul', { class: 'referencias' }, m.referencias.map((r) => el('li', { html: r })))));
    }

    main.replaceChildren(el('div', { class: 'tela tela-estreita', style: 'max-width:52rem' }, partes));
    return { titulo: `${t('Módulo {m}: {titulo}', { m: m.numero, titulo: m.titulo })} (${trilha.nome()})` };
  }

  AC.telas = AC.telas || {};
  AC.telas.modulo = { render };
})(globalThis.AC = globalThis.AC || {});
