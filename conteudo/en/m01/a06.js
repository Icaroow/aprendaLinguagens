/* Module 1, lesson 6 — Source code, compilers and interpreters */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, saida } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'm01-a06',
    modulo: 'm01',
    numero: 6,
    titulo: 'Source code, compilers and interpreters',
    minutos: 25,
    backes: 'Chapter 1, sections on compilation',
    secoes: {
      objetivo: `
        <p>You will understand what source code is, how a compiler and an interpreter turn that code into a
        running program, and what practical consequences this has for anyone programming in C.</p>`,

      conceito: `
        <p><strong>${t('codigo-fonte', 'Source code')}</strong> is the text of a program, written in a programming
        language and saved in a file. In C, these files end in <code>.c</code>. It is an ordinary text file: you
        can open it in any editor.</p>

        <p>A <strong>${t('compilador', 'compiler')}</strong> is a program that reads all of the source code, checks
        that it follows the language's rules and translates it into machine code, producing an
        ${t('executavel', 'executable')}. The most widely used C compilers are GCC, Clang and MSVC (from
        Microsoft). Once compiled, the executable runs without needing either the compiler or the source
        code.</p>

        <p>An <strong>${t('interpretador', 'interpreter')}</strong> is a program that reads code and runs it as it
        reads, without producing a separate executable. To run the program, you need the interpreter.</p>

        ${nota('atencao', `<p>The line is not that sharp. The official Python interpreter first translates the code
        into ${t('bytecode', 'bytecode')} and then interprets that bytecode. Java compiles to bytecode, which a
        virtual machine runs, translating the most heavily used sections into machine code while it runs. And
        "compiled" or "interpreted" is a property of the tool, not of the language: C interpreters exist, even
        though hardly anyone uses them.</p>`)}`,

      funcionamento: `
        <p>With C, the workflow is: write, compile, run.</p>
        ${codigo(`
          gcc hello.c -o hello     # compiles hello.c and produces the executable "hello"
          ./hello                  # runs it (on Windows: hello.exe)`, { lang: 'texto', titulo: 'In the terminal' })}
        <p>This has four important consequences:</p>
        <ol>
          <li><strong>Syntax errors show up before anything runs.</strong> The compiler analyzes the whole file; if
          it finds an error, it does not produce the executable, and not a single line of the program runs.</li>
          <li><strong>Changed the code? Compile again.</strong> The executable is a snapshot of the source code at
          the moment it was compiled.</li>
          <li><strong>The executable belongs to one platform.</strong> An executable built for Linux on x86-64 does
          not run on Windows or on ARM. The source code, however, can be recompiled on each platform.</li>
          <li><strong>Running is usually fast.</strong> The translation has already been done; the CPU receives
          ready-made machine code.</li>
        </ol>
        <p>With an interpreter, a syntax error may only show up when execution reaches that line (the Python
        interpreter actually reads the whole file before it starts, too; others do not).</p>`,

      exemplosSimples: `
        <p>A comparison with translating between human languages:</p>
        <ul>
          <li>The <strong>compiler</strong> is like a book translator: it translates the whole book in one go.
          Afterwards you can read the translation as many times as you like, without the translator around.</li>
          <li>The <strong>interpreter</strong> is like a simultaneous interpreter: it translates while the person
          speaks. It is convenient, but the interpreter has to be there every time.</li>
        </ul>`,

      exemplosPraticos: `
        <div class="tabela-rolavel"><table>
          <caption>Compiled C and interpreted Python, side by side</caption>
          <thead><tr><th scope="col">Question</th><th scope="col">C (with GCC)</th><th scope="col">Python (CPython)</th></tr></thead>
          <tbody>
            <tr><th scope="row">What do you hand to the people who will use it?</th><td>The executable</td><td>The source code (.py)</td></tr>
            <tr><th scope="row">What do they need to install?</th><td>Nothing beyond the operating system</td><td>The Python interpreter</td></tr>
            <tr><th scope="row">When does a syntax error show up?</th><td>At compile time, before running</td><td>When execution starts</td></tr>
            <tr><th scope="row">Typical speed</th><td>High</td><td>Lower, for equivalent code</td></tr>
          </tbody>
        </table></div>
        <p>A typical error the compiler catches before anything runs:</p>
        ${saida(`
          hello.c: In function 'main':
          hello.c:4:30: error: expected ';' before 'return'`, 'GCC message')}
        <p><code>4:30</code> means line 4, column 30. Reading compiler messages is a skill you will practice a
        lot; on this platform, they will also come with plain-language explanations.</p>`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 230" role="img" aria-labelledby="a06d-t a06d-d">
            <title id="a06d-t">Compilation and interpretation</title>
            <desc id="a06d-d">Above, compilation: hello.c goes through the compiler, which produces the executable hello, which is then run. Below, interpretation: hello.py is read by the interpreter, which runs it as it reads.</desc>
            <defs><marker id="a06d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <text class="d-texto d-forte" x="20" y="24">Compilation (C)</text>
            <rect class="d-caixa" x="20" y="36" width="120" height="54" rx="6"/>
            <rect class="d-caixa d-destaque" x="175" y="36" width="120" height="54" rx="6"/>
            <rect class="d-caixa" x="330" y="36" width="120" height="54" rx="6"/>
            <rect class="d-caixa" x="485" y="36" width="135" height="54" rx="6"/>
            <text class="d-texto" x="80" y="60" text-anchor="middle">hello.c</text>
            <text class="d-texto-2" x="80" y="78" text-anchor="middle">source code</text>
            <text class="d-texto" x="235" y="68" text-anchor="middle">compiler</text>
            <text class="d-texto" x="390" y="60" text-anchor="middle">hello</text>
            <text class="d-texto-2" x="390" y="78" text-anchor="middle">executable</text>
            <text class="d-texto" x="552" y="60" text-anchor="middle">run</text>
            <text class="d-texto-2" x="552" y="78" text-anchor="middle">as often as you like</text>
            <path class="d-seta" d="M140 63H173" marker-end="url(#a06d-p)"/>
            <path class="d-seta" d="M295 63H328" marker-end="url(#a06d-p)"/>
            <path class="d-seta" d="M450 63H483" marker-end="url(#a06d-p)"/>
            <text class="d-texto d-forte" x="20" y="142">Interpretation (Python)</text>
            <rect class="d-caixa" x="20" y="154" width="120" height="54" rx="6"/>
            <rect class="d-caixa d-destaque" x="175" y="154" width="275" height="54" rx="6"/>
            <rect class="d-caixa" x="485" y="154" width="135" height="54" rx="6"/>
            <text class="d-texto" x="80" y="178" text-anchor="middle">hello.py</text>
            <text class="d-texto-2" x="80" y="196" text-anchor="middle">source code</text>
            <text class="d-texto" x="312" y="178" text-anchor="middle">interpreter</text>
            <text class="d-texto-2" x="312" y="196" text-anchor="middle">reads and runs it every time</text>
            <text class="d-texto" x="552" y="186" text-anchor="middle">run</text>
            <path class="d-seta" d="M140 181H173" marker-end="url(#a06d-p)"/>
            <path class="d-seta" d="M450 181H483" marker-end="url(#a06d-p)"/>
          </svg>
          <figcaption>With compilation, translation happens once and produces a new file. With interpretation, it happens every time the program runs.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Editing the .c file and running the old executable.</strong> Without recompiling, nothing
          changes. This is by far the most common beginner mistake.</li>
          <li><strong>Thinking that compiling without errors means a correct program.</strong> The compiler only
          checks the language's rules.</li>
          <li><strong>Expecting an executable to run on any system.</strong> It is built for one operating system
          and one architecture.</li>
          <li><strong>Ignoring the compiler's first message.</strong> A single error can trigger a cascade of
          messages. Always fix the first one and compile again.</li>
        </ul>`,

      exercicios: ['m01-a06-e01', 'm01-a06-e02', 'm01-a06-e03', 'm01-a06-e04'],

      desafio: {
        exercicio: 'm01-a06-d1',
        texto: '<p>Predict how the compiler behaves in a situation that confuses a lot of people.</p>',
      },

      resumo: `
        <ul>
          <li>Source code is the text of the program; in C, .c files.</li>
          <li>A compiler translates the whole program and produces an executable; an interpreter runs code as it reads.</li>
          <li>In C, a syntax error stops the executable from being produced: nothing runs.</li>
          <li>Changed the code? Compile again.</li>
          <li>The executable depends on the system and the architecture; the source code can be recompiled for others.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a06-e01',
      tipo: 'multipla',
      conceito: 'Recompiling',
      dificuldade: 1,
      enunciado: '<p>You fixed a bug in <code>hello.c</code>, saved it and ran <code>./hello</code> again, but the old behavior is still there. What is the most likely cause?</p>',
      opcoes: [
        { texto: 'You did not compile again: the executable is still the old version.', correta: true },
        { texto: 'The operating system blocked the change.', feedback: 'The OS does not interfere with the contents of your program.' },
        { texto: 'You need to restart the computer.', feedback: 'Restarting does not recompile anything.' },
        { texto: 'The processor kept the old version.', feedback: 'The processor runs whatever is in the executable, and the executable is old.' },
      ],
      dicas: [
        'Where is the code that runs when you type ./hello?',
        'At what point is the executable produced?',
        'What has to happen between saving the .c file and running the program?',
      ],
      explicacao: '<p>The executable is produced when you compile. Changes to the .c file only reach it when you compile again.</p>',
    },
    {
      id: 'm01-a06-e02',
      tipo: 'vf',
      conceito: 'Compilers and interpreters',
      dificuldade: 2,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'The compiler analyzes the whole file before producing the executable.', valor: true, explicacao: 'That is why a syntax error prevents anything from running.' },
        { texto: 'If a program compiles without errors, it is logically correct.', valor: false, explicacao: 'Logic errors get past the compiler.' },
        { texto: 'An executable built for Linux on x86-64 runs unchanged on Windows.', valor: false, explicacao: 'Each system has its own executable format and its own services.' },
        { texto: 'To run a Python program, you normally need the Python interpreter installed.', valor: true, explicacao: 'The interpreter takes part in every run.' },
      ],
      dicas: [
        'Think about what the compiler can and cannot check.',
        'What does an executable depend on?',
        'Two statements are false.',
      ],
      explicacao: '<p>True, false, false, true.</p>',
    },
    {
      id: 'm01-a06-e03',
      tipo: 'ordenar',
      conceito: 'C workflow',
      dificuldade: 1,
      enunciado: '<p>Order the steps for running a C program for the first time.</p>',
      itens: [
        'Write the source code in an editor',
        'Save the file as hello.c',
        'Compile with gcc hello.c -o hello',
        'Run the program with ./hello',
        'Read the output in the terminal',
      ],
      dicas: [
        'The compiler needs a file to read.',
        'You can only run what has already been produced.',
        'The output is the last thing to appear.',
      ],
      explicacao: '<p>Write, save, compile, run and read the output. If the compiler reports errors, you go back to the first step.</p>',
    },
    {
      id: 'm01-a06-e04',
      tipo: 'lacunas',
      conceito: 'Compiler and interpreter',
      dificuldade: 1,
      enunciado: '<p>Complete the sentences.</p>',
      formato: 'html',
      modelo: '<p>The {{0}} translates the whole program before it runs and produces an {{1}}. The {{2}} reads and runs the code during execution.</p>',
      lacunas: [
        { aceitas: ['compiler'], opcoes: ['compiler', 'executable', 'interpreter', 'source code', 'operating system'] },
        { aceitas: ['executable'], opcoes: ['compiler', 'executable', 'interpreter', 'source code', 'operating system'] },
        { aceitas: ['interpreter'], opcoes: ['compiler', 'executable', 'interpreter', 'source code', 'operating system'] },
      ],
      dicas: [
        'Which of the two produces a new file?',
        'The file produced contains ready-made machine code.',
        'The other translator works alongside the execution.',
      ],
      explicacao: '<p>Compiler, executable and interpreter.</p>',
    },
    {
      id: 'm01-a06-d1',
      tipo: 'multipla',
      conceito: 'Compilation errors',
      dificuldade: 3,
      enunciado: '<p>A C program has a <code>printf</code> that shows a message on line 3 and a syntax error on line 50. What happens when you try to compile and then run it?</p>',
      opcoes: [
        { texto: 'The compiler rejects the program and does not produce the executable; nothing runs, not even line 3.', correta: true },
        { texto: 'The message from line 3 appears, and the error shows up when execution reaches line 50.', feedback: 'That could happen with some interpreters. In C, the compiler analyzes the whole file first.' },
        { texto: 'The program runs normally, ignoring line 50.', feedback: 'The compiler does not ignore syntax errors.' },
        { texto: 'The compiler fixes the error by itself.', feedback: 'It points out the error, but you are the one who fixes it.' },
      ],
      dicas: [
        'In C, when does the syntax check happen?',
        'Without an executable, is there anything to run?',
        'If you run ./hello afterwards, you might even run an old version, if one exists. But the new program was not produced.',
      ],
      explicacao: '<p>The compiler analyzes the whole file. With a syntax error, it does not produce the executable, so not a single line of the new program runs. Careful: if an executable from an earlier compilation exists, running it shows the old version.</p>',
    },
  ], 'en');
})(globalThis.AC);
