/* Module 1, lesson 1 — Computing, programming and programs */
(function (AC) {
  'use strict';
  const { termo: t, nota } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'm01-a01',
    modulo: 'm01',
    numero: 1,
    titulo: 'Computing, programming and programs',
    minutos: 20,
    backes: null,
    secoes: {
      objetivo: `
        <p>By the end of this lesson you will be able to explain, in your own words, what computing is, what a
        program is and what a programmer does. You will also see why a computer needs such detailed
        instructions, and why that is the root of almost all the difficulty (and the fun) of programming.</p>`,

      conceito: `
        <p><strong>${t('computacao', 'Computing')}</strong> is processing information by following precise rules.
        A calculator computes when it turns "7 + 9" into "16". A GPS computes when it turns your position and
        your destination into a route. In every case there are three parts: data that comes in
        (${t('entrada', 'input')}), transformations applied to it (${t('processamento', 'processing')})
        and a result (${t('saida', 'output')}).</p>

        <p>An <strong>${t('algoritmo', 'algorithm')}</strong> is a finite sequence of precise steps that solves a
        problem. "Add the two grades and divide by 2" is an algorithm for the average of two grades.
        Algorithms existed long before computers: recipes, assembly manuals and the method for doing long
        division on paper are all algorithms.</p>

        <p>A <strong>${t('programa', 'program')}</strong> is an algorithm written in a language the computer can
        run. The algorithm is the idea; the program is that idea written down, with every detail, in a language
        such as C.</p>

        <p><strong>${t('programacao', 'Programming')}</strong> is the whole job: understanding the problem,
        planning the solution, writing it as a program, testing and fixing it. Writing code is only one part,
        and not always the hardest one.</p>`,

      funcionamento: `
        <p>A computer does not understand intentions. It carries out very simple instructions (add two numbers,
        compare two values, copy a piece of data from one place to another) and does so billions of times per
        second. All of a program's "intelligence" lies in how the programmer combined those simple
        instructions.</p>

        <p>That is why precision matters so much. If you ask a person to "make some coffee", they fill in the
        gaps on their own: they know where the coffee is, how much water to use, not to fill the cup until it
        overflows. A computer does not fill in gaps. Every detail you leave out simply does not happen, or
        happens in a way you did not expect.</p>

        <p>Programming, then, means translating a vague goal ("work out the class average") into unambiguous
        steps: where the grades come from, how many there are, what to do if one is missing, how many decimal
        places to show. Programming languages help with that translation, but you are the one who decides the
        steps.</p>

        ${nota('dica', `<p>When one of your programs does something strange, the useful question is almost never
        "why did the computer do that?" but "what exactly did I tell it to do?". The computer did what was
        written.</p>`)}`,

      exemplosSimples: `
        <p><strong>Average of two grades.</strong> Input: the grades 7 and 9. Processing: add them (16) and divide
        by 2. Output: the average, 8.</p>

        <p><strong>A recipe as an algorithm.</strong> "Beat 3 eggs, mix in 2 cups of flour, bake for 40 minutes at
        180 °C" is almost an algorithm: the steps are finite and in order. But "bake until golden" is not precise
        enough for a machine, because "golden" depends on who is looking. For a computer it would have to become
        something measurable, such as a time or a temperature.</p>`,

      exemplosPraticos: `
        <p>Almost every system you use follows the input, processing and output model:</p>
        <div class="tabela-rolavel"><table>
          <caption>Input, processing and output in everyday systems</caption>
          <thead><tr><th scope="col">System</th><th scope="col">Input</th><th scope="col">Processing</th><th scope="col">Output</th></tr></thead>
          <tbody>
            <tr><th scope="row">ATM</th><td>Card, PIN, withdrawal amount</td><td>Check the PIN, verify the balance, deduct the amount</td><td>Cash, receipt, new balance</td></tr>
            <tr><th scope="row">Maps app</th><td>Current position and destination</td><td>Find the shortest route between the two points</td><td>Route drawn on the map and voice directions</td></tr>
            <tr><th scope="row">Air conditioner thermostat</th><td>Measured temperature and desired temperature</td><td>Compare the two</td><td>Turn the compressor on or off</td></tr>
          </tbody>
        </table></div>
        <p>Notice that the processing is always a list of decisions and calculations that someone had to write
        beforehand. The ATM does not "know" it must not hand out more money than the balance: someone wrote
        that rule.</p>`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 190" role="img" aria-labelledby="a01d-t a01d-d">
            <title id="a01d-t">Input, processing and output</title>
            <desc id="a01d-d">Three boxes joined by arrows. Input: the grades 7 and 9. Processing: add them and divide by 2. Output: the average 8.</desc>
            <defs><marker id="a01d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa" x="20" y="30" width="170" height="64" rx="6"/>
            <rect class="d-caixa d-destaque" x="235" y="30" width="170" height="64" rx="6"/>
            <rect class="d-caixa" x="450" y="30" width="170" height="64" rx="6"/>
            <text class="d-texto d-forte" x="105" y="67" text-anchor="middle">Input</text>
            <text class="d-texto d-forte" x="320" y="67" text-anchor="middle">Processing</text>
            <text class="d-texto d-forte" x="535" y="67" text-anchor="middle">Output</text>
            <path class="d-seta" d="M190 62H233" marker-end="url(#a01d-p)"/>
            <path class="d-seta" d="M405 62H448" marker-end="url(#a01d-p)"/>
            <text class="d-texto-2" x="105" y="126" text-anchor="middle">grades 7 and 9</text>
            <text class="d-texto-2" x="320" y="126" text-anchor="middle">(7 + 9) ÷ 2</text>
            <text class="d-texto-2" x="535" y="126" text-anchor="middle">average 8</text>
            <text class="d-texto-2" x="105" y="150" text-anchor="middle">what the program receives</text>
            <text class="d-texto-2" x="320" y="150" text-anchor="middle">the algorithm's steps</text>
            <text class="d-texto-2" x="535" y="150" text-anchor="middle">what it delivers</text>
          </svg>
          <figcaption>The same pattern applies to a three-line program and to an entire banking system.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Thinking the computer understands what you meant.</strong> It runs what is written, no more
          and no less.</li>
          <li><strong>Confusing an algorithm with a program.</strong> The algorithm is the sequence of steps; the
          program is that sequence written in a specific language. The same algorithm can become a program in C,
          in Python or in any other language.</li>
          <li><strong>Thinking programming is memorizing commands.</strong> Commands can be looked up. The hard
          part, and the part you practice, is thinking through the solution.</li>
          <li><strong>Thinking you need advanced math to get started.</strong> At the beginning, logic and
          attention to detail matter more. The math you need will be taught in Module 3.</li>
        </ul>`,

      exercicios: ['m01-a01-e01', 'm01-a01-e02', 'm01-a01-e03', 'm01-a01-e04'],

      desafio: {
        exercicio: 'm01-a01-d1',
        texto: `<p>Turning a vague instruction into a precise one is a programmer's number one skill. Practice
        with a kitchen example.</p>`,
      },

      resumo: `
        <ul>
          <li>Computing is processing information by following rules: input, processing and output.</li>
          <li>An algorithm is a finite sequence of precise steps that solves a problem.</li>
          <li>A program is an algorithm written in a language the computer can run.</li>
          <li>The computer does not fill in gaps: everything that matters has to be written down.</li>
          <li>Programming includes understanding, planning, writing, testing and fixing.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a01-e01',
      tipo: 'multipla',
      conceito: 'Program',
      dificuldade: 1,
      enunciado: '<p>Which option best describes what a program is?</p>',
      opcoes: [
        { texto: 'An algorithm written in a language the computer can run.', correta: true },
        { texto: 'Any file saved on the computer.', feedback: 'A photo or a text document is also a file, but those are data, not instructions. A program is made of instructions.' },
        { texto: 'The computer itself.', feedback: 'The computer is the hardware that runs programs. The program is the set of instructions.' },
        { texto: 'An idea for solving a problem, even if it is never written down.', feedback: 'That is closer to an algorithm or a plan. To be a program, the idea has to be written in a language the computer can run.' },
      ],
      dicas: [
        'Think about the difference between the idea of a solution and the solution written for a machine.',
        'A program contains instructions. Rule out the options that are not about instructions.',
        'Look for the option that combines two things: an algorithm and a language that can be run.',
      ],
      explicacao: '<p>A program is an algorithm written in a programming language, ready to run (sometimes after being translated). Data files, the hardware and unwritten ideas are not programs.</p>',
    },
    {
      id: 'm01-a01-e02',
      tipo: 'vf',
      conceito: 'Computing and algorithms',
      dificuldade: 1,
      enunciado: '<p>Mark each statement true or false.</p>',
      afirmacoes: [
        { texto: 'The computer can guess what the programmer meant when an instruction is ambiguous.', valor: false, explicacao: 'The computer carries out literally what was written.' },
        { texto: 'The same algorithm can be written in different programming languages.', valor: true, explicacao: 'The algorithm is the idea; each language is one way of writing it down.' },
        { texto: 'On a calculator, the numbers you type are the input and the result on the screen is the output.', valor: true, explicacao: 'That is the input, processing and output model.' },
        { texto: 'Programming is mainly memorizing the commands of a language.', valor: false, explicacao: 'The main thing is thinking through the solution; commands can be looked up.' },
      ],
      dicas: [
        'Reread the "How it works" section: what does the computer do with vague instructions?',
        'Remember the difference between an algorithm (an idea) and a program (the idea written in a language).',
        'Two statements are true and two are false.',
      ],
      explicacao: '<p>False, true, true, false. The computer does not guess intentions; algorithms do not depend on the language; the calculator follows input, processing and output; and programming is above all thinking through the solution.</p>',
    },
    {
      id: 'm01-a01-e03',
      tipo: 'ordenar',
      conceito: 'Stages of programming',
      dificuldade: 2,
      enunciado: '<p>Put the stages of programming work in order, from first to last.</p>',
      itens: [
        'Understand the problem',
        'Plan the solution (the algorithm)',
        'Write the program in a language',
        'Test with many different inputs',
        'Fix the errors the tests revealed',
      ],
      dicas: [
        'You cannot solve a problem you do not understand yet.',
        'Writing code comes after knowing which steps the program should follow.',
        'Fixing depends on knowing what is wrong, and testing is what shows you that.',
      ],
      explicacao: '<p>Understand, plan, write, test and fix. In practice, testing and fixing repeat several times, but that is the logical order: skipping the planning usually costs a lot of time later.</p>',
    },
    {
      id: 'm01-a01-e04',
      tipo: 'lacunas',
      conceito: 'Input, processing and output',
      dificuldade: 1,
      enunciado: '<p>Fill in with input, processing or output.</p>',
      formato: 'html',
      modelo: '<p>At an ATM, the amount you type is the {{0}}. Checking whether there is enough balance is part of the {{1}}. The cash handed out is the {{2}}.</p>',
      lacunas: [
        { aceitas: ['input'], opcoes: ['input', 'processing', 'output'] },
        { aceitas: ['processing'], opcoes: ['input', 'processing', 'output'] },
        { aceitas: ['output'], opcoes: ['input', 'processing', 'output'] },
      ],
      dicas: [
        'For each part, ask: does this come into the system, happen inside it or leave it?',
        'Checking the balance is a decision the system makes internally.',
        'Each word is used exactly once.',
      ],
      explicacao: '<p>The amount typed is input; checking the balance is processing; the cash handed out is output.</p>',
    },
    {
      id: 'm01-a01-d1',
      tipo: 'multipla',
      conceito: 'Precise instructions',
      dificuldade: 3,
      enunciado: '<p>The instruction "mix the batter until smooth" works for a person, but not for a programmable mixer. Which rewrite fixes the problem for the machine?</p>',
      opcoes: [
        { texto: 'Mix the batter well.', feedback: '"Well" still depends on judgment. The machine has no way of knowing when to stop.' },
        { texto: 'Mix the batter for 3 minutes at speed 2.', correta: true },
        { texto: 'Mix the batter until it looks ready.', feedback: '"Looks ready" is a visual judgment the mixer cannot make.' },
        { texto: 'Mix the batter carefully and attentively.', feedback: 'Care and attention are not measurements. It still does not say for how long or how hard.' },
      ],
      dicas: [
        'The problem with the original instruction is that it depends on someone judging the result.',
        'The machine needs a condition it can measure or count.',
        'Look for the option that says exactly when to stop and how to mix.',
      ],
      explicacao: '<p>"For 3 minutes at speed 2" replaces a judgment with measurements the machine can carry out: time and intensity. It is the same move you will make all the time when programming: replacing "until it is good" with conditions that can be checked.</p>',
    },
  ], 'en');
})(globalThis.AC);
