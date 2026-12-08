/*
 * Tela de aula: as seções da trilha (10 em C, 14 em Elixir), exercícios,
 * desafio, referências, caderno de anotações e navegação.
 */
(function (AC) {
  'use strict';
  const { el, lampadas, etiquetaSituacao, migalhas, aviso, focarElemento } = AC.ui;
  const P = AC.progresso;
  const t = (chave, params) => AC.i18n.t(chave, params);

  function render(main, aulaId) {
    const aula = AC.conteudo.aulas[aulaId];
    if (!aula) return AC.app.irPara('curriculo');
    const mod = P.modulo(aula.modulo);
    const trilha = AC.trilhas.doModulo(mod.id);
    const SECOES = trilha.secoes.map((s) => [s.id, s.rotulo, s]);
    if (aula.referencias && aula.referencias.length) SECOES.push(['referencias', () => t('Referências desta aula'), { tipo: 'referencias' }]);
    const aulasMod = P.aulasDoModulo(mod.id);
    const posicao = aulasMod.indexOf(aulaId);
    P.registrarVisitaAula(aulaId);
    AC.app.aulaAtual = aulaId;

    const zonaProgresso = el('div', { class: 'aula-meta' });
    function atualizarProgresso() {
      const sit = P.situacaoAula(aulaId);
      zonaProgresso.replaceChildren(...[
        el('span', { text: t('Cerca de {min} minutos', { min: aula.minutos }) }),
        el('span', { style: 'display:inline-flex;gap:.5rem;align-items:center' },
          lampadas(P.exerciciosDaAula(aulaId).map(P.resolvido), t('{a} de {b} exercícios de fixação resolvidos', { a: sit.resolvidos, b: sit.total })),
          el('span', { 'aria-hidden': 'true', text: t('{a} de {b} exercícios', { a: sit.resolvidos, b: sit.total }) })),
        sit.concluida ? etiquetaSituacao('concluida') : null,
      ].filter(Boolean));
    }
    atualizarProgresso();

    // Índice da aula (lateral em telas largas, recolhível nas estreitas)
    const botoesIndice = {};
    const irPara = (id) => focarElemento(document.getElementById(`secao-${id}`));
    const itensIndice = (compacto) => SECOES.concat([['caderno', () => t('Seu caderno')]]).map(([id, rotulo]) => {
      const b = el('button', { type: 'button', text: rotulo(), on: { click: () => irPara(id) } });
      if (!compacto) botoesIndice[id] = b;
      return el('li', null, b);
    });
    const indice = el('nav', { class: 'indice', 'aria-label': t('Seções desta aula') }, el('h2', { text: t('Nesta aula') }), el('ol', null, itensIndice(false)));
    const indiceCompacto = el('details', { class: 'indice-compacto' }, el('summary', { text: t('Seções desta aula') }), el('ol', null, itensIndice(true)));

    // Seções
    const prosa = el('article', { class: 'prosa', 'aria-labelledby': 'titulo-aula' });
    let numeroExercicio = 0;
    SECOES.forEach(([id, rotulo, def]) => {
      const secao = el('section', { class: 'secao-aula', 'aria-labelledby': `secao-${id}` }, el('h2', { id: `secao-${id}`, text: rotulo() }));
      if (def.tipo === 'exercicios') {
        secao.appendChild(el('p', { text: def.intro() }));
        aula.secoes[id].forEach((exId) => {
          const caixa = el('div');
          numeroExercicio += 1;
          AC.ui.exercicio.montar(caixa, AC.conteudo.exercicios[exId], {
            contexto: 'aula',
            titulo: t('Exercício {n}', { n: numeroExercicio }),
            aoResolver: () => {
              const antes = zonaProgresso.querySelector('.etiqueta');
              atualizarProgresso();
              if (!antes && P.situacaoAula(aulaId).concluida) {
                aviso(t('Aula {n} concluída. Todos os exercícios de fixação foram resolvidos.', { n: aula.numero }), { lampada: true });
              }
            },
          });
          secao.appendChild(caixa);
        });
      } else if (def.tipo === 'desafio') {
        if (aula.secoes.desafio.texto) secao.appendChild(el('div', { html: aula.secoes.desafio.texto }));
        const caixa = el('div');
        AC.ui.exercicio.montar(caixa, AC.conteudo.exercicios[aula.secoes.desafio.exercicio], { contexto: 'desafio', titulo: t('Desafio prático') });
        secao.appendChild(caixa);
        secao.appendChild(el('p', { class: 'texto-secundario', text: t('O desafio é opcional para concluir a aula, mas conta para as conquistas e é o melhor treino para a avaliação.') }));
      } else if (def.tipo === 'referencias') {
        secao.appendChild(el('p', { class: 'texto-secundario', text: t('Livros e documentação para aprofundar. Os livros foram escritos para versões anteriores do Elixir; quando a forma atual é diferente, a aula usa a atual.') }));
        secao.appendChild(el('ul', { class: 'referencias' }, aula.referencias.map((r) => el('li', { html: r }))));
      } else {
        secao.appendChild(el('div', { html: aula.secoes[id] }));
      }
      prosa.appendChild(secao);
    });

    // Caderno pessoal, salvo automaticamente
    const texto = el('textarea', { id: 'caderno-texto', 'aria-describedby': 'caderno-ajuda caderno-estado' });
    texto.value = AC.armazenamento.estado.notas[aulaId] || '';
    const estadoCaderno = el('p', { class: 'estado', id: 'caderno-estado', 'aria-live': 'polite' });
    let espera;
    texto.addEventListener('input', () => {
      clearTimeout(espera);
      estadoCaderno.textContent = t('Salvando...');
      espera = setTimeout(() => {
        AC.armazenamento.alterar((e) => { e.notas[aulaId] = texto.value; }, { silencioso: true });
        estadoCaderno.textContent = t('Salvo às {hora}.', { hora: new Date().toLocaleTimeString(AC.i18n.locale, { hour: '2-digit', minute: '2-digit' }) });
      }, 700);
    });
    prosa.appendChild(el('section', { class: 'secao-aula caderno', 'aria-labelledby': 'secao-caderno' },
      el('h2', { id: 'secao-caderno', text: t('Seu caderno') }),
      el('p', { id: 'caderno-ajuda', text: t('Anote, com suas palavras, o que você entendeu e o que ficou confuso. Explicar para si mesmo é uma das formas mais eficazes de fixar.') }),
      el('label', { for: 'caderno-texto', class: 'visualmente-oculto', text: t('Anotações desta aula') }),
      texto, estadoCaderno));

    // Navegação entre aulas
    const anterior = aulasMod[posicao - 1];
    const proxima = aulasMod[posicao + 1];
    const navegacao = el('nav', { class: 'botoes', 'aria-label': t('Navegação entre aulas'), style: 'margin-top:2.5rem;justify-content:space-between' },
      anterior ? el('a', { class: 'botao', href: `#aula-${anterior}`, text: t('Aula anterior: {titulo}', { titulo: AC.conteudo.aulas[anterior].titulo }) })
        : el('a', { class: 'botao', href: `#modulo-${mod.id}`, text: t('Voltar ao Módulo {m}', { m: mod.numero }) }),
      proxima ? el('a', { class: 'botao botao-primario', href: `#aula-${proxima}`, text: t('Próxima aula: {titulo}', { titulo: AC.conteudo.aulas[proxima].titulo }) })
        : el('a', { class: 'botao botao-primario', href: `#desafio-${mod.id}`, text: t('Ir para o desafio do módulo') }));

    const leitura = aula.backes
      ? el('p', { class: 'texto-secundario', style: 'margin:.75rem 0 0' }, t('Leitura complementar: Backes, {ref}.', { ref: aula.backes }))
      : null;

    main.replaceChildren(el('div', { class: 'tela', style: 'max-width:none' },
      migalhas([{ texto: trilha.nome(), href: `#${trilha.rota}` }, { texto: t('Módulo {m}', { m: mod.numero }), href: `#modulo-${mod.id}` }, { texto: t('Aula {n}', { n: aula.numero }) }]),
      el('div', { class: 'aula-grade' },
        el('div', null,
          el('div', { class: 'cabecalho-tela' },
            el('p', { class: 'sobretitulo', text: t('Módulo {m}, aula {a} de {total}', { m: mod.numero, a: aula.numero, total: aulasMod.length }) }),
            el('h1', { id: 'titulo-aula', tabindex: '-1', text: aula.titulo }),
            zonaProgresso, leitura),
          indiceCompacto,
          prosa,
          navegacao),
        indice)));

    // Componentes interativos dentro do conteúdo
    prosa.querySelectorAll('[data-widget="cpu"]').forEach((w) => {
      AC.ui.simuladorCpu.montar(w, { programas: (w.dataset.programas || 'somar').split(',') });
    });
    AC.ui.passos.montarTodos(prosa);
    AC.ui.prepararConteudo(prosa);

    // Destaca no índice a seção em que a leitura está (o último título que já passou do topo da janela)
    const titulos = [...prosa.querySelectorAll('h2[id^="secao-"]')];
    let agendado = false;
    function marcarSecaoAtual() {
      agendado = false;
      const limite = Math.min(160, window.innerHeight * 0.3);
      let atual = titulos[0];
      titulos.forEach((h) => { if (h.getBoundingClientRect().top <= limite) atual = h; });
      const id = atual ? atual.id.replace('secao-', '') : null;
      Object.entries(botoesIndice).forEach(([k, b]) => {
        b.classList.toggle('atual', k === id);
        if (k === id) b.setAttribute('aria-current', 'location'); else b.removeAttribute('aria-current');
      });
    }
    const aoRolar = () => { if (!agendado) { agendado = true; requestAnimationFrame(marcarSecaoAtual); } };
    window.addEventListener('scroll', aoRolar, { passive: true });
    marcarSecaoAtual();

    return {
      titulo: `${t('Aula {n}: {titulo}', { n: aula.numero, titulo: aula.titulo })} (${trilha.nome()})`,
      limpar() {
        window.removeEventListener('scroll', aoRolar);
        AC.ui.esconderDica();
        AC.app.aulaAtual = null;
      },
    };
  }

  AC.telas = AC.telas || {};
  AC.telas.aula = { render };
})(globalThis.AC = globalThis.AC || {});
