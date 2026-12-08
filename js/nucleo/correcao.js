/*
 * correcao.js — corretores puros de cada tipo de exercício.
 *
 * Nenhuma função aqui toca a tela ou o armazenamento: recebem o exercício e a
 * resposta e devolvem o resultado. Isso permite testá-las isoladamente.
 *
 * Formato das respostas:
 *   multipla  → índice da alternativa (na ordem em que foi escrita no conteúdo)
 *   vf        → vetor de true/false/null, um por afirmação
 *   lacunas   → vetor de textos, um por lacuna
 *   ordenar   → vetor com a ordem montada, usando os índices originais dos itens
 */
(function (AC) {
  'use strict';

  const { normalizar } = AC.util;
  const t = (chave, params) => AC.i18n.t(chave, params);

  /** Resultado de uma resposta incompleta: não conta como tentativa. */
  function incompleta(mensagem) {
    return { valida: false, mensagem };
  }

  function corrigirMultipla(ex, resposta) {
    if (typeof resposta !== 'number' || !ex.opcoes[resposta]) {
      return incompleta(t('Escolha uma alternativa antes de verificar.'));
    }
    const opcao = ex.opcoes[resposta];
    return {
      valida: true,
      correto: !!opcao.correta,
      nota: opcao.correta ? 1 : 0,
      feedback: opcao.feedback || null,
      detalhes: { escolhida: resposta },
    };
  }

  function corrigirVF(ex, resposta) {
    const total = ex.afirmacoes.length;
    if (!Array.isArray(resposta) || resposta.length !== total || resposta.some((r) => typeof r !== 'boolean')) {
      return incompleta(t('Marque verdadeiro ou falso em todas as afirmações.'));
    }
    const acertos = ex.afirmacoes.map((a, i) => a.valor === resposta[i]);
    const n = acertos.filter(Boolean).length;
    return {
      valida: true,
      correto: n === total,
      nota: n / total,
      feedback: n === total ? null : t('{n} de {total} afirmações estão corretas.', { n, total }),
      detalhes: { acertos },
    };
  }

  /** Uma lacuna está certa se o texto bate com alguma resposta aceita. */
  function lacunaCerta(lacuna, valor) {
    const v = String(valor == null ? '' : valor);
    if (lacuna.exato) return lacuna.aceitas.some((a) => a.trim() === v.trim());
    return lacuna.aceitas.some((a) => normalizar(a) === normalizar(v));
  }

  function corrigirLacunas(ex, resposta) {
    const total = ex.lacunas.length;
    if (!Array.isArray(resposta) || resposta.length !== total || resposta.some((r) => String(r == null ? '' : r).trim() === '')) {
      return incompleta(t('Preencha todas as lacunas antes de verificar.'));
    }
    const acertos = ex.lacunas.map((l, i) => lacunaCerta(l, resposta[i]));
    const n = acertos.filter(Boolean).length;
    return {
      valida: true,
      correto: n === total,
      nota: n / total,
      feedback: n === total ? null : t('{n} de {total} lacunas estão corretas.', { n, total }),
      detalhes: { acertos },
    };
  }

  function corrigirOrdenar(ex, resposta) {
    const total = ex.itens.length;
    const valida = Array.isArray(resposta) && resposta.length === total &&
      new Set(resposta).size === total && resposta.every((r) => Number.isInteger(r) && r >= 0 && r < total);
    if (!valida) return incompleta(t('A ordem enviada está incompleta.'));
    const acertos = resposta.map((original, posicao) => original === posicao);
    const n = acertos.filter(Boolean).length;
    return {
      valida: true,
      correto: n === total,
      nota: n / total,
      feedback: n === total ? null : t('{n} de {total} itens estão na posição certa.', { n, total }),
      detalhes: { acertos },
    };
  }

  const CORRETORES = {
    multipla: corrigirMultipla,
    vf: corrigirVF,
    lacunas: corrigirLacunas,
    ordenar: corrigirOrdenar,
  };

  /** Ponto de entrada: escolhe o corretor pelo tipo do exercício. */
  function corrigir(ex, resposta) {
    const corretor = CORRETORES[ex.tipo];
    if (!corretor) throw new Error(`Tipo de exercício desconhecido: ${ex.tipo}`);
    return corretor(ex, resposta);
  }

  /** Resposta-modelo de cada tipo (usada na solução comentada e nos testes). */
  function respostaCorreta(ex) {
    switch (ex.tipo) {
      case 'multipla': return ex.opcoes.findIndex((o) => o.correta);
      case 'vf': return ex.afirmacoes.map((a) => a.valor);
      case 'lacunas': return ex.lacunas.map((l) => l.aceitas[0]);
      case 'ordenar': return ex.itens.map((_, i) => i);
      default: throw new Error(`Tipo de exercício desconhecido: ${ex.tipo}`);
    }
  }

  const NOMES_TIPOS = {
    multipla: 'Múltipla escolha',
    vf: 'Verdadeiro ou falso',
    lacunas: 'Preencher lacunas',
    ordenar: 'Ordenar',
  };

  /** Nome do tipo de exercício no idioma ativo. */
  const nomeTipo = (tipo) => t(NOMES_TIPOS[tipo]);

  AC.correcao = { corrigir, respostaCorreta, lacunaCerta, TIPOS: Object.keys(CORRETORES), NOMES_TIPOS, nomeTipo };
})(globalThis.AC = globalThis.AC || {});
