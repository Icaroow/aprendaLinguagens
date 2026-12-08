/*
 * elixir/glossario.js — termos apresentados no Módulo 00 de Elixir. Entram no
 * mesmo glossário da plataforma; termos que já existem na trilha de C (como
 * algoritmo, CPU, compilador) são reaproveitados pelas aulas de Elixir.
 */
(function (AC) {
  'use strict';

  const termos = {
    'maquina-virtual': ['Máquina virtual', 'Programa que executa um código intermediário (bytecode) em vez das instruções do processador, como a BEAM e a JVM.', 'ex00-a01'],
    beam: ['BEAM', 'A máquina virtual do Erlang, onde também roda o Elixir. Executa bytecode e oferece processos leves, isolamento e distribuição.', 'ex00-a01'],
    iex: ['IEx', 'O terminal interativo do Elixir: avalia uma expressão por vez e mostra o resultado.', 'ex00-a01'],
    pseudocodigo: ['Pseudocódigo', 'Descrição de um algoritmo em texto estruturado, perto da linguagem humana, sem depender de uma linguagem de programação.', 'ex00-a02'],
    fluxograma: ['Fluxograma', 'Desenho de um algoritmo com símbolos ligados por setas: oval, retângulo, losango e paralelogramo.', 'ex00-a02'],
    'teste-de-mesa': ['Teste de mesa', 'Execução de um algoritmo à mão, passo a passo, anotando o valor de cada coisa depois de cada passo.', 'ex00-a02'],
    'caso-limite': ['Caso-limite', 'Entrada na fronteira do que um algoritmo aceita, como a lista vazia ou o zero, onde os erros costumam aparecer.', 'ex00-a02'],
    'valor-logico': ['Valor lógico (booleano)', 'Verdadeiro ou falso. Em Elixir, os átomos true e false.', 'ex00-a03'],
    'tabela-verdade': ['Tabela-verdade', 'Tabela com todas as combinações de valores lógicos de uma expressão e o resultado de cada uma.', 'ex00-a03'],
    'curto-circuito': ['Curto-circuito', 'Parar de avaliar uma expressão lógica quando o resultado já está decidido: false and ... e true or ... não avaliam o lado direito.', 'ex00-a03'],
    'pensamento-computacional': ['Pensamento computacional', 'Forma de resolver problemas com decomposição, reconhecimento de padrões, abstração e algoritmos.', 'ex00-a03'],
    decomposicao: ['Decomposição', 'Quebrar um problema grande em partes menores, mais fáceis de resolver.', 'ex00-a03'],
    abstracao: ['Abstração', 'Ignorar os detalhes que não importam para a pergunta que se quer responder.', 'ex00-a03'],
    'tipo-de-dado': ['Tipo de dado', 'O que um valor pode ser e que operações fazem sentido com ele: inteiro, float, texto, lista...', 'ex00-a04'],
    variavel: ['Variável', 'Nome que se refere a um valor. Em Elixir, o valor nunca muda; o nome pode ser revinculado a outro valor.', 'ex00-a04'],
    vinculacao: ['Vinculação', 'Ligar um nome a um valor. Em Elixir, substitui a atribuição das linguagens imperativas: o valor não é alterado.', 'ex00-a04'],
    'tipagem-dinamica': ['Tipagem dinâmica', 'O tipo pertence ao valor, e é verificado durante a execução; o mesmo nome pode se referir a valores de tipos diferentes.', 'ex00-a04'],
    'ponto-flutuante': ['Ponto flutuante (float)', 'Número com casas decimais guardado em binário, com precisão limitada: 0.1 + 0.2 não dá exatamente 0.3.', 'ex00-a04'],
    atomo: ['Átomo', 'Constante cujo nome é o próprio valor, como :ok e :error. true, false e nil também são átomos.', 'ex00-a04'],
    'estrutura-de-controle': ['Estrutura de controle', 'Forma de decidir a ordem dos passos: sequência, decisão ou repetição.', 'ex00-a05'],
    laco: ['Laço (repetição)', 'Estrutura que executa os mesmos passos várias vezes. Em Elixir, feita com Enum ou recursão.', 'ex00-a05'],
    acumulador: ['Acumulador', 'Valor levado de uma etapa para a próxima numa repetição, como o total de um Enum.reduce.', 'ex00-a05'],
    'funcao-anonima': ['Função anônima', 'Função sem nome, escrita fn parâmetros -> corpo end, que pode ser guardada num nome ou passada como argumento.', 'ex00-a05'],
    paradigma: ['Paradigma de programação', 'Estilo de organizar o pensamento e o código, como o imperativo, o orientado a objetos e o funcional.', 'ex00-a06'],
    'programacao-imperativa': ['Programação imperativa', 'Paradigma em que o programa é uma sequência de comandos que alteram o estado com atribuições.', 'ex00-a06'],
    estado: ['Estado', 'O conjunto de valores guardados por um programa num dado momento.', 'ex00-a06'],
    'objeto-oo': ['Objeto', 'Na orientação a objetos, uma unidade que junta dados (estado) e comportamentos (métodos).', 'ex00-a06'],
    encapsulamento: ['Encapsulamento', 'Esconder os detalhes internos de um objeto atrás dos seus métodos.', 'ex00-a06'],
    'programacao-declarativa': ['Programação declarativa', 'Estilo em que se diz o que se quer, e não como fazer, como em SQL e na programação funcional.', 'ex00-a06'],
    'programacao-funcional': ['Programação funcional', 'Paradigma que constrói programas com funções que recebem e devolvem valores imutáveis, isolando os efeitos colaterais.', 'ex00-a07'],
    imutabilidade: ['Imutabilidade', 'Propriedade de um valor que nunca muda depois de criado; "mudar" é criar um valor novo.', 'ex00-a07'],
    'funcao-pura': ['Função pura', 'Função que devolve sempre o mesmo resultado para as mesmas entradas e não tem efeitos colaterais.', 'ex00-a07'],
    'efeito-colateral': ['Efeito colateral', 'Algo que uma função faz além de devolver um valor: escrever na tela, gravar um arquivo, ler o relógio, alterar dados.', 'ex00-a07'],
    'transparencia-referencial': ['Transparência referencial', 'Poder trocar uma chamada de função pelo seu resultado sem mudar o programa. Vale para funções puras.', 'ex00-a07'],
    'funcao-de-ordem-superior': ['Função de ordem superior', 'Função que recebe ou devolve outras funções, como Enum.map.', 'ex00-a07'],
    'operador-pipe': ['Operador pipe (|>)', 'Leva o valor da esquerda para o primeiro argumento da função da direita: x |> f(a) é f(x, a).', 'ex00-a07'],
    recursao: ['Recursão', 'Técnica em que uma função chama a si mesma com um problema menor, até chegar a um caso base.', 'ex00-a08'],
    'caso-base': ['Caso base', 'A entrada de uma função recursiva que se resolve sem nova chamada, como factorial(0) ou a lista vazia.', 'ex00-a08'],
    'pilha-de-chamadas': ['Pilha de chamadas', 'Onde ficam as chamadas de função que ainda esperam um resultado, com o que falta fazer em cada uma.', 'ex00-a08'],
    'recursao-de-cauda': ['Recursão de cauda', 'Recursão em que a chamada é a última coisa que a função faz; a BEAM não precisa guardar nada na pilha.', 'ex00-a08'],
  };

  Object.entries(termos).forEach(([id, [termo, definicao, aula]]) => {
    if (AC.conteudos.pt.glossario[id]) throw new Error(`Termo duplicado no glossário: ${id}`);
    AC.conteudos.pt.glossario[id] = { id, termo, definicao, aula };
  });
})(globalThis.AC = globalThis.AC || {});
