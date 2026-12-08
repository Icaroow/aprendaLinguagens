/*
 * Module 1 assessment in English: same 24 questions (3 per lesson), same ids
 * and answer keys as conteudo/m01/avaliacao.js.
 */
(function (AC) {
  'use strict';
  const { codigo } = AC.h.para('en');

  const q = (aula, dados) => Object.assign({ aula, dificuldade: 2 }, dados);

  AC.conteudos.en.avaliacoes.m01 = {
    modulo: 'm01',
    numQuestoes: 12,
    notaMinima: 70,
    banco: [
      q('m01-a01', {
        id: 'm01-q01', tipo: 'multipla', conceito: 'Algorithm',
        enunciado: '<p>What is an algorithm?</p>',
        opcoes: [
          { texto: 'A finite sequence of precise steps that solves a problem.', correta: true },
          { texto: 'A type of computer.' },
          { texto: 'A programming language.' },
          { texto: 'An executable file.' },
        ],
        explicacao: '<p>An algorithm is the sequence of steps; it exists before it is written in any language.</p>',
      }),
      q('m01-a01', {
        id: 'm01-q02', tipo: 'multipla', conceito: 'Input, processing and output',
        enunciado: '<p>In a maps app, working out the shortest route between two points is:</p>',
        opcoes: [
          { texto: 'Processing.', correta: true },
          { texto: 'Input.' },
          { texto: 'Output.' },
          { texto: 'Storage.' },
        ],
        explicacao: '<p>The position and the destination are the input; the route shown is the output; the calculation in between is the processing.</p>',
      }),
      q('m01-a01', {
        id: 'm01-q03', tipo: 'vf', conceito: 'Programs and precision',
        enunciado: '<p>Mark true or false.</p>',
        afirmacoes: [
          { texto: 'A program is an algorithm written in a programming language.', valor: true },
          { texto: 'The computer interprets ambiguous instructions in the most sensible way.', valor: false },
        ],
        explicacao: '<p>The computer does not interpret intentions; it runs what is written.</p>',
      }),
      q('m01-a02', {
        id: 'm01-q04', tipo: 'multipla', conceito: 'Peripherals',
        enunciado: '<p>Which of these is an output device?</p>',
        opcoes: [
          { texto: 'Monitor.', correta: true },
          { texto: 'Keyboard.' },
          { texto: 'Microphone.' },
          { texto: 'Scanner.' },
        ],
        explicacao: '<p>The monitor shows information to the user. The keyboard, microphone and scanner bring information into the computer.</p>',
      }),
      q('m01-a02', {
        id: 'm01-q05', tipo: 'multipla', conceito: 'Drivers',
        enunciado: '<p>What is a driver?</p>',
        opcoes: [
          { texto: 'Software that lets the operating system control a hardware device.', correta: true },
          { texto: 'A physical part of the motherboard.' },
          { texto: 'A text editing application.' },
          { texto: 'A type of memory.' },
        ],
        explicacao: '<p>A driver is software specialized in one device; the operating system uses it to talk to the hardware.</p>',
      }),
      q('m01-a02', {
        id: 'm01-q06', tipo: 'vf', conceito: 'Hardware and software',
        enunciado: '<p>Mark true or false.</p>',
        afirmacoes: [
          { texto: 'Software is the instructions that tell the hardware what to do.', valor: true },
          { texto: 'The keyboard is software.', valor: false },
        ],
        explicacao: '<p>The keyboard is hardware, an input peripheral.</p>',
      }),
      q('m01-a03', {
        id: 'm01-q07', tipo: 'multipla', conceito: 'RAM',
        enunciado: '<p>Where do programs live while they are running?</p>',
        opcoes: [
          { texto: 'In RAM.', correta: true },
          { texto: 'Only on the SSD.' },
          { texto: 'On the monitor.' },
          { texto: 'On the keyboard.' },
        ],
        explicacao: '<p>The operating system copies the program into RAM, where the CPU fetches the instructions from.</p>',
      }),
      q('m01-a03', {
        id: 'm01-q08', tipo: 'multipla', conceito: 'Clock',
        enunciado: '<p>Roughly how many clock cycles per second does a 3 GHz processor perform?</p>',
        opcoes: [
          { texto: '3 billion.', correta: true },
          { texto: '3 million.' },
          { texto: '3 thousand.' },
          { texto: '3 trillion.' },
        ],
        explicacao: '<p>Giga means billion: 3 GHz is 3 billion cycles per second.</p>',
      }),
      q('m01-a03', {
        id: 'm01-q09', tipo: 'lacunas', conceito: 'Bits and bytes', formato: 'html',
        enunciado: '<p>Complete.</p>',
        modelo: '<p>Each {{0}} is either 0 or 1. A {{1}} is made of 8 of them.</p>',
        lacunas: [
          { aceitas: ['bit'], opcoes: ['bit', 'byte', 'register'] },
          { aceitas: ['byte'], opcoes: ['bit', 'byte', 'register'] },
        ],
        explicacao: '<p>A bit is the smallest unit (0 or 1); a byte has 8 bits.</p>',
      }),
      q('m01-a04', {
        id: 'm01-q10', tipo: 'multipla', conceito: 'What the operating system does',
        enunciado: '<p>Which of these jobs does NOT belong to the operating system?</p>',
        opcoes: [
          { texto: 'Translating C code into machine code.', correta: true },
          { texto: 'Managing processes.' },
          { texto: 'Managing memory.' },
          { texto: 'Organizing files and folders.' },
        ],
        explicacao: '<p>Translating C code is the compiler\'s job. The other three are core tasks of the OS.</p>',
      }),
      q('m01-a04', {
        id: 'm01-q11', tipo: 'multipla', conceito: 'Kernel',
        enunciado: '<p>The kernel is:</p>',
        opcoes: [
          { texto: 'The core of the operating system, which directly controls the hardware and resources.', correta: true },
          { texto: 'The system\'s graphical interface.' },
          { texto: 'An application installed by the user.' },
          { texto: 'The motherboard firmware.' },
        ],
        explicacao: '<p>The kernel is the central part of the OS. The graphical interface and applications run on top of it.</p>',
      }),
      q('m01-a04', {
        id: 'm01-q12', tipo: 'vf', conceito: 'Processes and systems',
        enunciado: '<p>Mark true or false.</p>',
        afirmacoes: [
          { texto: 'A process is a running program.', valor: true },
          { texto: 'Linux is used only on personal computers.', valor: false },
        ],
        explicacao: '<p>Linux runs on servers, phones (through Android), supercomputers and much more.</p>',
      }),
      q('m01-a05', {
        id: 'm01-q13', tipo: 'multipla', conceito: 'Assembly',
        enunciado: '<p>What is assembly?</p>',
        opcoes: [
          { texto: 'The text form of machine instructions, specific to each architecture.', correta: true },
          { texto: 'A high-level language that runs on any processor.' },
          { texto: 'An operating system.' },
          { texto: 'A type of memory.' },
        ],
        explicacao: '<p>Assembly gives readable names to machine instructions and, for that reason, changes from one architecture to another.</p>',
      }),
      q('m01-a05', {
        id: 'm01-q14', tipo: 'multipla', conceito: 'Syntax errors',
        enunciado: '<p>A syntax error is:</p>',
        opcoes: [
          { texto: 'A breach of the language\'s writing rules, such as forgetting a semicolon.', correta: true },
          { texto: 'A wrong result produced by valid code.' },
          { texto: 'Running out of memory while the program runs.' },
          { texto: 'A hardware failure.' },
        ],
        explicacao: '<p>A wrong result from valid code is a logic error. A syntax error is writing outside the language\'s rules.</p>',
      }),
      q('m01-a05', {
        id: 'm01-q15', tipo: 'vf', conceito: 'Features of C',
        enunciado: '<p>Mark true or false.</p>',
        afirmacoes: [
          { texto: 'C lets you work with memory addresses directly.', valor: true },
          { texto: 'Machine code is the same for every processor.', valor: false },
        ],
        explicacao: '<p>C gives access to addresses through pointers. Each architecture has its own machine code.</p>',
      }),
      q('m01-a06', {
        id: 'm01-q16', tipo: 'multipla', conceito: 'Source code',
        enunciado: '<p>What is source code?</p>',
        opcoes: [
          { texto: 'The text of a program written in a programming language.', correta: true },
          { texto: 'The executable file.' },
          { texto: 'Machine code.' },
          { texto: 'The program\'s output.' },
        ],
        explicacao: '<p>Source code is the text you write, such as a .c file.</p>',
      }),
      q('m01-a06', {
        id: 'm01-q17', tipo: 'multipla', conceito: 'Compilation',
        enunciado: '<p>What is the main advantage of distributing a program that is already compiled?</p>',
        opcoes: [
          { texto: 'The people using it do not need the compiler to run it.', correta: true },
          { texto: 'It runs on any operating system.' },
          { texto: 'It has no bugs.' },
          { texto: 'It is easier to edit.' },
        ],
        explicacao: '<p>The executable is already in machine code. But it is tied to one system and one architecture, and it can still have logic errors.</p>',
      }),
      q('m01-a06', {
        id: 'm01-q18', tipo: 'vf', conceito: 'Compilers and interpreters',
        enunciado: '<p>Mark true or false.</p>',
        afirmacoes: [
          { texto: 'GCC and Clang are C compilers.', valor: true },
          { texto: 'An interpreter produces an executable file before running the program.', valor: false },
        ],
        explicacao: '<p>Producing an executable is what a compiler does.</p>',
      }),
      q('m01-a07', {
        id: 'm01-q19', tipo: 'ordenar', conceito: 'Compilation tools',
        enunciado: '<p>Order the tools in the sequence GCC uses them.</p>',
        itens: ['Preprocessor', 'Compiler', 'Assembler', 'Linker'],
        explicacao: '<p>Preprocessor (.i), compiler (.s), assembler (.o) and linker (executable).</p>',
      }),
      q('m01-a07', {
        id: 'm01-q20', tipo: 'multipla', conceito: 'Start of execution',
        enunciado: '<p>Who calls the main function?</p>',
        opcoes: [
          { texto: 'The startup code included in the executable, after the operating system loads the program.', correta: true },
          { texto: 'The compiler.' },
          { texto: 'The user, directly.' },
          { texto: 'The preprocessor.' },
        ],
        explicacao: '<p>The OS loads the program and starts execution; a small piece of startup code prepares the environment and calls main.</p>',
      }),
      q('m01-a07', {
        id: 'm01-q21', tipo: 'multipla', conceito: 'Object file',
        enunciado: '<p>Which file contains machine code but cannot yet run on its own?</p>',
        opcoes: [
          { texto: 'The object file (.o).', correta: true },
          { texto: 'The source code (.c).' },
          { texto: 'The preprocessed file (.i).' },
          { texto: 'The assembly file (.s).' },
        ],
        explicacao: '<p>The .o file is already machine code, but the linker still has to add the libraries and the startup code.</p>',
      }),
      q('m01-a08', {
        id: 'm01-q22', tipo: 'multipla', conceito: 'printf',
        enunciado: '<p>Which line shows <code>Hi</code> and moves on to the next line?</p>',
        opcoes: [
          { texto: '<code>printf("Hi\\n");</code>', correta: true },
          { texto: '<code>printf(Hi\\n);</code>' },
          { texto: '<code>Printf("Hi\\n");</code>' },
          { texto: '<code>printf("Hi/n");</code>' },
        ],
        explicacao: '<p>The text has to be in quotes, printf is written in lowercase and the line break uses a backslash: \\n.</p>',
      }),
      q('m01-a08', {
        id: 'm01-q23', tipo: 'multipla', conceito: 'printf output',
        enunciado: `<p>What is the output of this snippet?</p>${codigo('printf("1\\n2");')}`,
        opcoes: [
          { texto: '<pre class="saida-opcao">1\n2</pre>', correta: true },
          { texto: '<pre class="saida-opcao">1\\n2</pre>' },
          { texto: '<pre class="saida-opcao">12</pre>' },
          { texto: '<pre class="saida-opcao">1 2</pre>' },
        ],
        explicacao: '<p>The \\n becomes a line break between the 1 and the 2.</p>',
      }),
      q('m01-a08', {
        id: 'm01-q24', tipo: 'vf', conceito: 'Program structure',
        enunciado: '<p>Mark true or false.</p>',
        afirmacoes: [
          { texto: 'Execution starts at the first line of the file, even if it is an #include.', valor: false },
          { texto: 'return 0; in main signals success to the operating system.', valor: true },
        ],
        explicacao: '<p>Execution starts in main. The #include is resolved earlier, by the preprocessor.</p>',
      }),
    ],
  };
})(globalThis.AC);
