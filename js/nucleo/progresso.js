/*
 * progresso.js — regras de aprendizagem: quando um exercício conta como
 * resolvido, quando uma aula e um módulo estão concluídos, como a avaliação é
 * sorteada e corrigida, e quais conquistas foram obtidas.
 *
 * Regras principais (vindas do planejamento):
 *  - Aula concluída = todos os exercícios de fixação resolvidos. Ler não basta.
 *  - Módulo concluído = todas as aulas concluídas + desafio do módulo resolvido
 *    + avaliação com nota mínima (70%).
 *  - Depois de reprovar, uma nova tentativa da avaliação é liberada quando as
 *    aulas dos conceitos errados forem revisitadas.
 */
(function (AC) {
  'use strict';

  const { geradorAleatorio, embaralhar, diaLocal } = AC.util;
  const conteudo = AC.conteudo;
  const loja = () => AC.armazenamento;
  const t = (chave, params) => AC.i18n.t(chave, params);
  const estado = () => AC.armazenamento.estado;

  /* ---------- Consultas sobre o conteúdo ---------- */

  function modulo(id) {
    const trilha = AC.trilhas.doModulo(id);
    return trilha ? AC.trilhas.curriculo(trilha.id).modulos[id] : null;
  }

  /** Módulos de uma trilha, na ordem do currículo; sem trilha, todos (C primeiro, depois Elixir). */
  function modulosEmOrdem(trilhaId) {
    const ids = trilhaId ? [trilhaId] : AC.trilhas.ORDEM;
    return ids.flatMap((id) => {
      const c = AC.trilhas.curriculo(id);
      return c ? c.partes.flatMap((p) => p.modulos).map((m) => c.modulos[m]) : [];
    });
  }

  function aulasDoModulo(modId) {
    const m = modulo(modId);
    return m ? m.aulas.filter((id) => conteudo.aulas[id]) : [];
  }

  function exerciciosDaAula(aulaId) {
    const aula = conteudo.aulas[aulaId];
    return aula ? aula.secoes.exercicios.slice() : [];
  }

  function desafioDaAula(aulaId) {
    const aula = conteudo.aulas[aulaId];
    return aula && aula.secoes.desafio ? aula.secoes.desafio.exercicio : null;
  }

  /* ---------- Exercícios ---------- */

  function estatisticaEx(id) {
    return estado().estatisticasEx[id] || { tentativas: 0, acertos: 0, resolvidoEm: null, semAjuda: false, errosAntes: 0 };
  }

  function resolvido(id) {
    return !!estatisticaEx(id).resolvidoEm;
  }

  /**
   * Registra uma tentativa válida de exercício (fora das avaliações).
   * Devolve se esta foi a primeira vez que o exercício foi resolvido.
   */
  function registrarTentativa({ exercicio, resposta, resultado, contexto, duracaoMs }) {
    const ex = conteudo.exercicios[exercicio];
    let primeiraVez = false;
    loja().alterar((e) => {
      const dicasUsadas = e.dicas[exercicio] || 0;
      const viuSolucao = !!e.solucoesVistas[exercicio];
      const stat = Object.assign({ tentativas: 0, acertos: 0, resolvidoEm: null, semAjuda: false, errosAntes: 0 }, e.estatisticasEx[exercicio]);
      stat.tentativas += 1;
      if (resultado.correto) {
        stat.acertos += 1;
        if (!stat.resolvidoEm) {
          primeiraVez = true;
          stat.resolvidoEm = new Date().toISOString();
          stat.errosAntes = stat.tentativas - 1;
          stat.semAjuda = stat.tentativas === 1 && dicasUsadas === 0 && !viuSolucao;
        }
      }
      e.estatisticasEx[exercicio] = stat;
      e.tentativas.push({
        ex: exercicio,
        v: ex ? AC.util.versaoExercicio(ex) : '',
        ok: !!resultado.correto,
        n: Math.round(resultado.nota * 100) / 100,
        d: dicasUsadas,
        sol: viuSolucao,
        c: contexto,
        r: resposta,
        t: Math.max(0, Math.round(duracaoMs || 0)),
        em: new Date().toISOString(),
      });
    });
    return { primeiraVez };
  }

  function dicasReveladas(id) {
    return estado().dicas[id] || 0;
  }

  function revelarDica(id) {
    const ex = conteudo.exercicios[id];
    const max = ex && ex.dicas ? ex.dicas.length : 0;
    loja().alterar((e) => { e.dicas[id] = Math.min(max, (e.dicas[id] || 0) + 1); }, { silencioso: true });
    return dicasReveladas(id);
  }

  function marcarSolucaoVista(id) {
    loja().alterar((e) => { if (!e.solucoesVistas[id]) e.solucoesVistas[id] = new Date().toISOString(); }, { silencioso: true });
  }

  /* ---------- Aulas ---------- */

  function registrarVisitaAula(aulaId) {
    loja().alterar((e) => {
      const a = Object.assign({ abertaEm: null, ultimaVisita: null, tempoMs: 0 }, e.aulas[aulaId]);
      const agora = new Date().toISOString();
      if (!a.abertaEm) a.abertaEm = agora;
      a.ultimaVisita = agora;
      e.aulas[aulaId] = a;
    }, { silencioso: true });
  }

  function situacaoAula(aulaId) {
    const ids = exerciciosDaAula(aulaId);
    const resolvidos = ids.filter(resolvido).length;
    const desafio = desafioDaAula(aulaId);
    return {
      total: ids.length,
      resolvidos,
      concluida: ids.length > 0 && resolvidos === ids.length,
      desafioResolvido: desafio ? resolvido(desafio) : false,
      aberta: !!(estado().aulas[aulaId] && estado().aulas[aulaId].abertaEm),
    };
  }

  /* ---------- Módulos ---------- */

  function avaliacoesDoModulo(modId) {
    return estado().avaliacoes.filter((a) => a.modulo === modId);
  }

  function situacaoModulo(modId) {
    const m = modulo(modId);
    const aulas = aulasDoModulo(modId);
    const temConteudo = aulas.length > 0;
    const situacoes = aulas.map(situacaoAula);
    const aulasConcluidas = situacoes.filter((s) => s.concluida).length;
    const desafio = conteudo.desafiosModulo[modId];
    const desafioResolvido = desafio ? desafio.exercicios.every(resolvido) : false;
    const tentativas = avaliacoesDoModulo(modId);
    const melhorNota = tentativas.length ? Math.max(...tentativas.map((a) => a.nota)) : null;
    const config = conteudo.avaliacoes[modId];
    const notaMinima = config ? config.notaMinima : 70;
    const aprovado = melhorNota !== null && melhorNota >= notaMinima;
    const trilha = AC.trilhas.doModulo(modId);
    const requisitos = temConteudo ? [
      { texto: trilha.requisitoAulas(aulas.length), ok: aulasConcluidas === aulas.length },
      { texto: t('Resolver o desafio do módulo'), ok: desafioResolvido },
      { texto: t('Tirar {nota}% ou mais na avaliação', { nota: notaMinima }), ok: aprovado },
    ] : [];
    const exerciciosTotal = aulas.reduce((s, id) => s + exerciciosDaAula(id).length, 0);
    const exerciciosResolvidos = situacoes.reduce((s, x) => s + x.resolvidos, 0);
    const concluido = temConteudo && requisitos.every((r) => r.ok);
    // Módulo sem conteúdo: "em produção" quando tem entrega marcada, "planejado" quando ainda não tem data.
    let estadoModulo = m && m.entrega ? 'producao' : 'planejado';
    if (temConteudo) {
      const comecou = situacoes.some((s) => s.aberta || s.resolvidos > 0) || tentativas.length > 0;
      estadoModulo = concluido ? 'concluido' : comecou ? 'andamento' : 'disponivel';
    }
    return {
      modulo: m,
      trilha: trilha ? trilha.id : null,
      temConteudo,
      aulas: aulas.length,
      aulasConcluidas,
      exerciciosTotal,
      exerciciosResolvidos,
      desafioResolvido,
      melhorNota,
      notaMinima,
      aprovado,
      tentativasAvaliacao: tentativas.length,
      requisitos,
      concluido,
      estado: estadoModulo,
    };
  }

  /** Primeira aula não concluída, na ordem do currículo da trilha (ou de todas as trilhas). */
  function proximaAula(trilhaId) {
    for (const m of modulosEmOrdem(trilhaId)) {
      for (const aulaId of aulasDoModulo(m.id)) {
        if (!situacaoAula(aulaId).concluida) return aulaId;
      }
    }
    return null;
  }

  /* ---------- Avaliação ---------- */

  /**
   * Sorteia as questões: uma de cada aula (para cobrir todo o módulo) e o
   * restante ao acaso no banco; depois embaralha a ordem.
   */
  function sortearAvaliacao(modId, semente) {
    const config = conteudo.avaliacoes[modId];
    const aleatorio = geradorAleatorio(semente);
    const porAula = {};
    config.banco.forEach((q) => { (porAula[q.aula] = porAula[q.aula] || []).push(q.id); });
    const escolhidas = [];
    Object.keys(porAula).sort().forEach((aula) => {
      escolhidas.push(embaralhar(porAula[aula], aleatorio)[0]);
    });
    const restantes = embaralhar(config.banco.map((q) => q.id).filter((id) => !escolhidas.includes(id)), aleatorio);
    while (escolhidas.length < config.numQuestoes && restantes.length) escolhidas.push(restantes.shift());
    return embaralhar(escolhidas.slice(0, config.numQuestoes), aleatorio);
  }

  function questao(modId, id) {
    return conteudo.avaliacoes[modId].banco.find((q) => q.id === id);
  }

  /** Corrige a prova inteira. Questões em branco valem zero. */
  function corrigirAvaliacao(modId, questoes, respostas) {
    const porQuestao = questoes.map((id) => {
      const q = questao(modId, id);
      const r = AC.correcao.corrigir(q, respostas[id]);
      const nota = r.valida ? r.nota : 0;
      return { id, aula: q.aula, conceito: q.conceito, nota, correto: r.valida && r.correto, emBranco: !r.valida };
    });
    const soma = porQuestao.reduce((s, q) => s + q.nota, 0);
    const nota = Math.round((soma / questoes.length) * 100);
    const aulasParaRevisar = [...new Set(porQuestao.filter((q) => !q.correto).map((q) => q.aula))]
      .sort((a, b) => a.localeCompare(b));
    return { nota, porQuestao, aulasParaRevisar };
  }

  function registrarAvaliacao(modId, registro) {
    loja().alterar((e) => {
      e.avaliacoes.push(Object.assign({ modulo: modId }, registro));
      delete e.avaliacaoEmAndamento[modId];
    });
  }

  /**
   * Se a última avaliação foi reprovada, a nova tentativa fica liberada quando
   * cada aula indicada para revisão tiver sido aberta depois dela.
   */
  function liberacaoAvaliacao(modId) {
    const tentativas = avaliacoesDoModulo(modId);
    const ultima = tentativas[tentativas.length - 1];
    if (!ultima || ultima.aprovado) return { liberada: true, faltam: [] };
    const faltam = (ultima.aulasParaRevisar || []).filter((aulaId) => {
      const a = estado().aulas[aulaId];
      return !(a && a.ultimaVisita && a.ultimaVisita > ultima.fim);
    });
    return { liberada: faltam.length === 0, faltam };
  }

  /* ---------- Tempo de estudo ---------- */

  function registrarTempo(ms, aulaId) {
    loja().alterar((e) => {
      const hoje = diaLocal();
      e.estudo.totalMs += ms;
      e.estudo.dias[hoje] = (e.estudo.dias[hoje] || 0) + ms;
      if (aulaId && e.aulas[aulaId]) e.aulas[aulaId].tempoMs = (e.aulas[aulaId].tempoMs || 0) + ms;
    }, { silencioso: true });
  }

  function tempoDosUltimosDias(dias) {
    const registro = estado().estudo.dias;
    let total = 0;
    for (let i = 0; i < dias; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      total += registro[diaLocal(d)] || 0;
    }
    return total;
  }

  /* ---------- Estatísticas gerais ---------- */

  function estatisticas() {
    const e = estado();
    const aulasComConteudo = Object.keys(conteudo.aulas);
    const aulasConcluidas = aulasComConteudo.filter((id) => situacaoAula(id).concluida).length;
    const exercicios = Object.keys(conteudo.exercicios);
    const exResolvidos = exercicios.filter(resolvido).length;
    let tentativas = 0;
    let acertos = 0;
    Object.values(e.estatisticasEx).forEach((s) => { tentativas += s.tentativas; acertos += s.acertos; });
    const modulos = modulosEmOrdem().filter((m) => aulasDoModulo(m.id).length > 0);
    return {
      aulasConcluidas,
      aulasTotal: aulasComConteudo.length,
      exResolvidos,
      exTotal: exercicios.length,
      tentativas,
      acertos,
      taxa: tentativas ? Math.round((acertos / tentativas) * 100) : null,
      tempoTotal: e.estudo.totalMs,
      tempoHoje: e.estudo.dias[diaLocal()] || 0,
      tempo7dias: tempoDosUltimosDias(7),
      diasEstudados: Object.keys(e.estudo.dias).filter((d) => e.estudo.dias[d] >= 60000).length,
      modulosConcluidos: modulos.filter((m) => situacaoModulo(m.id).concluido).length,
      modulosDisponiveis: modulos.length,
    };
  }

  /* ---------- Conquistas (ligadas a aprendizado, nunca a cliques) ---------- */

  const CONQUISTAS = [
    { id: 'primeira-aula', titulo: 'Primeira aula', criterio: 'Concluir uma aula resolvendo todos os exercícios de fixação.',
      obtida: () => Object.keys(conteudo.aulas).some((id) => situacaoAula(id).concluida) },
    { id: 'de-primeira', titulo: 'De primeira', criterio: 'Resolver 5 exercícios na primeira tentativa, sem dicas.',
      obtida: () => Object.values(estado().estatisticasEx).filter((s) => s.semAjuda).length >= 5 },
    { id: 'persistencia', titulo: 'Persistência', criterio: 'Acertar um exercício depois de errar pelo menos duas vezes.',
      obtida: () => Object.values(estado().estatisticasEx).some((s) => s.resolvidoEm && s.errosAntes >= 2) },
    { id: 'desafiante', titulo: 'Desafiante', criterio: 'Resolver 3 desafios práticos de aula.',
      obtida: () => Object.keys(conteudo.aulas).filter((id) => situacaoAula(id).desafioResolvido).length >= 3 },
    { id: 'cpu-humana', titulo: 'CPU humana', criterio: 'Resolver o desafio do Módulo 1 de C.',
      obtida: () => situacaoModulo('m01').desafioResolvido },
    { id: 'nota-90', titulo: 'Domínio', criterio: 'Tirar 90% ou mais em uma avaliação de módulo.',
      obtida: () => estado().avaliacoes.some((a) => a.nota >= 90) },
    { id: 'modulo-1', titulo: 'Módulo 1 de C concluído', criterio: 'Cumprir os três requisitos do Módulo 1 de C.',
      obtida: () => situacaoModulo('m01').concluido },
    { id: 'rastreador', titulo: 'Rastreador de recursão', criterio: 'Resolver o desafio do Módulo 00 de Elixir.',
      obtida: () => !!modulo('ex00') && situacaoModulo('ex00').desafioResolvido },
    { id: 'elixir-00', titulo: 'Módulo 00 de Elixir concluído', criterio: 'Cumprir os três requisitos do Módulo 00 de Elixir.',
      obtida: () => !!modulo('ex00') && situacaoModulo('ex00').concluido },
    { id: 'constancia', titulo: 'Constância', criterio: 'Estudar pelo menos 1 minuto em 3 dias diferentes.',
      obtida: () => estatisticas().diasEstudados >= 3 },
  ];

  /** Verifica as conquistas e registra as novas. Devolve as recém-obtidas. */
  function avaliarConquistas() {
    const novas = CONQUISTAS.filter((c) => !estado().conquistas[c.id] && c.obtida());
    if (novas.length) {
      loja().alterar((e) => { novas.forEach((c) => { e.conquistas[c.id] = new Date().toISOString(); }); }, { silencioso: true });
    }
    return novas;
  }

  AC.progresso = {
    modulo,
    modulosEmOrdem,
    aulasDoModulo,
    exerciciosDaAula,
    desafioDaAula,
    estatisticaEx,
    resolvido,
    registrarTentativa,
    dicasReveladas,
    revelarDica,
    marcarSolucaoVista,
    registrarVisitaAula,
    situacaoAula,
    situacaoModulo,
    proximaAula,
    sortearAvaliacao,
    questao,
    corrigirAvaliacao,
    registrarAvaliacao,
    liberacaoAvaliacao,
    avaliacoesDoModulo,
    registrarTempo,
    estatisticas,
    CONQUISTAS,
    avaliarConquistas,
  };
})(globalThis.AC = globalThis.AC || {});
