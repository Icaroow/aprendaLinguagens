/* Module 1, lesson 7 — From source code to a running program */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, saida } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'm01-a07',
    modulo: 'm01',
    numero: 7,
    titulo: 'From source code to a running program',
    minutos: 30,
    backes: 'Chapter 1, section on the stages of compilation',
    secoes: {
      objetivo: `
        <p>You will follow a C program's complete journey: from the four stages the compiler runs to the moment
        the operating system places the program in memory and the CPU starts executing it. You will also learn
        at which stage each kind of error shows up.</p>`,

      conceito: `
        <p>When you type <code>gcc hello.c -o hello</code>, it looks like a single step. In fact there are
        four:</p>
        <ol>
          <li><strong>Preprocessing.</strong> The ${t('preprocessador', 'preprocessor')} handles the lines that
          start with <code>#</code>. <code>#include &lt;stdio.h&gt;</code>, for example, is replaced by the contents
          of the file <code>stdio.h</code>. Result: a <code>.i</code> file, still in C.</li>
          <li><strong>Compilation.</strong> The compiler proper translates that C into assembly. Result: a
          <code>.s</code> file.</li>
          <li><strong>Assembly.</strong> The ${t('montador', 'assembler')} translates the assembly into machine code.
          Result: an ${t('objeto', 'object file')} <code>.o</code>.</li>
          <li><strong>Linking.</strong> The ${t('ligador', 'linker')} combines your object file with the code for
          the functions you used but did not write, such as <code>printf</code>, which comes from the
          ${t('biblioteca-padrao', 'standard library')}. Result: the executable.</li>
        </ol>
        <p>Then comes execution: the operating system reads the executable from storage, creates a process,
        reserves memory for it, copies the instructions into RAM and tells the CPU to start. A small piece of
        startup code, which the linker included in the executable, prepares the environment and calls the
        <code>main</code> function. When <code>main</code> ends, the value it returns becomes the program's
        ${t('codigo-saida', 'exit code')}, handed to the operating system.</p>`,

      funcionamento: `
        <p>You can ask GCC to keep the intermediate files:</p>
        ${codigo(`
          gcc -save-temps hello.c -o hello
          ls
          # hello  hello.c  hello.i  hello.o  hello.s`, { lang: 'texto', titulo: 'In the terminal (Linux or macOS)' })}
        <p>If you opened each one, you would see: in <code>hello.i</code>, hundreds of lines from
        <code>stdio.h</code> before your code; in <code>hello.s</code>, assembly; and <code>hello.o</code> is
        already binary, unreadable in a text editor. Module 12 explores these files in detail, and the platform
        will have a compilation viewer for it.</p>

        <p>The exit code is available in the terminal right after the program runs:</p>
        ${codigo(`
          ./hello
          echo $?
          # 0`, { lang: 'texto', titulo: 'Seeing the exit code (Linux or macOS)' })}
        <p>By convention, 0 means success, and any other number signals some kind of failure. Scripts and other
        programs use this number to find out whether everything went well.</p>`,

      exemplosSimples: `
        <p>What happens, in order, when you type <code>./hello</code> and press Enter:</p>
        <ol>
          <li>The terminal asks the operating system to run the file <code>hello</code>.</li>
          <li>The operating system creates a process and reserves memory for it.</li>
          <li>The executable's instructions are copied from storage into RAM.</li>
          <li>The CPU starts the fetch-decode-execute cycle at the program's entry point.</li>
          <li>The startup code calls <code>main</code>.</li>
          <li><code>printf</code> asks the operating system to write the text to the terminal.</li>
          <li><code>main</code> returns 0; the process ends and the OS reclaims the memory.</li>
        </ol>`,

      exemplosPraticos: `
        <p>Each stage has its typical errors. Knowing at which stage an error happened already tells you a lot
        about its cause.</p>
        <div class="tabela-rolavel"><table>
          <caption>Typical errors by stage</caption>
          <thead><tr><th scope="col">Stage</th><th scope="col">Sample message</th><th scope="col">Likely cause</th></tr></thead>
          <tbody>
            <tr><th scope="row">Preprocessing</th><td><code>fatal error: stdoi.h: No such file or directory</code></td><td>Header name mistyped</td></tr>
            <tr><th scope="row">Compilation</th><td><code>error: expected ';' before 'return'</code></td><td>Syntax error, such as a forgotten semicolon</td></tr>
            <tr><th scope="row">Linking</th><td><code>undefined reference to 'sum'</code></td><td>A function was declared and used, but never defined</td></tr>
            <tr><th scope="row">Execution</th><td><code>Floating point exception</code></td><td>Integer division by zero, among other invalid operations</td></tr>
          </tbody>
        </table></div>
        <p>Notice the last case: the program compiled and linked without any problem. The error only exists when
        a particular value shows up while the program runs. These are the errors that only testing finds.</p>
        ${saida(`
          Floating point exception (core dumped)`, 'What the Linux terminal shows for an integer division by zero')}
        ${nota('dica', `<p>Despite the name, "Floating point exception" also shows up for divisions of whole
        numbers. It is the historical name of the signal Linux sends to the process.</p>`)}`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 236" role="img" aria-labelledby="a07d-t a07d-d">
            <title id="a07d-t">From source code to a running process</title>
            <desc id="a07d-d">hello.c goes through the preprocessor and becomes hello.i; the compiler produces hello.s; the assembler produces hello.o; the linker adds the standard library and produces the executable hello; the operating system loads it into RAM and it becomes a process.</desc>
            <defs><marker id="a07d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa" x="20" y="24" width="84" height="48" rx="6"/>
            <rect class="d-caixa d-destaque" x="130" y="24" width="140" height="48" rx="6"/>
            <rect class="d-caixa" x="296" y="24" width="84" height="48" rx="6"/>
            <rect class="d-caixa d-destaque" x="406" y="24" width="112" height="48" rx="6"/>
            <rect class="d-caixa" x="544" y="24" width="76" height="48" rx="6"/>
            <text class="d-texto" x="62" y="53" text-anchor="middle">hello.c</text>
            <text class="d-texto" x="200" y="53" text-anchor="middle">preprocessor</text>
            <text class="d-texto" x="338" y="53" text-anchor="middle">hello.i</text>
            <text class="d-texto" x="462" y="53" text-anchor="middle">compiler</text>
            <text class="d-texto" x="582" y="53" text-anchor="middle">hello.s</text>
            <path class="d-seta" d="M104 48H128" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M270 48H294" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M380 48H404" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M518 48H542" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M582 72V104H70V134" marker-end="url(#a07d-p)"/>
            <rect class="d-caixa d-destaque" x="20" y="136" width="100" height="56" rx="6"/>
            <rect class="d-caixa" x="146" y="136" width="76" height="56" rx="6"/>
            <rect class="d-caixa d-destaque" x="248" y="136" width="118" height="56" rx="6"/>
            <rect class="d-caixa" x="392" y="136" width="96" height="56" rx="6"/>
            <rect class="d-caixa" x="514" y="136" width="106" height="56" rx="6"/>
            <text class="d-texto" x="70" y="169" text-anchor="middle">assembler</text>
            <text class="d-texto" x="184" y="169" text-anchor="middle">hello.o</text>
            <text class="d-texto" x="307" y="160" text-anchor="middle">linker</text>
            <text class="d-texto-2" x="307" y="179" text-anchor="middle">+ library</text>
            <text class="d-texto" x="440" y="160" text-anchor="middle">hello</text>
            <text class="d-texto-2" x="440" y="179" text-anchor="middle">executable</text>
            <text class="d-texto" x="567" y="160" text-anchor="middle">process</text>
            <text class="d-texto-2" x="567" y="179" text-anchor="middle">in RAM</text>
            <path class="d-seta" d="M120 164H144" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M222 164H246" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M366 164H390" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M488 164H512" marker-end="url(#a07d-p)"/>
            <text class="d-texto-2" x="20" y="222">Highlighted boxes are tools; the others are files or the running program.</text>
          </svg>
          <figcaption>The gcc command runs the four tools in sequence. The operating system takes care of the last step.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Thinking compiling is a single step.</strong> There are four stages; GCC just hides them.</li>
          <li><strong>Treating <code>undefined reference</code> as a syntax error.</strong> It is a linking error:
          the syntax is fine, but the code for some function is missing.</li>
          <li><strong>Thinking <code>#include</code> is executed by the CPU.</strong> It is resolved by the
          preprocessor, before compilation even starts.</li>
          <li><strong>Thinking <code>return 0;</code> prints the number 0 on the screen.</strong> It silently hands
          the 0 to the operating system.</li>
          <li><strong>Thinking you wrote <code>printf</code>.</strong> It comes ready-made in the standard library
          and joins the executable at the linking stage.</li>
        </ul>`,

      exercicios: ['m01-a07-e01', 'm01-a07-e02', 'm01-a07-e03', 'm01-a07-e04'],

      desafio: {
        exercicio: 'm01-a07-d1',
        texto: '<p>Work out at which stage a problem happened, as you will do many times from now on.</p>',
      },

      resumo: `
        <ul>
          <li>Compiling C involves preprocessing (.i), compilation (.s), assembly (.o) and linking (executable).</li>
          <li>The linker combines your code with ready-made functions such as printf.</li>
          <li>To run a program, the OS creates a process, copies the program into RAM and the CPU starts; the startup code calls main.</li>
          <li>The value main returns is the exit code; 0 means success.</li>
          <li>Each stage has typical errors; identifying the stage helps you find the cause.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a07-e01',
      tipo: 'ordenar',
      conceito: 'Stages of compiling and running',
      dificuldade: 2,
      enunciado: '<p>Order what happens from source code to a running program.</p>',
      itens: [
        'Preprocessing',
        'Compilation',
        'Assembly',
        'Linking',
        'The operating system loads the program into RAM',
        'The CPU executes the instructions',
      ],
      dicas: [
        'The lines starting with # are resolved first.',
        'Assembly code is produced before machine code.',
        'Putting the pieces together is the last thing before an executable exists.',
      ],
      explicacao: '<p>Preprocessing, compilation, assembly, linking, loading and execution.</p>',
    },
    {
      id: 'm01-a07-e02',
      tipo: 'multipla',
      conceito: 'Linking errors',
      dificuldade: 2,
      enunciado: '<p>At which stage does the message <code>undefined reference to \'sum\'</code> appear?</p>',
      opcoes: [
        { texto: 'Linking.', correta: true },
        { texto: 'Preprocessing.', feedback: 'The preprocessor only handles the lines starting with #.' },
        { texto: 'Compilation.', feedback: 'Compilation accepted the call, because the function was declared. Its code was missing, and the linker is the one that notices.' },
        { texto: 'Execution.', feedback: 'With this error there is not even an executable to run.' },
      ],
      dicas: [
        '"Undefined reference" means something was mentioned but not found.',
        'Which stage looks for the code of each function to put everything together?',
        'It is the stage that produces the executable.',
      ],
      explicacao: '<p>The linker looks for the code of every function used. If a function was declared but never defined, it finds nothing to combine and reports <code>undefined reference</code>.</p>',
    },
    {
      id: 'm01-a07-e03',
      tipo: 'lacunas',
      conceito: 'Intermediate files',
      dificuldade: 2,
      enunciado: '<p>Fill in the file produced at each stage.</p>',
      formato: 'html',
      modelo: '<p>The preprocessor produces {{0}}. The compiler produces {{1}}. The assembler produces {{2}}.</p>',
      lacunas: [
        { aceitas: ['hello.i'], opcoes: ['hello.c', 'hello.i', 'hello.s', 'hello.o'] },
        { aceitas: ['hello.s'], opcoes: ['hello.c', 'hello.i', 'hello.s', 'hello.o'] },
        { aceitas: ['hello.o'], opcoes: ['hello.c', 'hello.i', 'hello.s', 'hello.o'] },
      ],
      dicas: [
        'The .c file is the input, not the output of any stage.',
        'The compiler produces assembly.',
        'The object file has the .o extension.',
      ],
      explicacao: '<p>hello.i (preprocessed C), hello.s (assembly) and hello.o (object file, machine code).</p>',
    },
    {
      id: 'm01-a07-e04',
      tipo: 'vf',
      conceito: 'Execution and exit code',
      dificuldade: 2,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'Exit code 0 usually tells the operating system that the program finished successfully.', valor: true, explicacao: 'That is the convention.' },
        { texto: 'You write the printf function yourself in every program that uses it.', valor: false, explicacao: 'It comes from the standard library.' },
        { texto: 'To run a program, the operating system copies its instructions from storage into RAM.', valor: true, explicacao: 'The CPU executes from RAM.' },
        { texto: '#include is processed by the CPU while the program runs.', valor: false, explicacao: 'It is resolved by the preprocessor, before compilation.' },
      ],
      dicas: [
        'Reread the part about the exit code.',
        'Where does printf\'s code come from?',
        'Two statements are false.',
      ],
      explicacao: '<p>True, false, true, false.</p>',
    },
    {
      id: 'm01-a07-d1',
      tipo: 'multipla',
      conceito: 'Diagnosing errors',
      dificuldade: 4,
      enunciado: '<p>A program compiles and links without a single message. When it runs, it shows <code>Floating point exception</code> and ends. Where is the problem, and what kind is it?</p>',
      opcoes: [
        { texto: 'In execution: it is a runtime error, such as an integer division by zero.', correta: true },
        { texto: 'In linking: the math library was missing.', feedback: 'If it were in linking, there would not even be an executable.' },
        { texto: 'In preprocessing: a header is wrong.', feedback: 'Preprocessing errors stop compilation.' },
        { texto: 'In compilation: there is a syntax error.', feedback: 'With a syntax error the compiler would not have produced the program.' },
      ],
      dicas: [
        'If the executable was produced, which stages definitely worked?',
        'The error only appeared after the program started running.',
        'Despite its name, this message appears for integer divisions by zero.',
      ],
      explicacao: '<p>Compilation and linking worked, because the executable exists. The error happens while the program runs, when a problematic value shows up: an integer division by zero, for example. These are the errors only testing reveals.</p>',
    },
  ], 'en');
})(globalThis.AC);
