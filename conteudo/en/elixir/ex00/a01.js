/* Elixir, Module 00, lesson 1 — What programming is */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, saida } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'ex00-a01',
    modulo: 'ex00',
    numero: 1,
    titulo: 'What programming is',
    minutos: 25,
    referencias: [
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, ch. 1, section <cite>Programming Should Be About Transforming Data</cite>',
      '<cite>Elixir in Action</cite>, 2nd ed., Saša Jurić, ch. 1 (<cite>First steps</cite>)',
      '<cite>Elixir: do zero à concorrência</cite> (in Portuguese), Tiago Davi, ch. 1 (sections 1.1 and 1.3)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Explain, in your own words, what a program is and what a person does when programming.</li>
          <li>Describe in broad strokes how a computer runs a program: processor, memory, input and output.</li>
          <li>Understand why programming languages exist and the path Elixir code takes until it runs.</li>
          <li>Recognize the idea behind this whole track: a program is a sequence of data transformations.</li>
        </ul>`,

      preRequisitos: `
        <p>None. This is the first lesson of the track, and it does not assume you have ever programmed.</p>
        <p>If you want to see how the processor executes instructions from the inside, lessons
        <a href="#aula-m01-a01">1</a> and <a href="#aula-m01-a03">3 of C Module 1</a> cover it carefully, with a
        CPU simulator. They are not required to follow along here.</p>`,

      introducao: `
        <p>Picture a juice factory. Oranges go in at one end of a conveyor belt. One machine washes them, another
        cuts them, another squeezes them, another strains the juice, and bottled juice comes out at the other end.
        No machine knows how to make juice on its own: each one does a single simple transformation, and the
        result appears because someone decided the order of the machines.</p>
        <p>A program works the same way. Data comes in, goes through a sequence of simple transformations, and a
        result comes out. Programming means deciding which transformations to apply, in what order, and describing
        them so precisely that a machine can carry them out without asking anyone anything.</p>
        <p>Keep this conveyor belt in mind. It will come back many times, because this is exactly how you think in
        Elixir.</p>`,

      teoria: `
        <p>A <strong>${t('programa', 'program')}</strong> is a set of precise instructions that a computer
        executes. Behind every program there is an ${t('algoritmo', 'algorithm')}: the sequence of steps that
        solves the problem, whatever language it ends up written in. The next lesson is all about
        algorithms.</p>
        <p><strong>${t('programacao', 'Programming')}</strong> is the whole job: understanding the problem,
        planning the solution, writing it in a language, testing and fixing it. Writing code is only one part, and
        usually not the hardest.</p>
        <p>Almost every program follows a three-part model: ${t('entrada', 'input')} (the data that comes in),
        ${t('processamento', 'processing')} (the transformations) and ${t('saida', 'output')} (the result it
        delivers). An ATM takes your card and the amount, checks the balance and hands out the cash. A translator
        takes some text, transforms it and gives back other text.</p>
        <p>The hardware is what carries out the instructions. The ${t('cpu', 'CPU')} (the processor) performs very
        simple operations, such as adding two numbers or comparing two values, billions of times per second.
        ${t('ram', 'RAM')} holds the running program and the data it uses. ${t('armazenamento', 'Storage')}
        (SSD or disk) keeps files permanently.</p>
        <p>A <strong>programming language</strong> is a notation with exact rules for how to write things, its
        ${t('sintaxe', 'syntax')}, and for what they mean, its ${t('semantica', 'semantics')}. It exists because the
        processor only understands sequences of bits, and nobody can write large programs that way. The language
        lets you write <code>2 + 3</code>, and a tool translates it into what the machine executes.</p>`,

      tecnica: `
        <p>The text you write in a language is called ${t('codigo-fonte', 'source code')}. There are three common
        paths between it and execution:</p>
        <ul>
          <li><strong>Compiling to machine code.</strong> A ${t('compilador', 'compiler')} translates everything at
          once into the processor's instructions. This is what happens with C.</li>
          <li><strong>Interpreting.</strong> An ${t('interpretador', 'interpreter')} reads the code and runs it as it
          reads.</li>
          <li><strong>Compiling for a ${t('maquina-virtual', 'virtual machine')}.</strong> The compiler translates the
          code into an intermediate form, ${t('bytecode', 'bytecode')}, which a program called a virtual machine
          executes. This is what happens with Elixir.</li>
        </ul>
        <p>Elixir is compiled to bytecode for the ${t('beam', 'BEAM')}, the virtual machine created for the Erlang
        language. The BEAM runs on top of the operating system and uses the CPU like any other program, but it adds
        features of its own, such as thousands of lightweight processes running at the same time. You will study
        the BEAM in depth in Module 10.</p>
        <p>To experiment, Elixir comes with ${t('iex', 'IEx')}, an interactive shell: you type an expression, press
        Enter and it shows the result. In the lessons, IEx sessions look like this, with <code>iex&gt;</code> in
        front of what was typed and the result right below:</p>
        ${codigo(`
          iex> 2 + 3
          5
          iex> String.upcase("elixir")
          "ELIXIR"
          iex> "  Ana  " |> String.trim() |> String.upcase()
          "ANA"`, { lang: 'iex', titulo: 'An IEx session' })}
        <p>The third line is the juice factory in code. The text <code>"  Ana  "</code> goes onto the belt; the
        <code>|&gt;</code>, called the <em>pipe</em>, carries the result of each stage to the next one;
        <code>String.trim()</code> removes the spaces at both ends; <code>String.upcase()</code> turns everything
        into capital letters. You read it from left to right, in the order things happen.</p>
        <p>Real programs live in files. A <code>.exs</code> file is a script: Elixir compiles it in memory and runs
        it right away.</p>
        ${codigo(`IO.puts("Hello, world!")`, { lang: 'elixir', titulo: 'hello.exs' })}
        ${codigo(`elixir hello.exs`, { lang: 'texto', titulo: 'In the terminal' })}
        ${saida(`Hello, world!`)}
        ${nota('nota', `<p>The code in the Elixir lessons is the same in Portuguese and in English: function names,
        variables and strings follow the international convention, in English, which is how you will find them in
        documentation and real projects. Only the explanations around the code change language.</p>`, 'About the code in this track')}`,

      exemplos: `
        <p><strong>Average of two grades.</strong> Input: 7 and 9. Processing: add them and divide by 2. Output:
        the average.</p>
        ${codigo(`
          iex> (7 + 9) / 2
          8.0
          iex> div(7 + 9, 2)
          8`, { lang: 'iex' })}
        <p>Notice the <code>8.0</code>. In Elixir, the <code>/</code> operator always returns a number with a
        decimal part, even when the division is exact. When you want integer division, you use the
        <code>div</code> function. Details like this are why precision matters so much: the computer does exactly
        what the language defines, not what seems obvious.</p>

        <p><strong>Transforming text.</strong> Text is data too, and there are ready-made functions to transform
        it.</p>
        ${codigo(`
          iex> String.length("programming")
          11
          iex> String.reverse("Elixir")
          "rixilE"`, { lang: 'iex' })}

        <p><strong>Adding up a list.</strong> A list holds several values in order, between square brackets.</p>
        ${codigo(`
          iex> Enum.sum([3, 5, 2])
          10`, { lang: 'iex' })}
        <p>It looks like a single step, but the computer does not "see" the whole list at once: it goes through the
        elements one by one, accumulating the sum. Exactly how that happens, without changing any value along the
        way, is the topic of lesson 8.</p>`,

      interno: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 236" role="img" aria-labelledby="x01d-t x01d-d">
            <title id="x01d-t">From Elixir code to execution</title>
            <desc id="x01d-d">The source code file goes through the Elixir compiler, which produces bytecode. The BEAM, a virtual machine, executes the bytecode; it runs on the operating system, which uses the CPU and memory.</desc>
            <defs><marker id="x01d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa" x="20" y="24" width="130" height="56" rx="6"/>
            <rect class="d-caixa d-destaque" x="185" y="24" width="130" height="56" rx="6"/>
            <rect class="d-caixa" x="350" y="24" width="120" height="56" rx="6"/>
            <rect class="d-caixa d-destaque" x="505" y="24" width="115" height="56" rx="6"/>
            <text class="d-texto" x="85" y="49" text-anchor="middle">source code</text>
            <text class="d-texto-2" x="85" y="68" text-anchor="middle">.ex or .exs</text>
            <text class="d-texto" x="250" y="49" text-anchor="middle">Elixir</text>
            <text class="d-texto-2" x="250" y="68" text-anchor="middle">compiler</text>
            <text class="d-texto" x="410" y="49" text-anchor="middle">bytecode</text>
            <text class="d-texto-2" x="410" y="68" text-anchor="middle">.beam files</text>
            <text class="d-texto" x="562" y="49" text-anchor="middle">BEAM</text>
            <text class="d-texto-2" x="562" y="68" text-anchor="middle">virtual machine</text>
            <path class="d-seta" d="M150 52H183" marker-end="url(#x01d-p)"/>
            <path class="d-seta" d="M315 52H348" marker-end="url(#x01d-p)"/>
            <path class="d-seta" d="M470 52H503" marker-end="url(#x01d-p)"/>
            <rect class="d-caixa" x="20" y="122" width="600" height="40" rx="6"/>
            <text class="d-texto" x="320" y="147" text-anchor="middle">operating system</text>
            <rect class="d-caixa" x="20" y="176" width="292" height="40" rx="6"/>
            <rect class="d-caixa" x="328" y="176" width="292" height="40" rx="6"/>
            <text class="d-texto" x="166" y="201" text-anchor="middle">CPU</text>
            <text class="d-texto" x="474" y="201" text-anchor="middle">RAM</text>
            <path class="d-seta" d="M562 80V120" marker-end="url(#x01d-p)"/>
          </svg>
          <figcaption>To the operating system, the BEAM is just another program. Inside it, Elixir's bytecode is executed.</figcaption>
        </figure>
        <p>When you run <code>elixir hello.exs</code>, roughly this happens:</p>
        <ol>
          <li>The operating system starts the BEAM, a program loaded into memory like any other.</li>
          <li>The Elixir compiler, which runs inside the BEAM itself, reads the file and translates it into
          bytecode.</li>
          <li>The BEAM executes the bytecode. Each of its instructions ultimately becomes CPU instructions.</li>
          <li><code>IO.puts</code> asks the operating system to write the text to the terminal.</li>
          <li>The script ends and the BEAM shuts down.</li>
        </ol>
        <p>In C, the compiler generates the processor's instructions directly, and the executable runs with no
        virtual machine. In Elixir, there is the BEAM layer in between. It costs a little performance in heavy
        number crunching, but in exchange it provides features that would be very hard to build by hand, such as
        isolating failures and running thousands of tasks at the same time.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Messaging.</strong> A chat app receives the text you type, validates it, routes it and
          delivers it. WhatsApp was built on Erlang, which runs on the same BEAM as Elixir, and Discord uses Elixir
          in core parts of its service.</li>
          <li><strong>Web pages.</strong> A site receives a request from the browser, fetches data, builds the page
          and sends it back. Phoenix, Elixir's web framework, is covered in Module 15.</li>
          <li><strong>Data processing.</strong> Reading thousands of records, keeping the ones that matter,
          transforming them and producing a report: input, processing and output at a large scale.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Thinking the computer understands your intention.</strong> It runs what is written. If the
          code says <code>/</code>, the result is <code>8.0</code>, even if you expected <code>8</code>.</li>
          <li><strong>Confusing the language with the program.</strong> Elixir is the language; the program is what
          you write with it.</li>
          <li><strong>Thinking programming is memorizing commands.</strong> Commands can be looked up in the
          documentation. What you practice is thinking through the solution.</li>
          <li><strong>Confusing IEx with a saved program.</strong> What you type into IEx is gone when you close it.
          To keep code, it goes into a file.</li>
        </ul>`,

      boasPraticas: `
        <ul>
          <li>Before writing code, describe the input, the processing and the output in plain words.</li>
          <li>Test with small examples whose result you already know, such as the average of 7 and 9.</li>
          <li>Use IEx to try out one idea at a time before putting it into a file.</li>
          <li>Read results carefully, including their format: <code>8</code> and <code>8.0</code> are different
          values.</li>
        </ul>`,

      guiados: ['ex00-a01-e01', 'ex00-a01-e02', 'ex00-a01-e03'],
      independentes: ['ex00-a01-e04', 'ex00-a01-e05'],

      desafio: {
        exercicio: 'ex00-a01-d1',
        texto: '<p>Read a conveyor belt of transformations and predict what comes out at the other end.</p>',
      },

      revisao: `
        <ul>
          <li>A program is a set of precise instructions; behind it there is an algorithm.</li>
          <li>Almost every program has input, processing and output.</li>
          <li>Elixir is compiled to bytecode, which the BEAM virtual machine executes.</li>
          <li>The pipe <code>|&gt;</code> chains transformations in the order they happen.</li>
          <li>In Elixir, <code>/</code> always returns a number with a decimal part; <code>div</code> does integer division.</li>
        </ul>
        <p>Before opening each answer, try to answer from memory. Actively recalling sticks far better than rereading.</p>
        <details class="recordar"><summary>What are the three parts of almost every program?</summary>
          <div><p>Input, processing and output.</p></div></details>
        <details class="recordar"><summary>What does the BEAM execute?</summary>
          <div><p>Bytecode: the intermediate code produced by the Elixir (or Erlang) compiler.</p></div></details>
        <details class="recordar"><summary>Why does <code>(7 + 9) / 2</code> give <code>8.0</code> in Elixir?</summary>
          <div><p>Because the <code>/</code> operator always returns a float. For integer division you use
          <code>div(16, 2)</code>.</p></div></details>
        <p>The Module 00 assessment has three questions about this lesson.</p>`,
    },
  }, [
    {
      id: 'ex00-a01-e01',
      tipo: 'multipla',
      conceito: 'Programs and programming',
      dificuldade: 1,
      enunciado: '<p>Which description best matches the work of programming?</p>',
      opcoes: [
        { texto: 'Understanding a problem, planning the solution, writing it in a language, testing and fixing it.', correta: true },
        { texto: 'Memorizing the commands of a language.', feedback: 'Commands can be looked up. The heart of the work is thinking through the solution and checking that it works.' },
        { texto: 'Typing code as fast as possible.', feedback: 'Typing speed hardly matters. Understanding the problem and testing matter a lot.' },
        { texto: 'Installing programs on the computer.', feedback: 'Installing is using ready-made software. Programming is creating the instructions.' },
      ],
      dicas: [
        'Think about everything that happens before and after writing the code.',
        'Programming includes finding out whether the program does what it should.',
        'Look for the option that describes a cycle with several stages.',
      ],
      explicacao: '<p>Programming is the whole cycle: understand, plan, write, test and fix. Writing code is one of the stages.</p>',
    },
    {
      id: 'ex00-a01-e02',
      tipo: 'lacunas',
      conceito: 'Input, processing and output',
      dificuldade: 1,
      enunciado: '<p>Fill in with input, processing or output.</p>',
      formato: 'html',
      modelo: '<p>In a translation app, the text you type is the {{0}}. Swapping the words from one language to the other is the {{1}}. The translated text that appears on the screen is the {{2}}.</p>',
      lacunas: [
        { aceitas: ['input'], opcoes: ['input', 'processing', 'output'] },
        { aceitas: ['processing'], opcoes: ['input', 'processing', 'output'] },
        { aceitas: ['output'], opcoes: ['input', 'processing', 'output'] },
      ],
      dicas: [
        'For each part, ask: does it reach the program, happen inside it or leave it?',
        'The transformation happens inside the program.',
        'Each word is used exactly once.',
      ],
      explicacao: '<p>The typed text is the input; translating it is the processing; the translated text is the output.</p>',
    },
    {
      id: 'ex00-a01-e03',
      tipo: 'multipla',
      conceito: 'Division in Elixir',
      dificuldade: 2,
      enunciado: `<p>What does IEx show after this line?</p>${AC.h.codigo('iex> (7 + 9) / 2', { lang: 'iex' })}`,
      opcoes: [
        { texto: '<code>8.0</code>', correta: true },
        { texto: '<code>8</code>', feedback: 'That would be the result of div(7 + 9, 2). The / operator always returns a number with a decimal part.' },
        { texto: '<code>"8"</code>', feedback: 'Quotation marks would mean text. The result of arithmetic is a number.' },
        { texto: 'An error, because 16 divided by 2 is exact.', feedback: 'There is no error: the division is valid and the result is a float.' },
      ],
      dicas: [
        'Reread the average example under Worked examples.',
        'In Elixir, there is a difference between / and div.',
        'The / operator always returns a float, even when the division is exact.',
      ],
      explicacao: '<p><code>/</code> always returns a float in Elixir, so the result is <code>8.0</code>. For integer division, use <code>div(16, 2)</code>, which gives <code>8</code>.</p>',
      verificacao: 'iex> (7 + 9) / 2\n8.0',
    },
    {
      id: 'ex00-a01-e04',
      tipo: 'ordenar',
      conceito: 'From code to execution',
      dificuldade: 2,
      enunciado: '<p>Order the path of an Elixir program, from the written text to execution.</p>',
      itens: [
        'Write the source code in a file',
        'The Elixir compiler translates the code into bytecode',
        'The BEAM loads the bytecode into memory',
        'The BEAM executes the bytecode, using the CPU',
      ],
      dicas: [
        'Everything starts with the text you write.',
        'The virtual machine only executes something that has already been translated.',
        'Loading comes before executing.',
      ],
      explicacao: '<p>Write, compile to bytecode, load and execute. Bytecode is the intermediate step between your code and the CPU.</p>',
    },
    {
      id: 'ex00-a01-e05',
      tipo: 'vf',
      conceito: 'Elixir, the BEAM and IEx',
      dificuldade: 3,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'The BEAM is a virtual machine.', valor: true, explicacao: 'It executes the bytecode produced by the Elixir and Erlang compilers.' },
        { texto: 'Elixir is compiled directly into processor instructions, like C.', valor: false, explicacao: 'It is compiled into BEAM bytecode.' },
        { texto: 'In IEx, you can evaluate one expression at a time and see the result immediately.', valor: true, explicacao: 'That is what it is for.' },
        { texto: 'In Elixir, <code>/</code> between two integers returns an integer when the division is exact.', valor: false, explicacao: 'It always returns a float; integer division is div.' },
      ],
      dicas: [
        'Reread the Technical explanation, about the three paths to execution.',
        'What is the role of bytecode?',
        'Two statements are true.',
      ],
      explicacao: '<p>True, false, true, false.</p>',
    },
    {
      id: 'ex00-a01-d1',
      tipo: 'multipla',
      conceito: 'The pipe and transformations',
      dificuldade: 4,
      enunciado: `<p>What does this line produce?</p>${AC.h.codigo('iex> "  elixir  " |> String.trim() |> String.capitalize()', { lang: 'iex' })}<p><code>String.capitalize</code> makes the first letter uppercase and the others lowercase.</p>`,
      opcoes: [
        { texto: '<code>"Elixir"</code>', correta: true },
        { texto: '<code>"  Elixir  "</code>', feedback: 'The first stage of the belt removes the spaces at both ends.' },
        { texto: '<code>"ELIXIR"</code>', feedback: 'That would be String.upcase. capitalize only changes the first letter.' },
        { texto: '<code>"  elixir  "</code>', feedback: 'Both stages transform the text; the result is not the original.' },
      ],
      dicas: [
        'The pipe carries the result of each stage to the next one.',
        'Take one stage at a time: first trim, then capitalize.',
        'After trim, the text is "elixir", with no spaces.',
      ],
      explicacao: '<p><code>String.trim</code> turns <code>"  elixir  "</code> into <code>"elixir"</code>; <code>String.capitalize</code> turns that into <code>"Elixir"</code>. Reading a pipe from left to right is reading the order in which things happen.</p>',
      verificacao: 'iex> "  elixir  " |> String.trim() |> String.capitalize()\n"Elixir"',
    },
  ], 'en');
})(globalThis.AC);
