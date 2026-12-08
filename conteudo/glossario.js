/*
 * glossario.js — termos técnicos com definição curta.
 *
 * Nas aulas, um termo marcado com AC.h.termo('id', 'texto') vira um botão que
 * mostra esta definição. O campo "aula" indica onde o termo é apresentado.
 */
(function (AC) {
  'use strict';

  const termos = {
    computacao: ['Computação', 'Processamento de informação feito seguindo regras precisas: dados entram, são transformados e um resultado sai.', 'm01-a01'],
    algoritmo: ['Algoritmo', 'Sequência finita de passos precisos e sem ambiguidade que resolve um problema.', 'm01-a01'],
    programa: ['Programa', 'Algoritmo escrito em uma linguagem que um computador consegue executar, diretamente ou depois de traduzido.', 'm01-a01'],
    programacao: ['Programação', 'Atividade de entender um problema, projetar uma solução, escrevê-la como programa, testá-la e corrigi-la.', 'm01-a01'],
    entrada: ['Entrada', 'Dados que um programa recebe do mundo externo: o que é digitado, lido de um arquivo, captado por um sensor.', 'm01-a01'],
    processamento: ['Processamento', 'As operações que o programa faz sobre os dados de entrada para chegar ao resultado.', 'm01-a01'],
    saida: ['Saída', 'Resultado que o programa entrega: texto na tela, um arquivo gravado, um som, um sinal para outro aparelho.', 'm01-a01'],
    hardware: ['Hardware', 'A parte física do computador: processador, memória, placa-mãe, discos, teclado, tela.', 'm01-a02'],
    software: ['Software', 'Programas: conjuntos de instruções e dados que dizem ao hardware o que fazer.', 'm01-a02'],
    firmware: ['Firmware', 'Software gravado em um chip do próprio aparelho, como o UEFI da placa-mãe, que inicia o computador.', 'm01-a02'],
    periferico: ['Periférico', 'Dispositivo ligado ao computador para entrada ou saída de dados: teclado, mouse, monitor, impressora.', 'm01-a02'],
    driver: ['Driver', 'Software que ensina o sistema operacional a controlar um dispositivo de hardware específico.', 'm01-a02'],
    arquitetura: ['Arquitetura de processador', 'O conjunto de instruções que uma família de processadores entende, como x86-64 (PCs) e ARM (celulares e Macs recentes).', 'm01-a02'],
    cpu: ['CPU (processador)', 'Unidade central de processamento: o componente que busca, decodifica e executa as instruções dos programas.', 'm01-a03'],
    registrador: ['Registrador', 'Pequeno espaço de armazenamento dentro da CPU, o mais rápido do computador, usado nas operações em andamento.', 'm01-a03'],
    ula: ['ULA', 'Unidade lógica e aritmética: a parte da CPU que faz contas e comparações.', 'm01-a03'],
    pc: ['Contador de programa (PC)', 'Registrador que guarda o endereço da próxima instrução a ser buscada na memória.', 'm01-a03'],
    clock: ['Clock', 'Sinal que marca o ritmo da CPU. 3 GHz significa 3 bilhões de ciclos por segundo.', 'm01-a03'],
    nucleo: ['Núcleo (core)', 'Unidade de execução completa dentro de um processador. Com vários núcleos, várias instruções correm de fato ao mesmo tempo.', 'm01-a03'],
    ram: ['Memória RAM', 'Memória principal: guarda os programas em execução e seus dados. É rápida e volátil.', 'm01-a03'],
    volatil: ['Volátil', 'Que perde o conteúdo quando a energia é desligada, como a memória RAM.', 'm01-a03'],
    endereco: ['Endereço de memória', 'Número que identifica cada posição da memória, como o número de uma casa numa rua.', 'm01-a03'],
    armazenamento: ['Armazenamento', 'Dispositivo que guarda dados de forma permanente, mesmo desligado: SSD, HD, pen drive.', 'm01-a03'],
    cache: ['Memória cache', 'Memória pequena e muito rápida, dentro ou perto da CPU, que guarda cópias dos dados usados com mais frequência.', 'm01-a03'],
    bit: ['Bit', 'A menor unidade de informação: vale 0 ou 1.', 'm01-a03'],
    byte: ['Byte', 'Grupo de 8 bits. É a unidade usada para medir memória e arquivos.', 'm01-a03'],
    so: ['Sistema operacional', 'Software que gerencia o hardware e oferece serviços aos programas: Windows, macOS, Linux, Android, iOS.', 'm01-a04'],
    kernel: ['Kernel (núcleo do SO)', 'A parte central do sistema operacional, que controla diretamente processador, memória e dispositivos.', 'm01-a04'],
    processo: ['Processo', 'Um programa em execução, com sua própria área de memória e seu estado.', 'm01-a04'],
    escalonador: ['Escalonador', 'Parte do sistema operacional que decide qual processo usa a CPU a cada instante.', 'm01-a04'],
    'sistema-arquivos': ['Sistema de arquivos', 'Forma como o sistema operacional organiza arquivos e pastas no armazenamento.', 'm01-a04'],
    caminho: ['Caminho', 'Endereço de um arquivo na árvore de pastas, como /home/ana/ola.c ou C:\\Users\\ana\\ola.c.', 'm01-a04'],
    'chamada-sistema': ['Chamada de sistema', 'Pedido que um programa faz ao sistema operacional, por exemplo para escrever na tela ou abrir um arquivo.', 'm01-a04'],
    'codigo-maquina': ['Código de máquina', 'Instruções em binário que o processador executa diretamente. Cada arquitetura tem o seu.', 'm01-a05'],
    assembly: ['Assembly', 'Forma textual do código de máquina, com nomes curtos para cada instrução (mov, add). Também é específico de cada arquitetura.', 'm01-a05'],
    'alto-nivel': ['Linguagem de alto nível', 'Linguagem mais próxima do raciocínio humano do que do hardware, como C, Python e Java.', 'm01-a05'],
    'baixo-nivel': ['Linguagem de baixo nível', 'Linguagem próxima do hardware: código de máquina e assembly.', 'm01-a05'],
    sintaxe: ['Sintaxe', 'As regras de escrita de uma linguagem: que símbolos usar e em que ordem.', 'm01-a05'],
    semantica: ['Semântica', 'O significado do que foi escrito: o que o programa realmente faz.', 'm01-a05'],
    'erro-logica': ['Erro de lógica', 'Erro em que o programa é válido e roda, mas faz algo diferente do que se queria.', 'm01-a05'],
    'codigo-fonte': ['Código-fonte', 'O texto do programa escrito em uma linguagem de programação, como um arquivo .c.', 'm01-a06'],
    compilador: ['Compilador', 'Programa que traduz o código-fonte inteiro para código de máquina, gerando um executável. Exemplos: GCC e Clang.', 'm01-a06'],
    interpretador: ['Interpretador', 'Programa que lê o código e o executa enquanto lê, sem gerar um executável separado.', 'm01-a06'],
    executavel: ['Executável', 'Arquivo com código de máquina pronto para o sistema operacional carregar e executar.', 'm01-a06'],
    bytecode: ['Bytecode', 'Código intermediário, mais simples que o código-fonte, executado por uma máquina virtual (como a do Java) ou um interpretador.', 'm01-a06'],
    preprocessador: ['Pré-processador', 'Primeira etapa da compilação em C: trata as linhas que começam com #, como #include.', 'm01-a07'],
    montador: ['Montador (assembler)', 'Programa que traduz assembly para código de máquina, gerando um arquivo objeto.', 'm01-a07'],
    ligador: ['Ligador (linker)', 'Programa que junta arquivos objeto e bibliotecas em um único executável.', 'm01-a07'],
    objeto: ['Arquivo objeto', 'Arquivo (.o) com código de máquina de uma parte do programa, ainda incompleto para executar sozinho.', 'm01-a07'],
    'biblioteca-padrao': ['Biblioteca padrão', 'Conjunto de funções que acompanha toda implementação de C, como printf, scanf e malloc.', 'm01-a07'],
    'codigo-saida': ['Código de saída', 'Número que um programa entrega ao sistema operacional ao terminar. Por convenção, 0 indica sucesso.', 'm01-a07'],
    main: ['main', 'A função onde a execução de um programa C começa.', 'm01-a08'],
    cabecalho: ['Arquivo de cabeçalho', 'Arquivo .h com declarações de funções e tipos, incluído com #include. Exemplo: stdio.h.', 'm01-a08'],
    printf: ['printf', 'Função da biblioteca padrão que escreve texto formatado na saída padrão, normalmente o terminal.', 'm01-a08'],
    'sequencia-escape': ['Sequência de escape', 'Combinação iniciada por \\ que representa um caractere especial dentro de um texto, como \\n (nova linha).', 'm01-a08'],
    'padrao-c': ['Padrão da linguagem C', 'Documento ISO que define a linguagem. Versões: C89/C90, C99, C11, C17 e C23.', 'm01-a08'],
  };

  Object.entries(termos).forEach(([id, [termo, definicao, aula]]) => {
    AC.conteudos.pt.glossario[id] = { id, termo, definicao, aula };
  });
})(globalThis.AC = globalThis.AC || {});
