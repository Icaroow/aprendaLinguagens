/*
 * Avaliação do Módulo 1: banco de 24 questões, 3 por aula.
 * Cada prova sorteia 12: uma de cada aula e as demais ao acaso.
 */
(function (AC) {
  'use strict';
  const { codigo } = AC.h;

  const q = (aula, dados) => Object.assign({ aula, dificuldade: 2 }, dados);

  AC.conteudos.pt.avaliacoes.m01 = {
    modulo: 'm01',
    numQuestoes: 12,
    notaMinima: 70,
    banco: [
      q('m01-a01', {
        id: 'm01-q01', tipo: 'multipla', conceito: 'Algoritmo',
        enunciado: '<p>O que é um algoritmo?</p>',
        opcoes: [
          { texto: 'Uma sequência finita de passos precisos que resolve um problema.', correta: true },
          { texto: 'Um tipo de computador.' },
          { texto: 'Uma linguagem de programação.' },
          { texto: 'Um arquivo executável.' },
        ],
        explicacao: '<p>Algoritmo é a sequência de passos; ele existe antes de ser escrito em qualquer linguagem.</p>',
      }),
      q('m01-a01', {
        id: 'm01-q02', tipo: 'multipla', conceito: 'Entrada, processamento e saída',
        enunciado: '<p>Num aplicativo de mapas, calcular o caminho mais curto entre dois pontos é:</p>',
        opcoes: [
          { texto: 'Processamento.', correta: true },
          { texto: 'Entrada.' },
          { texto: 'Saída.' },
          { texto: 'Armazenamento.' },
        ],
        explicacao: '<p>A posição e o destino são a entrada; a rota mostrada é a saída; o cálculo entre uma coisa e outra é o processamento.</p>',
      }),
      q('m01-a01', {
        id: 'm01-q03', tipo: 'vf', conceito: 'Programa e precisão',
        enunciado: '<p>Marque verdadeiro ou falso.</p>',
        afirmacoes: [
          { texto: 'Um programa é um algoritmo escrito em uma linguagem de programação.', valor: true },
          { texto: 'O computador interpreta instruções ambíguas da forma mais sensata.', valor: false },
        ],
        explicacao: '<p>O computador não interpreta intenções; executa o que está escrito.</p>',
      }),
      q('m01-a02', {
        id: 'm01-q04', tipo: 'multipla', conceito: 'Periféricos',
        enunciado: '<p>Qual destes é um dispositivo de saída?</p>',
        opcoes: [
          { texto: 'Monitor.', correta: true },
          { texto: 'Teclado.' },
          { texto: 'Microfone.' },
          { texto: 'Scanner.' },
        ],
        explicacao: '<p>O monitor mostra informação ao usuário. Teclado, microfone e scanner trazem informação para o computador.</p>',
      }),
      q('m01-a02', {
        id: 'm01-q05', tipo: 'multipla', conceito: 'Drivers',
        enunciado: '<p>O que é um driver?</p>',
        opcoes: [
          { texto: 'Um software que permite ao sistema operacional controlar um dispositivo de hardware.', correta: true },
          { texto: 'Uma peça física da placa-mãe.' },
          { texto: 'Um aplicativo de edição de texto.' },
          { texto: 'Um tipo de memória.' },
        ],
        explicacao: '<p>Driver é software especializado em um dispositivo; o sistema operacional o usa para conversar com o hardware.</p>',
      }),
      q('m01-a02', {
        id: 'm01-q06', tipo: 'vf', conceito: 'Hardware e software',
        enunciado: '<p>Marque verdadeiro ou falso.</p>',
        afirmacoes: [
          { texto: 'Software são as instruções que dizem ao hardware o que fazer.', valor: true },
          { texto: 'O teclado é um software.', valor: false },
        ],
        explicacao: '<p>O teclado é hardware, um periférico de entrada.</p>',
      }),
      q('m01-a03', {
        id: 'm01-q07', tipo: 'multipla', conceito: 'Memória RAM',
        enunciado: '<p>Onde ficam os programas enquanto estão sendo executados?</p>',
        opcoes: [
          { texto: 'Na memória RAM.', correta: true },
          { texto: 'Somente no SSD.' },
          { texto: 'No monitor.' },
          { texto: 'No teclado.' },
        ],
        explicacao: '<p>O sistema operacional copia o programa para a RAM, de onde a CPU busca as instruções.</p>',
      }),
      q('m01-a03', {
        id: 'm01-q08', tipo: 'multipla', conceito: 'Clock',
        enunciado: '<p>Um processador de 3 GHz realiza aproximadamente quantos ciclos de clock por segundo?</p>',
        opcoes: [
          { texto: '3 bilhões.', correta: true },
          { texto: '3 milhões.' },
          { texto: '3 mil.' },
          { texto: '3 trilhões.' },
        ],
        explicacao: '<p>Giga significa bilhão: 3 GHz são 3 bilhões de ciclos por segundo.</p>',
      }),
      q('m01-a03', {
        id: 'm01-q09', tipo: 'lacunas', conceito: 'Bits e bytes', formato: 'html',
        enunciado: '<p>Complete.</p>',
        modelo: '<p>Cada {{0}} vale 0 ou 1. Um {{1}} é formado por 8 deles.</p>',
        lacunas: [
          { aceitas: ['bit'], opcoes: ['bit', 'byte', 'registrador'] },
          { aceitas: ['byte'], opcoes: ['bit', 'byte', 'registrador'] },
        ],
        explicacao: '<p>Bit é a menor unidade (0 ou 1); um byte tem 8 bits.</p>',
      }),
      q('m01-a04', {
        id: 'm01-q10', tipo: 'multipla', conceito: 'Funções do sistema operacional',
        enunciado: '<p>Qual destas tarefas NÃO é do sistema operacional?</p>',
        opcoes: [
          { texto: 'Traduzir código C para código de máquina.', correta: true },
          { texto: 'Gerenciar processos.' },
          { texto: 'Gerenciar a memória.' },
          { texto: 'Organizar arquivos e pastas.' },
        ],
        explicacao: '<p>Traduzir código C é trabalho do compilador. As outras três são tarefas centrais do SO.</p>',
      }),
      q('m01-a04', {
        id: 'm01-q11', tipo: 'multipla', conceito: 'Kernel',
        enunciado: '<p>O kernel é:</p>',
        opcoes: [
          { texto: 'O núcleo do sistema operacional, que controla diretamente o hardware e os recursos.', correta: true },
          { texto: 'A interface gráfica do sistema.' },
          { texto: 'Um aplicativo instalado pelo usuário.' },
          { texto: 'O firmware da placa-mãe.' },
        ],
        explicacao: '<p>O kernel é a parte central do SO. A interface gráfica e os aplicativos rodam sobre ele.</p>',
      }),
      q('m01-a04', {
        id: 'm01-q12', tipo: 'vf', conceito: 'Processos e sistemas',
        enunciado: '<p>Marque verdadeiro ou falso.</p>',
        afirmacoes: [
          { texto: 'Um processo é um programa em execução.', valor: true },
          { texto: 'O Linux é usado apenas em computadores pessoais.', valor: false },
        ],
        explicacao: '<p>O Linux roda em servidores, celulares (via Android), supercomputadores e muito mais.</p>',
      }),
      q('m01-a05', {
        id: 'm01-q13', tipo: 'multipla', conceito: 'Assembly',
        enunciado: '<p>O que é assembly?</p>',
        opcoes: [
          { texto: 'A forma textual das instruções de máquina, específica de cada arquitetura.', correta: true },
          { texto: 'Uma linguagem de alto nível que roda em qualquer processador.' },
          { texto: 'Um sistema operacional.' },
          { texto: 'Um tipo de memória.' },
        ],
        explicacao: '<p>Assembly dá nomes legíveis às instruções de máquina e, por isso, muda de uma arquitetura para outra.</p>',
      }),
      q('m01-a05', {
        id: 'm01-q14', tipo: 'multipla', conceito: 'Erros de sintaxe',
        enunciado: '<p>Um erro de sintaxe é:</p>',
        opcoes: [
          { texto: 'Uma violação das regras de escrita da linguagem, como esquecer um ponto e vírgula.', correta: true },
          { texto: 'Um resultado errado produzido por código válido.' },
          { texto: 'A falta de memória durante a execução.' },
          { texto: 'Uma falha de hardware.' },
        ],
        explicacao: '<p>Resultado errado com código válido é erro de lógica. Erro de sintaxe é escrever fora das regras da linguagem.</p>',
      }),
      q('m01-a05', {
        id: 'm01-q15', tipo: 'vf', conceito: 'Características de C',
        enunciado: '<p>Marque verdadeiro ou falso.</p>',
        afirmacoes: [
          { texto: 'C permite manipular endereços de memória diretamente.', valor: true },
          { texto: 'O código de máquina é o mesmo para todos os processadores.', valor: false },
        ],
        explicacao: '<p>C dá acesso a endereços por meio de ponteiros. Cada arquitetura tem seu próprio código de máquina.</p>',
      }),
      q('m01-a06', {
        id: 'm01-q16', tipo: 'multipla', conceito: 'Código-fonte',
        enunciado: '<p>O que é código-fonte?</p>',
        opcoes: [
          { texto: 'O texto do programa escrito em uma linguagem de programação.', correta: true },
          { texto: 'O arquivo executável.' },
          { texto: 'O código de máquina.' },
          { texto: 'A saída do programa.' },
        ],
        explicacao: '<p>Código-fonte é o texto que você escreve, como um arquivo .c.</p>',
      }),
      q('m01-a06', {
        id: 'm01-q17', tipo: 'multipla', conceito: 'Compilação',
        enunciado: '<p>Qual é a principal vantagem de distribuir um programa já compilado?</p>',
        opcoes: [
          { texto: 'Quem vai usar não precisa ter o compilador para executá-lo.', correta: true },
          { texto: 'Ele roda em qualquer sistema operacional.' },
          { texto: 'Ele não tem erros.' },
          { texto: 'Ele é mais fácil de editar.' },
        ],
        explicacao: '<p>O executável já está em código de máquina. Mas ele é preso a um sistema e a uma arquitetura, e pode ter erros de lógica.</p>',
      }),
      q('m01-a06', {
        id: 'm01-q18', tipo: 'vf', conceito: 'Compiladores e interpretadores',
        enunciado: '<p>Marque verdadeiro ou falso.</p>',
        afirmacoes: [
          { texto: 'GCC e Clang são compiladores de C.', valor: true },
          { texto: 'Um interpretador gera um arquivo executável antes de rodar o programa.', valor: false },
        ],
        explicacao: '<p>Gerar um executável é característica do compilador.</p>',
      }),
      q('m01-a07', {
        id: 'm01-q19', tipo: 'ordenar', conceito: 'Ferramentas da compilação',
        enunciado: '<p>Ordene as ferramentas na sequência em que o GCC as usa.</p>',
        itens: ['Pré-processador', 'Compilador', 'Montador', 'Ligador'],
        explicacao: '<p>Pré-processador (.i), compilador (.s), montador (.o) e ligador (executável).</p>',
      }),
      q('m01-a07', {
        id: 'm01-q20', tipo: 'multipla', conceito: 'Início da execução',
        enunciado: '<p>Quem chama a função main?</p>',
        opcoes: [
          { texto: 'O código de inicialização incluído no executável, depois que o sistema operacional carrega o programa.', correta: true },
          { texto: 'O compilador.' },
          { texto: 'O usuário, diretamente.' },
          { texto: 'O pré-processador.' },
        ],
        explicacao: '<p>O SO carrega o programa e inicia a execução; um pequeno código de inicialização prepara o ambiente e chama main.</p>',
      }),
      q('m01-a07', {
        id: 'm01-q21', tipo: 'multipla', conceito: 'Arquivo objeto',
        enunciado: '<p>Qual arquivo contém código de máquina, mas ainda não pode ser executado sozinho?</p>',
        opcoes: [
          { texto: 'O arquivo objeto (.o).', correta: true },
          { texto: 'O código-fonte (.c).' },
          { texto: 'O arquivo pré-processado (.i).' },
          { texto: 'O arquivo de assembly (.s).' },
        ],
        explicacao: '<p>O .o já é código de máquina, mas falta o ligador juntar as bibliotecas e o código de inicialização.</p>',
      }),
      q('m01-a08', {
        id: 'm01-q22', tipo: 'multipla', conceito: 'printf',
        enunciado: '<p>Qual linha mostra <code>Oi</code> e pula para a linha seguinte?</p>',
        opcoes: [
          { texto: '<code>printf("Oi\\n");</code>', correta: true },
          { texto: '<code>printf(Oi\\n);</code>' },
          { texto: '<code>Printf("Oi\\n");</code>' },
          { texto: '<code>printf("Oi/n");</code>' },
        ],
        explicacao: '<p>O texto precisa estar entre aspas, printf é escrito em minúsculas e a quebra de linha usa barra invertida: \\n.</p>',
      }),
      q('m01-a08', {
        id: 'm01-q23', tipo: 'multipla', conceito: 'Saída de printf',
        enunciado: `<p>Qual é a saída deste trecho?</p>${codigo('printf("1\\n2");')}`,
        opcoes: [
          { texto: '<pre class="saida-opcao">1\n2</pre>', correta: true },
          { texto: '<pre class="saida-opcao">1\\n2</pre>' },
          { texto: '<pre class="saida-opcao">12</pre>' },
          { texto: '<pre class="saida-opcao">1 2</pre>' },
        ],
        explicacao: '<p>O \\n vira uma quebra de linha entre o 1 e o 2.</p>',
      }),
      q('m01-a08', {
        id: 'm01-q24', tipo: 'vf', conceito: 'Estrutura do programa',
        enunciado: '<p>Marque verdadeiro ou falso.</p>',
        afirmacoes: [
          { texto: 'A execução começa pela primeira linha do arquivo, mesmo que ela seja um #include.', valor: false },
          { texto: 'return 0; em main indica sucesso ao sistema operacional.', valor: true },
        ],
        explicacao: '<p>A execução começa em main. O #include é resolvido antes, pelo pré-processador.</p>',
      }),
    ],
  };
})(globalThis.AC);
