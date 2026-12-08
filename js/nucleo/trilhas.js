/*
 * trilhas.js — as trilhas de estudo da plataforma: Linguagem C e Elixir.
 *
 * Cada trilha tem seu próprio currículo (AC.conteudo.curriculos[id]), sua aba
 * no menu e sua forma de organizar as aulas:
 *  - C: 10 seções por aula, com exercícios de fixação.
 *  - Elixir: as 14 seções do projeto da Elixir Academy, com exercícios
 *    guiados e independentes em cinco níveis.
 *
 * Os ids de módulo são únicos entre as trilhas (m01... e ex00...), então
 * qualquer tela descobre a trilha a partir de um módulo, aula ou exercício.
 */
(function (AC) {
  'use strict';
  const t = (chave, params) => AC.i18n.t(chave, params);

  const TRILHAS = {
    c: {
      id: 'c',
      rota: 'curriculo',
      nome: () => t('Linguagem C'),
      curto: 'C',
      secoes: [
        { id: 'objetivo', rotulo: () => t('Objetivo') },
        { id: 'conceito', rotulo: () => t('O conceito') },
        { id: 'funcionamento', rotulo: () => t('Como funciona') },
        { id: 'exemplosSimples', rotulo: () => t('Exemplos simples') },
        { id: 'exemplosPraticos', rotulo: () => t('Exemplos práticos') },
        { id: 'visualizacao', rotulo: () => t('Visualização') },
        { id: 'errosComuns', rotulo: () => t('Erros comuns') },
        { id: 'exercicios', tipo: 'exercicios', rotulo: () => t('Exercícios de fixação'),
          intro: () => t('Resolva todos para concluir a aula. Errar faz parte: cada tentativa mostra o que revisar, e as dicas vêm aos poucos.') },
        { id: 'desafio', tipo: 'desafio', rotulo: () => t('Desafio prático') },
        { id: 'resumo', rotulo: () => t('Resumo') },
      ],
      niveis: null,
      requisitoAulas: (n) => t('Concluir as {n} aulas (resolvendo os exercícios de fixação)', { n }),
    },
    elixir: {
      id: 'elixir',
      rota: 'elixir',
      nome: () => t('Elixir'),
      curto: 'Elixir',
      secoes: [
        { id: 'objetivos', rotulo: () => t('Objetivos de aprendizagem') },
        { id: 'preRequisitos', rotulo: () => t('Pré-requisitos') },
        { id: 'introducao', rotulo: () => t('Introdução intuitiva') },
        { id: 'teoria', rotulo: () => t('Fundamentação teórica') },
        { id: 'tecnica', rotulo: () => t('Explicação técnica') },
        { id: 'exemplos', rotulo: () => t('Exemplos comentados') },
        { id: 'interno', rotulo: () => t('Funcionamento interno') },
        { id: 'aplicacoes', rotulo: () => t('Aplicações reais') },
        { id: 'erros', rotulo: () => t('Erros frequentes') },
        { id: 'boasPraticas', rotulo: () => t('Boas práticas') },
        { id: 'guiados', tipo: 'exercicios', rotulo: () => t('Exercícios guiados'),
          intro: () => t('Exercícios com apoio: tente primeiro e, se travar, peça uma dica. Cada dica mostra um pouco mais do caminho, sem entregar a resposta.') },
        { id: 'independentes', tipo: 'exercicios', rotulo: () => t('Exercícios independentes'),
          intro: () => t('Agora sem roteiro. Para concluir a aula, todos os exercícios guiados e independentes precisam estar resolvidos.') },
        { id: 'desafio', tipo: 'desafio', rotulo: () => t('Desafio prático') },
        { id: 'revisao', rotulo: () => t('Revisão e avaliação de domínio') },
      ],
      // Os cinco níveis de exercício do projeto da Elixir Academy (o índice é a dificuldade).
      niveis: [null, () => t('Compreensão'), () => t('Aplicação'), () => t('Resolução de problemas'),
        () => t('Depuração e análise'), () => t('Desafio avançado')],
      requisitoAulas: (n) => t('Concluir as {n} aulas (resolvendo os exercícios guiados e independentes)', { n }),
    },
  };

  const ORDEM = ['c', 'elixir'];

  function curriculo(id) {
    return (AC.conteudo.curriculos || {})[id] || null;
  }

  function doModulo(modId) {
    const id = ORDEM.find((tr) => curriculo(tr) && curriculo(tr).modulos[modId]);
    return id ? TRILHAS[id] : null;
  }

  function daAula(aulaId) {
    const a = AC.conteudo.aulas[aulaId];
    return a ? doModulo(a.modulo) : null;
  }

  function doExercicio(ex) {
    if (!ex) return null;
    if (ex.aula) return daAula(ex.aula);
    if (ex.modulo) return doModulo(ex.modulo);
    return null;
  }

  /** "Módulo 1" ou, quando a trilha não está clara pelo contexto, "Módulo 1 de C". */
  function rotuloModulo(mod, comTrilha) {
    if (!mod) return '';
    const trilha = doModulo(mod.id);
    return comTrilha && trilha
      ? t('Módulo {m} de {trilha}', { m: mod.numero, trilha: trilha.curto })
      : t('Módulo {m}', { m: mod.numero });
  }

  /** Nome de um nível de exercício na trilha (só a trilha Elixir nomeia os níveis). */
  function nomeNivel(trilha, n) {
    return trilha && trilha.niveis && trilha.niveis[n] ? trilha.niveis[n]() : null;
  }

  AC.trilhas = {
    TRILHAS,
    ORDEM,
    lista: () => ORDEM.map((id) => TRILHAS[id]),
    obter: (id) => TRILHAS[id] || null,
    curriculo,
    doModulo,
    daAula,
    doExercicio,
    rotuloModulo,
    nomeNivel,
  };
})(globalThis.AC = globalThis.AC || {});
