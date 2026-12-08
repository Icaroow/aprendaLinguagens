/* Module 1, lesson 5 — Programming languages: from high level to low level */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'm01-a05',
    modulo: 'm01',
    numero: 5,
    titulo: 'Programming languages: from high level to low level',
    minutos: 25,
    backes: 'Chapter 1, section 1.1',
    secoes: {
      objetivo: `
        <p>You will understand what a programming language is, the difference between syntax and semantics,
        what it means for a language to be high-level or low-level, and where the C language fits in.</p>`,

      conceito: `
        <p>The processor only executes <strong>${t('codigo-maquina', 'machine code')}</strong>: binary
        instructions specific to each architecture. Writing programs that way is possible, but painful and very
        error-prone.</p>

        <p><strong>${t('assembly', 'Assembly')}</strong> gives readable names to each machine instruction, such as
        <code>mov</code> (move) and <code>add</code>. It is still one instruction at a time, and still tied to one
        architecture: a PC's assembly (x86-64) is not a phone's (ARM). That is why machine code and assembly are
        called ${t('baixo-nivel', 'low-level languages')}.</p>

        <p>${t('alto-nivel', 'High-level languages')}, such as C, Python and Java, let you write
        <code>c = a + b;</code> instead of four machine instructions, and the same code works on different
        processors. They have to be translated into machine code before (or while) running; that is the topic
        of the next lesson.</p>

        <p>Every language has ${t('sintaxe', 'syntax')}, its writing rules, and
        ${t('semantica', 'semantics')}, the meaning of what was written. A program can have perfect syntax and
        still do the wrong thing.</p>

        <p>And C? It is a high-level language, but it gives direct access to memory through addresses
        (pointers). That is why some people call it "mid-level". C was created by Dennis Ritchie at Bell Labs in
        the early 1970s, alongside the Unix operating system, which was rewritten in C in 1973.</p>`,

      funcionamento: `
        <p>Here is the same operation at three levels. In C:</p>
        ${codigo(`c = a + b;`, { titulo: 'C' })}
        <p>A typical GCC translation into x86-64 assembly, without optimizations:</p>
        ${codigo(`
          mov  edx, DWORD PTR [rbp-4]    ; copy a from memory into register edx
          mov  eax, DWORD PTR [rbp-8]    ; copy b into register eax
          add  eax, edx                  ; eax = eax + edx
          mov  DWORD PTR [rbp-12], eax   ; store the result in memory, in c`, { lang: 'asm', titulo: 'x86-64 assembly (Intel syntax)' })}
        <p>And the same commands as machine code, written in hexadecimal (each pair of digits is one byte):</p>
        ${codigo(`
          8B 55 FC
          8B 45 F8
          01 D0
          89 45 F4`, { lang: 'texto', titulo: 'Machine code' })}
        <p>On the chip, each of these bytes is a pattern of 8 bits. The byte <code>01</code>, for example, is
        <code>00000001</code>. You will learn to convert between hexadecimal and binary in Module 8.</p>
        ${nota('atencao', `<p>The exact translation varies with the compiler, the options used and the order of the
        variables in memory. What matters here is the proportion: one line of C became four machine instructions,
        each working with registers and addresses.</p>`)}`,

      exemplosSimples: `
        <p><strong>Syntax and semantics in English.</strong></p>
        <ul>
          <li>"The cat ate the fish": correct syntax, clear meaning.</li>
          <li>"Fish the ate cat the": wrong syntax; nobody knows what it means.</li>
          <li>"The fish ate the cat": correct syntax, but the meaning has changed completely.</li>
        </ul>
        <p>The same thing happens in C. Forgetting a <code>;</code> is a syntax error: the compiler rejects the
        program. Writing <code>c = a - b;</code> when you meant to add is a ${t('erro-logica', 'logic error')}: the
        program compiles, runs and gives a wrong result, without any warning.</p>`,

      exemplosPraticos: `
        <div class="tabela-rolavel"><table>
          <caption>Where some languages are used</caption>
          <thead><tr><th scope="col">Language</th><th scope="col">Level</th><th scope="col">Common uses</th></tr></thead>
          <tbody>
            <tr><th scope="row">C</th><td>High, with memory access</td><td>Operating system kernels (Linux's is written mostly in C), firmware, embedded systems, databases such as SQLite, the official Python interpreter</td></tr>
            <tr><th scope="row">Python</th><td>High</td><td>Data science, automation, teaching, web services</td></tr>
            <tr><th scope="row">JavaScript</th><td>High</td><td>Web pages (this site is written in it), servers</td></tr>
            <tr><th scope="row">Assembly</th><td>Low</td><td>System startup, sections that need full control of the processor</td></tr>
          </tbody>
        </table></div>
        <p>Learning C is learning how other languages work underneath: many of them are, quite literally,
        programs written in C.</p>`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 268" role="img" aria-labelledby="a05d-t a05d-d">
            <title id="a05d-t">Levels of abstraction in languages</title>
            <desc id="a05d-d">A ladder from top to bottom: Python and JavaScript, C, assembly, machine code and hardware. The higher up, the closer to human reasoning; the lower down, the closer to the circuitry.</desc>
            <defs><marker id="a05d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <path class="d-seta" d="M56 238V22" marker-end="url(#a05d-p)" marker-start="url(#a05d-p)"/>
            <text class="d-texto-2" x="70" y="30">closer to you</text>
            <text class="d-texto-2" x="70" y="240">closer to the circuitry</text>
            <rect class="d-caixa" x="230" y="12" width="390" height="36" rx="6"/>
            <rect class="d-caixa d-destaque" x="230" y="58" width="390" height="36" rx="6"/>
            <rect class="d-caixa" x="230" y="104" width="390" height="36" rx="6"/>
            <rect class="d-caixa" x="230" y="150" width="390" height="36" rx="6"/>
            <rect class="d-caixa" x="230" y="196" width="390" height="36" rx="6"/>
            <text class="d-texto d-forte" x="246" y="35">Python, JavaScript</text>
            <text class="d-texto-2" x="604" y="35" text-anchor="end">high level</text>
            <text class="d-texto d-forte" x="246" y="81">C</text>
            <text class="d-texto-2" x="604" y="81" text-anchor="end">high level with memory access</text>
            <text class="d-texto d-forte" x="246" y="127">Assembly</text>
            <text class="d-texto-2" x="604" y="127" text-anchor="end">low level, text</text>
            <text class="d-texto d-forte" x="246" y="173">Machine code</text>
            <text class="d-texto-2" x="604" y="173" text-anchor="end">low level, binary</text>
            <text class="d-texto d-forte" x="246" y="219">Hardware</text>
            <text class="d-texto-2" x="604" y="219" text-anchor="end">the circuitry that executes</text>
          </svg>
          <figcaption>C sits in a rare spot: high enough to be portable and readable, low enough to show how memory works.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Thinking "high level" means "harder" or "more advanced".</strong> It means more abstract,
          further from the hardware.</li>
          <li><strong>Thinking C is a low-level language.</strong> It is high-level; it just does not hide memory
          from you.</li>
          <li><strong>Thinking assembly is the same on every computer.</strong> Each architecture has its own.</li>
          <li><strong>Thinking the computer understands C directly.</strong> C is always translated into machine
          code before it runs.</li>
          <li><strong>Thinking "it compiled" means "it is correct".</strong> The compiler checks the syntax, not
          your intention.</li>
        </ul>`,

      exercicios: ['m01-a05-e01', 'm01-a05-e02', 'm01-a05-e03', 'm01-a05-e04'],

      desafio: {
        exercicio: 'm01-a05-d1',
        texto: '<p>Recognize each level just by looking at a piece of code.</p>',
      },

      resumo: `
        <ul>
          <li>The processor only executes machine code, which is specific to each architecture.</li>
          <li>Assembly is the text form of machine code: low-level and tied to the architecture.</li>
          <li>High-level languages are more readable and portable, and have to be translated.</li>
          <li>Syntax is the form; semantics is the meaning. Correct syntax does not guarantee a correct result.</li>
          <li>C is a high-level language with direct memory access, created by Dennis Ritchie in the 1970s.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a05-e01',
      tipo: 'multipla',
      conceito: 'Machine code',
      dificuldade: 1,
      enunciado: '<p>What is the only form of program the processor executes directly?</p>',
      opcoes: [
        { texto: 'Machine code.', correta: true },
        { texto: 'C.', feedback: 'C has to be translated before it runs.' },
        { texto: 'Assembly.', feedback: 'Assembly is text. It has to be translated by an assembler before it runs.' },
        { texto: 'Python.', feedback: 'Python also needs translating, done by an interpreter.' },
      ],
      dicas: [
        'Think about which of them is already in binary.',
        'Assembly looks like machine code, but it is still text.',
        'All the others need some kind of translator.',
      ],
      explicacao: '<p>The processor only understands the bit patterns of machine code. Assembly, C and Python have to be translated.</p>',
    },
    {
      id: 'm01-a05-e02',
      tipo: 'vf',
      conceito: 'Language levels and the history of C',
      dificuldade: 2,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'Assembly is specific to each processor architecture.', valor: true, explicacao: 'x86-64 assembly does not work on ARM.' },
        { texto: 'A high-level language is closer to human reasoning than to the hardware.', valor: true, explicacao: 'That is what "high level" means.' },
        { texto: 'C was developed alongside the Unix operating system.', valor: true, explicacao: 'At Bell Labs, in the early 1970s.' },
        { texto: 'A program with correct syntax always does what the programmer wanted.', valor: false, explicacao: 'Logic errors get past the compiler.' },
      ],
      dicas: [
        'Reread the example about the cat and the fish.',
        'Reread the last paragraph of "The concept".',
        'Only one statement is false.',
      ],
      explicacao: '<p>Only the last one is false: correct syntax does not guarantee that the program does what was intended.</p>',
    },
    {
      id: 'm01-a05-e03',
      tipo: 'multipla',
      conceito: 'Syntax and semantics',
      dificuldade: 2,
      enunciado: '<p>The line <code>average = (g1 + g2) * 2;</code> was supposed to compute the average of two grades. What kind of error is there?</p>',
      opcoes: [
        { texto: 'A logic error: the code is valid, but it multiplies by 2 instead of dividing.', correta: true },
        { texto: 'A syntax error: the compiler will reject the code.', feedback: 'The writing is correct; the compiler accepts it.' },
        { texto: 'A hardware error.', feedback: 'The hardware will faithfully execute what was written.' },
        { texto: 'There is no error.', feedback: 'The average of 7 and 9 is 8, and this code would give 32.' },
      ],
      dicas: [
        'Would the compiler complain about anything on this line?',
        'Work out the result by hand for the grades 7 and 9.',
        'When the code is valid but the result is wrong, what is that kind of error called?',
      ],
      explicacao: '<p>The syntax is correct, so the program compiles and runs. The problem is in the meaning: an average requires dividing by 2. It is a logic error, the most treacherous kind, because nothing warns you.</p>',
    },
    {
      id: 'm01-a05-e04',
      tipo: 'ordenar',
      conceito: 'Levels of abstraction',
      dificuldade: 1,
      enunciado: '<p>Order from the highest (most abstract) level to the lowest.</p>',
      itens: ['Python', 'C', 'Assembly', 'Machine code'],
      dicas: [
        'The lowest is what the processor executes.',
        'Assembly is the text form of machine code.',
        'Between Python and C, which one shows memory addresses?',
      ],
      explicacao: '<p>Python, C, assembly and machine code. C sits below Python because it exposes memory directly.</p>',
    },
    {
      id: 'm01-a05-d1',
      tipo: 'lacunas',
      conceito: 'Recognizing the levels',
      dificuldade: 3,
      enunciado: '<p>Classify each line as C, assembly or machine code.</p>',
      formato: 'html',
      modelo: `<p><code>printf("Hi\\n");</code> is {{0}}.</p>
        <p><code>mov eax, 1</code> is {{1}}.</p>
        <p><code>10111000 00000001 00000000 00000000 00000000</code> is {{2}}.</p>`,
      lacunas: [
        { aceitas: ['C'], opcoes: ['C', 'assembly', 'machine code'] },
        { aceitas: ['assembly'], opcoes: ['C', 'assembly', 'machine code'] },
        { aceitas: ['machine code'], opcoes: ['C', 'assembly', 'machine code'] },
      ],
      dicas: [
        'One of the lines is nothing but zeros and ones.',
        'Short instruction names followed by registers point to assembly.',
        'Calling a function with text in quotes is the mark of a high-level language.',
      ],
      explicacao: '<p>The first is C, the second is assembly and the third is machine code. Fun fact: those five bytes (B8 01 00 00 00 in hexadecimal) are exactly the translation of <code>mov eax, 1</code> on x86-64.</p>',
    },
  ], 'en');
})(globalThis.AC);
