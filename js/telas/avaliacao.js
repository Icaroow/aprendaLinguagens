/*
 * Avaliação de módulo: introdução com as regras, prova (uma questão por vez,
 * com retomada se a página for recarregada) e resultado com a correção.
 */
(function (AC) {
  'use strict';
  const { el, medidor, migalhas, dialogo, aviso, focarElemento } = AC.ui;
  const P = AC.progresso;
  const loja = AC.armazenamento;
  const t = (chave, params) => AC.i18n.t(chave, params);

  function emAndamento(modId) {
    return loja.estado.avaliacaoEmAndamento[modId] || null;
  }

  function respondida(modId, qId, resposta) {
    return AC.correcao.corrigir(P.questao(modId, qId), resposta).valida;
  }

  /* ---------- Introdução ---------- */

  function telaIntro(conteiner, modId, redesenhar) {
    const m = P.modulo(modId);
    const config = AC.conteudo.avaliacoes[modId];
    const sit = P.situacaoModulo(modId);
    const lib = P.liberacaoAvaliacao(modId);
    const tentativas = P.avaliacoesDoModulo(modId);

    const partes = [
      el('div', { class: 'cabecalho-tela' },
        el('p', { class: 'sobretitulo' }, AC.ui.seloTrilha(AC.trilhas.doModulo(modId)), ' ', t('Módulo {m}', { m: m.numero })),
        el('h1', { tabindex: '-1', text: t('Avaliação do Módulo {m}', { m: m.numero }) }),
        el('p', { class: 'linha-fina', text: t('A avaliação mostra se os conceitos do módulo ficaram firmes. Ela é um dos três requisitos para concluir o módulo.') })),
      el('section', { class: 'painel', 'aria-labelledby': 'regras-titulo' },
        el('h2', { id: 'regras-titulo', text: t('Como funciona') }),
        el('ul', null,
          el('li', { text: t('{n} questões sorteadas de um banco de {total}, com pelo menos uma de cada aula.', { n: config.numQuestoes, total: config.banco.length }) }),
          el('li', { text: t('Nota mínima: {nota}%. Questões de várias partes valem nota parcial.', { nota: config.notaMinima }) }),
          el('li', { text: t('Sem dicas e sem limite de tempo. Você pode voltar e mudar respostas antes de entregar.') }),
          el('li', { text: t('Se a página fechar, a prova continua de onde parou.') }),
          el('li', { text: t('Se não atingir a nota, uma nova tentativa é liberada depois que você revisar as aulas dos conceitos que errou.') }))),
    ];

    if (sit.aulasConcluidas < sit.aulas) {
      const aviso = t('Você concluiu {a} de {b} aulas. A avaliação está liberada, mas o recomendado é terminar as aulas antes.', { a: sit.aulasConcluidas, b: sit.aulas });
      partes.push(el('div', { html: AC.h.para(AC.i18n.idioma).nota('atencao', `<p>${AC.util.escapar(aviso)}</p>`) }));
    }

    if (!lib.liberada) {
      partes.push(el('section', { class: 'painel', 'aria-labelledby': 'revisar-titulo' },
        el('h2', { id: 'revisar-titulo', text: t('Revise antes da nova tentativa') }),
        el('p', { text: t('Na última tentativa você errou questões destas aulas. Abra cada uma e revise os pontos que falharam; a nova tentativa é liberada em seguida.') }),
        el('ul', null, tentativas[tentativas.length - 1].aulasParaRevisar.map((aulaId) => {
          const a = AC.conteudo.aulas[aulaId];
          const falta = lib.faltam.includes(aulaId);
          return el('li', null, el('a', { href: `#aula-${aulaId}`, text: t('Aula {n}: {titulo}', { n: a.numero, titulo: a.titulo }) }), falta ? t(' (ainda não revisada)') : t(' (revisada)'));
        }))));
    }

    const botaoComecar = el('button', { type: 'button', class: 'botao botao-primario', text: tentativas.length ? t('Começar nova tentativa') : t('Começar a avaliação'), disabled: !lib.liberada });
    botaoComecar.addEventListener('click', () => {
      const semente = Date.now();
      loja.alterar((e) => {
        e.avaliacaoEmAndamento[modId] = { semente, questoes: P.sortearAvaliacao(modId, semente), respostas: {}, atual: 0, inicio: new Date().toISOString() };
      }, { silencioso: true });
      redesenhar();
    });
    partes.push(el('div', { class: 'botoes' }, botaoComecar, el('a', { class: 'botao botao-discreto', href: `#modulo-${modId}`, text: t('Voltar ao módulo') })));

    if (tentativas.length) {
      partes.push(el('section', { 'aria-labelledby': 'anteriores-titulo' },
        el('h2', { id: 'anteriores-titulo', text: t('Tentativas anteriores') }),
        el('div', { class: 'tabela-rolavel' }, el('table', null,
          el('caption', { class: 'visualmente-oculto', text: t('Tentativas anteriores') }),
          el('thead', null, el('tr', null, el('th', { scope: 'col', text: t('Data') }), el('th', { scope: 'col', text: t('Nota') }), el('th', { scope: 'col', text: t('Resultado') }))),
          el('tbody', null, tentativas.slice().reverse().map((tent) => el('tr', null,
            el('td', { text: AC.util.formatarDataHora(tent.fim) }),
            el('td', { text: `${tent.nota}%` }),
            el('td', { text: tent.aprovado ? t('Aprovado') : t('Abaixo da nota mínima') })))))),
        el('div', { class: 'botoes' }, el('button', { type: 'button', class: 'botao', text: t('Rever a correção da última tentativa'),
          on: { click: () => telaResultado(conteiner, modId, tentativas[tentativas.length - 1], redesenhar) } }))));
    }

    conteiner.replaceChildren(...partes);
  }

  /* ---------- Prova ---------- */

  function telaProva(conteiner, modId, redesenhar) {
    const m = P.modulo(modId);
    const prova = emAndamento(modId);
    const total = prova.questoes.length;
    let atual = Math.min(prova.atual || 0, total - 1);
    let questaoUI = null;

    const titulo = el('h1', { tabindex: '-1' });
    const contador = el('span');
    const barra = el('div', { style: 'flex:1;max-width:20rem' });
    const mapa = el('div', { class: 'mapa-questoes', role: 'group', 'aria-label': t('Ir para a questão') });
    const areaQuestao = el('div');
    const bAnterior = el('button', { type: 'button', class: 'botao', text: t('Anterior') });
    const bProxima = el('button', { type: 'button', class: 'botao botao-primario', text: t('Próxima') });
    const bEntregar = el('button', { type: 'button', class: 'botao', text: t('Entregar avaliação') });

    function salvarResposta(resposta) {
      const qId = prova.questoes[atual];
      loja.alterar((e) => {
        const p = e.avaliacaoEmAndamento[modId];
        if (p) { p.respostas[qId] = resposta; p.atual = atual; }
      }, { silencioso: true });
      desenharMapa();
    }

    function desenharMapa() {
      const respostas = emAndamento(modId) ? emAndamento(modId).respostas : {};
      const feitas = prova.questoes.filter((q) => respondida(modId, q, respostas[q])).length;
      contador.textContent = t('Questão {n} de {total}. {feitas} respondidas.', { n: atual + 1, total, feitas });
      barra.replaceChildren(medidor(feitas / total, t('{a} de {b} questões respondidas', { a: feitas, b: total })));
      mapa.replaceChildren(...prova.questoes.map((q, i) => {
        const feita = respondida(modId, q, respostas[q]);
        return el('button', {
          type: 'button', class: feita ? 'respondida' : '', 'aria-current': i === atual ? 'step' : null,
          'aria-label': feita ? t('Questão {n}, respondida', { n: i + 1 }) : t('Questão {n}', { n: i + 1 }), text: String(i + 1),
          on: { click: () => irPara(i) },
        });
      }));
    }

    function irPara(i) {
      atual = i;
      loja.alterar((e) => { if (e.avaliacaoEmAndamento[modId]) e.avaliacaoEmAndamento[modId].atual = i; }, { silencioso: true });
      desenharQuestao();
      focarElemento(titulo);
    }

    function desenharQuestao() {
      const qId = prova.questoes[atual];
      titulo.textContent = t('Questão {n}', { n: atual + 1 });
      const respostas = emAndamento(modId).respostas;
      questaoUI = AC.ui.exercicio.montarProva(areaQuestao, P.questao(modId, qId), {
        titulo: t('Questão {n}', { n: atual + 1 }),
        respostaInicial: respostas[qId],
        aoMudar: salvarResposta,
      });
      bAnterior.disabled = atual === 0;
      bProxima.hidden = atual === total - 1;
      bEntregar.className = atual === total - 1 ? 'botao botao-primario' : 'botao';
      desenharMapa();
    }

    bAnterior.addEventListener('click', () => { if (questaoUI) salvarResposta(questaoUI.obterResposta()); irPara(atual - 1); });
    bProxima.addEventListener('click', () => { if (questaoUI) salvarResposta(questaoUI.obterResposta()); irPara(atual + 1); });
    bEntregar.addEventListener('click', async () => {
      if (questaoUI) salvarResposta(questaoUI.obterResposta());
      const respostas = emAndamento(modId).respostas;
      const emBranco = prova.questoes.filter((q) => !respondida(modId, q, respostas[q])).length;
      if (emBranco > 0) {
        const ok = await dialogo({
          titulo: t('Entregar com questões em branco?'),
          mensagem: `<p>${emBranco === 1 ? t('Há 1 questão sem resposta completa.') : t('Há {n} questões sem resposta completa.', { n: emBranco })} ${t('Questões em branco valem zero.')}</p>`,
          cancelar: t('Voltar à prova'),
          confirmar: t('Entregar mesmo assim'),
        });
        if (!ok) return;
      }
      const config = AC.conteudo.avaliacoes[modId];
      const correcao = P.corrigirAvaliacao(modId, prova.questoes, respostas);
      const registro = {
        id: `av-${Date.now()}`,
        semente: prova.semente,
        questoes: prova.questoes,
        respostas,
        inicio: prova.inicio,
        fim: new Date().toISOString(),
        nota: correcao.nota,
        aprovado: correcao.nota >= config.notaMinima,
        aulasParaRevisar: correcao.nota >= config.notaMinima ? [] : correcao.aulasParaRevisar,
      };
      const concluidoAntes = P.situacaoModulo(modId).concluido;
      P.registrarAvaliacao(modId, registro);
      P.avaliarConquistas().forEach((c) => aviso(t('Conquista: {titulo}. {criterio}', { titulo: t(c.titulo), criterio: t(c.criterio) }), { lampada: true, duracao: 7000 }));
      if (!concluidoAntes && P.situacaoModulo(modId).concluido) aviso(t('Módulo {m} concluído.', { m: m.numero }), { lampada: true, duracao: 7000 });
      telaResultado(conteiner, modId, registro, redesenhar);
    });

    conteiner.replaceChildren(
      el('div', { class: 'cabecalho-tela', style: 'margin-bottom:1rem' },
        el('p', { class: 'sobretitulo', text: t('Avaliação do Módulo {m}', { m: m.numero }) }), titulo),
      el('div', { class: 'progresso-prova' }, contador, barra),
      mapa,
      areaQuestao,
      el('div', { class: 'botoes', style: 'justify-content:space-between' }, bAnterior, el('span', { style: 'display:flex;gap:.6rem' }, bProxima, bEntregar)));
    desenharQuestao();
  }

  /* ---------- Resultado ---------- */

  function telaResultado(conteiner, modId, registro, redesenhar) {
    const m = P.modulo(modId);
    const config = AC.conteudo.avaliacoes[modId];
    const correcao = P.corrigirAvaliacao(modId, registro.questoes, registro.respostas);
    const sit = P.situacaoModulo(modId);

    const porAula = {};
    correcao.porQuestao.forEach((q) => {
      const a = (porAula[q.aula] = porAula[q.aula] || { total: 0, certas: 0 });
      a.total += 1;
      if (q.correto) a.certas += 1;
    });

    const titulo = el('h1', { tabindex: '-1', text: t('Resultado da avaliação') });
    const revisoes = el('div');
    registro.questoes.forEach((qId, i) => {
      const caixa = el('div');
      AC.ui.exercicio.montarRevisao(caixa, P.questao(modId, qId), registro.respostas[qId], t('Questão {n}', { n: i + 1 }));
      revisoes.appendChild(caixa);
    });

    conteiner.replaceChildren(
      el('div', { class: 'cabecalho-tela' },
        el('p', { class: 'sobretitulo', text: t('Avaliação do Módulo {m}, {quando}', { m: m.numero, quando: AC.util.formatarDataHora(registro.fim) }) }),
        titulo),
      el('section', { class: 'painel painel-destaque', 'aria-label': t('Nota') },
        el('p', { class: 'nota-final', text: `${registro.nota}%` }),
        el('p', { text: registro.aprovado
          ? t('Aprovado. A nota mínima é {nota}%.', { nota: config.notaMinima })
          : t('Abaixo da nota mínima de {nota}%. Revise as aulas indicadas abaixo; a nova tentativa é liberada em seguida.', { nota: config.notaMinima }) }),
        sit.concluido ? el('p', { text: t('Módulo {m} concluído.', { m: m.numero }) })
          : el('p', { class: 'texto-secundario', text: t('Requisitos do módulo cumpridos: {a} de {b}.', { a: sit.requisitos.filter((r) => r.ok).length, b: sit.requisitos.length }) })),
      el('section', { 'aria-labelledby': 'por-aula-titulo' },
        el('h2', { id: 'por-aula-titulo', text: t('Desempenho por aula') }),
        el('div', { class: 'tabela-rolavel' }, el('table', null,
          el('caption', { class: 'visualmente-oculto', text: t('Desempenho por aula') }),
          el('thead', null, el('tr', null, el('th', { scope: 'col', text: t('Aula') }), el('th', { scope: 'col', text: t('Questões certas') }), el('th', { scope: 'col', text: t('Rever') }))),
          el('tbody', null, Object.keys(porAula).sort().map((aulaId) => {
            const a = AC.conteudo.aulas[aulaId];
            const d = porAula[aulaId];
            return el('tr', null,
              el('th', { scope: 'row', text: `${a.numero}. ${a.titulo}` }),
              el('td', { text: t('{a} de {b}', { a: d.certas, b: d.total }) }),
              el('td', null, d.certas < d.total ? el('a', { href: `#aula-${aulaId}`, text: t('Revisar esta aula') }) : el('span', { class: 'texto-secundario', text: t('Tudo certo') })));
          }))))),
      el('div', { class: 'botoes' },
        el('a', { class: 'botao', href: `#modulo-${modId}`, text: t('Voltar ao Módulo {m}', { m: m.numero }) }),
        el('button', { type: 'button', class: 'botao botao-discreto', text: t('Ver as regras e as tentativas'), on: { click: () => redesenhar() } })),
      el('section', { 'aria-labelledby': 'correcao-titulo' },
        el('h2', { id: 'correcao-titulo', text: t('Correção, questão por questão') }),
        revisoes));
    focarElemento(titulo);
    window.scrollTo(0, 0);
  }

  function render(main, modId) {
    const m = P.modulo(modId);
    if (!m || !AC.conteudo.avaliacoes[modId]) return AC.app.irPara('curriculo');
    const trilha = AC.trilhas.doModulo(modId);
    const conteiner = el('div');
    function redesenhar() {
      if (emAndamento(modId)) telaProva(conteiner, modId, redesenhar);
      else telaIntro(conteiner, modId, redesenhar);
      const h1 = conteiner.querySelector('h1');
      if (h1) focarElemento(h1);
    }
    main.replaceChildren(el('div', { class: 'tela tela-estreita', style: 'max-width:50rem' },
      migalhas([{ texto: trilha.nome(), href: `#${trilha.rota}` }, { texto: t('Módulo {m}', { m: m.numero }), href: `#modulo-${modId}` }, { texto: t('Avaliação') }]),
      conteiner));
    if (emAndamento(modId)) telaProva(conteiner, modId, redesenhar);
    else telaIntro(conteiner, modId, redesenhar);
    return { titulo: `${t('Avaliação do Módulo {m}', { m: m.numero })} (${trilha.nome()})` };
  }

  AC.telas = AC.telas || {};
  AC.telas.avaliacao = { render };
})(globalThis.AC = globalThis.AC || {});
