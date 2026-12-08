/* Elixir, Module 00, lesson 5 — Control structures */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, passos } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'ex00-a05',
    modulo: 'ex00',
    numero: 5,
    titulo: 'Control structures',
    minutos: 35,
    referencias: [
      'Corrado Böhm and Giuseppe Jacopini, <cite>Flow diagrams, Turing machines and languages with only two formation rules</cite>, Communications of the ACM, vol. 9, no. 5, 1966',
      'Edsger W. Dijkstra, <cite>Go To Statement Considered Harmful</cite>, Communications of the ACM, vol. 11, no. 3, 1968',
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, ch. 10 (<cite>Processing Collections—Enum and Stream</cite>) and ch. 12 (<cite>Control Flow</cite>)',
      '<cite>Elixir in Action</cite>, 2nd ed., Saša Jurić, ch. 3 (<cite>Control flow</cite>)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Recognize the three control structures: sequence, decision and repetition.</li>
          <li>Write decisions in pseudocode and in Elixir, with <code>if</code> and <code>cond</code>.</li>
          <li>Understand why Elixir has no loops that change variables, and how it repeats without them.</li>
          <li>Use <code>Enum.map</code>, <code>Enum.filter</code> and <code>Enum.reduce</code> to transform
          collections.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a02">Lesson 2</a> (algorithms and flowcharts), <a href="#aula-ex00-a03">lesson 3</a>
        (logical conditions) and <a href="#aula-ex00-a04">lesson 4</a> (values do not change).</p>`,

      introducao: `
        <p>Washing the dishes after dinner has the three things every program has. There is a
        <strong>sequence</strong>: wet, soap, rinse, put on the rack. There are <strong>decisions</strong>: if the
        pan is greasy, leave it to soak. And there is <strong>repetition</strong>: do this for every plate in the
        sink.</p>
        <p>A discovery from the 1960s is that these three are enough: any algorithm can be written with nothing but
        sequence, decision and repetition. This lesson presents the three and shows a surprise in Elixir: it
        repeats without ever changing the value of anything.</p>`,

      teoria: `
        <p>${t('estrutura-de-controle', 'Control structures')} decide the order in which an algorithm's steps
        happen:</p>
        <ul>
          <li><strong>Sequence:</strong> one step after another, in the written order.</li>
          <li><strong>Decision</strong> (or selection): one path or another, depending on a condition. It can have two
          alternatives (if, else) or several.</li>
          <li><strong>Repetition</strong> (or ${t('laco', 'loop')}): the same steps again, while a condition holds or
          for each element of a collection.</li>
        </ul>
        <p>In 1966, Corrado Böhm and Giuseppe Jacopini proved that these three are enough to express any algorithm.
        In 1968, Edsger Dijkstra published the letter <cite>Go To Statement Considered Harmful</cite>, against free
        jumps in code. Together, the two ideas gave rise to <strong>structured programming</strong>, in which a
        program's flow is built only from blocks with one entry and one exit.</p>
        <p>The classic repetition of imperative languages depends on a variable that changes: a counter that goes up
        on every pass, a total that keeps accumulating. In Elixir, values do not change. Repetition is done another
        way: by <strong>transforming whole collections</strong> with ready-made functions, or with
        <strong>recursion</strong>, the topic of lesson 8. What plays the role of the accumulating total is an
        ${t('acumulador', 'accumulator')}: a value each stage receives and, from it, returns a new one.</p>`,

      tecnica: `
        <p><strong>A decision with two alternatives.</strong> In pseudocode:</p>
        ${codigo(`
          IF age >= 18 THEN
            OUTPUT: "adult"
          ELSE
            OUTPUT: "minor"
          END IF`, { lang: 'pseudo' })}
        <p>In Elixir, <code>if</code> is an expression: it returns the value of the chosen path.</p>
        ${codigo(`
          iex> age = 20
          20
          iex> if age >= 18, do: "adult", else: "minor"
          "adult"`, { lang: 'iex' })}
        <p><strong>A decision with several alternatives.</strong> <code>cond</code> tests the conditions from top to
        bottom and uses the first true one. The last case, <code>true</code>, catches everything left over.</p>
        ${codigo(`
          iex> grade = 7.5
          7.5
          iex> cond do
          ...>   grade >= 9 -> "A"
          ...>   grade >= 7 -> "B"
          ...>   grade >= 5 -> "C"
          ...>   true -> "D"
          ...> end
          "B"`, { lang: 'iex' })}
        <p>The lines with <code>...&gt;</code> continue an expression that spans several lines.</p>
        <p><strong>Repetition.</strong> In pseudocode, a loop that adds up the numbers in a list changes the value of
        <code>total</code> on every pass:</p>
        ${codigo(`
          total ← 0
          FOR EACH number n in the list DO
            total ← total + n
          END FOR
          OUTPUT: total`, { lang: 'pseudo' })}
        <p>In Elixir, repetition over collections uses the <code>Enum</code> module. Each function takes the
        collection and an ${t('funcao-anonima', 'anonymous function')}, written <code>fn parameters -&gt; body
        end</code>, that says what to do with each element:</p>
        ${codigo(`
          iex> Enum.map([1, 2, 3], fn x -> x * 10 end)
          [10, 20, 30]
          iex> Enum.filter([1, 2, 3, 4, 5, 6], fn x -> rem(x, 2) == 0 end)
          [2, 4, 6]
          iex> Enum.reduce([1, 2, 3, 4], 0, fn x, acc -> acc + x end)
          10`, { lang: 'iex' })}
        <ul>
          <li><code>map</code> transforms each element and returns a new list of the same length.</li>
          <li><code>filter</code> keeps only the elements for which the function returns <code>true</code>.</li>
          <li><code>reduce</code> walks the list carrying an accumulator: it starts at 0, and for each element the
          function receives the element and the current accumulator and returns the next accumulator. It is the sum
          loop with no variable changing.</li>
        </ul>
        <p>When the goal is an effect, such as writing to the screen, rather than a value, you use
        <code>Enum.each</code>:</p>
        ${codigo(`
          iex> Enum.each(["Ana", "Bia"], fn name -> IO.puts("Hello, #{name}") end)
          Hello, Ana
          Hello, Bia
          :ok`, { lang: 'iex' })}`,

      exemplos: `
        <p><strong>Sum of the even numbers from 1 to 6.</strong> The imperative version would say: "total starts at
        0; for each number from 1 to 6, if it is even, add it to the total". The functional version says: "of the
        numbers from 1 to 6, keep the even ones and add them up".</p>
        ${codigo(`
          iex> 1..6 |> Enum.filter(fn n -> rem(n, 2) == 0 end) |> Enum.sum()
          12`, { lang: 'iex' })}
        <p><code>1..6</code> is a range: the integers from 1 to 6. The pipe from lesson 1 chains the stages: the even
        numbers are 2, 4 and 6, and their sum is 12.</p>

        <p><strong>The largest value, the functional way.</strong> The <code>largest_value</code> algorithm from
        lesson 2 replaced the value of <code>largest</code> whenever a bigger number came along. With
        <code>reduce</code>, the accumulator plays that role. Without a starting value, <code>reduce</code> starts
        from the first element, exactly like the pseudocode:</p>
        ${codigo(`
          iex> [4, 9, 2, 7] |> Enum.reduce(fn n, largest -> if n > largest, do: n, else: largest end)
          9`, { lang: 'iex' })}
        <p>At each step, the function returns the larger of the current number and the largest so far. No value is
        altered: each call receives one accumulator and returns another.</p>

        <p><strong>Countdown.</strong> Writing 3, 2, 1:</p>
        ${codigo(`
          iex> Enum.each(Enum.reverse(1..3), fn n -> IO.puts(n) end)
          3
          2
          1
          :ok`, { lang: 'iex' })}`,

      interno: `
        <p>A WHILE loop, drawn as a flowchart, is a decision with an arrow that goes back:</p>
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 260" role="img" aria-labelledby="x05d-t x05d-d">
            <title id="x05d-t">Flowchart of a repetition</title>
            <desc id="x05d-d">Start, the counter gets 1, decision: is the counter less than or equal to 3? If yes, write the counter, add 1 to the counter and go back to the decision. If no, end.</desc>
            <defs><marker id="x05d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa" x="20" y="100" width="90" height="36" rx="18"/>
            <text class="d-texto" x="65" y="123" text-anchor="middle">start</text>
            <rect class="d-caixa" x="140" y="96" width="120" height="44" rx="6"/>
            <text class="d-codigo" x="200" y="123" text-anchor="middle">c ← 1</text>
            <path class="d-caixa d-destaque" d="M370 70L450 118L370 166L290 118Z"/>
            <text class="d-codigo" x="370" y="123" text-anchor="middle">c ≤ 3?</text>
            <path class="d-caixa" d="M300 200H460L444 240H284Z"/>
            <text class="d-texto" x="372" y="225" text-anchor="middle">write c</text>
            <rect class="d-caixa" x="490" y="200" width="130" height="40" rx="6"/>
            <text class="d-codigo" x="555" y="225" text-anchor="middle">c ← c + 1</text>
            <rect class="d-caixa" x="530" y="100" width="90" height="36" rx="18"/>
            <text class="d-texto" x="575" y="123" text-anchor="middle">end</text>
            <path class="d-seta" d="M110 118H138" marker-end="url(#x05d-p)"/>
            <path class="d-seta" d="M260 118H288" marker-end="url(#x05d-p)"/>
            <path class="d-seta" d="M450 118H528" marker-end="url(#x05d-p)"/>
            <text class="d-texto-2" x="488" y="108" text-anchor="middle">no</text>
            <path class="d-seta" d="M370 166V198" marker-end="url(#x05d-p)"/>
            <text class="d-texto-2" x="388" y="186">yes</text>
            <path class="d-seta" d="M460 220H488" marker-end="url(#x05d-p)"/>
            <path class="d-seta" d="M555 200V180H420V40H370V68" marker-end="url(#x05d-p)"/>
          </svg>
          <figcaption>The upward arrow is the loop: after adding 1, the flow returns to the decision. If the condition never becomes false, the loop never ends.</figcaption>
        </figure>
        <p>This drawing depends on <code>c</code> changing value. <code>Enum.reduce</code> reaches the same result
        without that: each stage's accumulator is a new value, passed on to the next. Follow the sum of
        <code>[1, 2, 3, 4]</code>:</p>
        ${passos('Enum.reduce([1, 2, 3, 4], 0, fn x, acc -> acc + x end)', [
          { codigo: 'Enum.reduce([1, 2, 3, 4], 0, fn x, acc -> acc + x end)', html: '<p>The starting accumulator is 0. The function will be called once for each element.</p>' },
          { codigo: '0 + 1', html: '<p>First element: <code>x</code> is 1 and <code>acc</code> is 0. The function returns 1, which becomes the accumulator for the next call.</p>' },
          { codigo: '1 + 2', html: '<p><code>x</code> is 2 and <code>acc</code> is 1. Result: 3.</p>' },
          { codigo: '3 + 3', html: '<p><code>x</code> is 3 and <code>acc</code> is 3. Result: 6.</p>' },
          { codigo: '6 + 4', html: '<p><code>x</code> is 4 and <code>acc</code> is 6. Result: 10.</p>' },
          { codigo: '10', html: '<p>The list is over, and the last accumulator is the result. Each call received one value and returned another; nothing was altered along the way.</p>' },
        ])}
        <p>Underneath, <code>Enum.reduce</code> is written with recursion: a function that handles the first element
        and calls itself for the rest. Lesson 8 shows how that works.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Validation.</strong> Chained decisions: if the field is empty, one error; if the format is wrong,
          another; otherwise, carry on.</li>
          <li><strong>Reports.</strong> Of all the month's orders, keep the paid ones (<code>filter</code>), take each
          one's amount (<code>map</code>) and add them up (<code>reduce</code>). Databases do the same with
          <code>WHERE</code>, columns and <code>SUM</code>.</li>
          <li><strong>Large-scale processing.</strong> The MapReduce model, used to process huge volumes of data on
          many computers, is named after two of these operations.</li>
          <li><strong>Menus and phone trees.</strong> "Press 1 for your balance, 2 for your statement" is a
          <code>cond</code> or a <code>case</code>.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Infinite loop.</strong> In a WHILE, forgetting to advance the counter means the condition never
          becomes false.</li>
          <li><strong>Off-by-one error.</strong> Using <code>&lt;</code> instead of <code>&lt;=</code> and missing the
          last element, or starting at 0 when it should be 1.</li>
          <li><strong>Forgetting the leftover case.</strong> A <code>cond</code> without the final <code>true</code>
          raises an error when no condition holds.</li>
          <li><strong>Trying to accumulate by changing a variable inside <code>Enum.each</code>.</strong> It is the
          most common mistake for people coming from other languages:</li>
        </ul>
        ${codigo(`
          iex> total = 0
          0
          iex> Enum.each([1, 2, 3], fn x -> total = total + x end)
          :ok
          iex> total
          0`, { lang: 'iex' })}
        <p>The <code>total</code> inside the function is a new name that only exists there; the one outside stays 0.
        The compiler itself warns that the inner <code>total</code> is never used. To accumulate, use
        <code>Enum.reduce</code> or <code>Enum.sum</code>.</p>`,

      boasPraticas: `
        <ul>
          <li>Prefer <code>cond</code> to several nested <code>if</code>s when there are more than two
          alternatives.</li>
          <li>Make every path of a decision return the same type of value.</li>
          <li>Pick the <code>Enum</code> function for what it says: <code>map</code> transforms,
          <code>filter</code> selects, <code>reduce</code> summarizes. Readers grasp the intention without tracing
          the loop.</li>
          <li>Use <code>Enum.each</code> only for effects, such as writing to the screen; to compute something, use the
          others.</li>
          <li>Test the boundaries: an empty list, one element, the first and the last.</li>
        </ul>`,

      guiados: ['ex00-a05-e01', 'ex00-a05-e02', 'ex00-a05-e03'],
      independentes: ['ex00-a05-e04', 'ex00-a05-e05'],

      desafio: {
        exercicio: 'ex00-a05-d1',
        texto: '<p>Follow a conveyor belt with a filter, a transformation and a sum, and work out what comes out at the end.</p>',
      },

      revisao: `
        <ul>
          <li>Sequence, decision and repetition are enough to write any algorithm.</li>
          <li>In Elixir, <code>if</code> and <code>cond</code> are expressions and return a value.</li>
          <li>Repetition uses <code>Enum</code> (or recursion), never a variable that changes.</li>
          <li><code>map</code> transforms, <code>filter</code> selects, <code>reduce</code> summarizes with an accumulator.</li>
          <li>Rebinding a name inside <code>Enum.each</code> does not change the name outside.</li>
        </ul>
        <details class="recordar"><summary>What are the three control structures?</summary>
          <div><p>Sequence, decision (selection) and repetition.</p></div></details>
        <details class="recordar"><summary>What does <code>reduce</code> use in place of a variable that keeps adding up?</summary>
          <div><p>An accumulator: each call of the function receives the current accumulator and returns the next one.</p></div></details>
        <details class="recordar"><summary>Why is <code>total</code> still 0 after <code>Enum.each</code>?</summary>
          <div><p>Because the <code>total</code> inside the function is a different name, bound only there. The outer one never changes.</p></div></details>
        <p>The Module 00 assessment has three questions about this lesson.</p>`,
    },
  }, [
    {
      id: 'ex00-a05-e01',
      tipo: 'multipla',
      conceito: 'Control structures',
      dificuldade: 1,
      enunciado: '<p>"Ask for the password again while it is wrong." Which control structure does this sentence describe?</p>',
      opcoes: [
        { texto: 'Repetition', correta: true },
        { texto: 'Sequence', feedback: 'A sequence runs each step once. Here the request can happen several times.' },
        { texto: 'Decision', feedback: 'There is a condition, but it controls how many times the steps repeat.' },
        { texto: 'None: it is just data input.', feedback: 'The word "while" points to something else.' },
      ],
      dicas: [
        'Notice the word "while".',
        'How many times can the password be requested?',
        'Steps that happen again and again form a...',
      ],
      explicacao: '<p>It is a repetition: the same steps happen again while the condition (wrong password) holds.</p>',
    },
    {
      id: 'ex00-a05-e02',
      tipo: 'lacunas',
      conceito: 'map and filter',
      dificuldade: 1,
      enunciado: '<p>Fill in what IEx shows.</p>',
      formato: 'html',
      modelo: `<p><code>Enum.map([1, 2, 3], fn x -&gt; x * 2 end)</code> shows {{0}}.</p>
        <p><code>Enum.filter([5, 8, 11, 14], fn x -&gt; x &gt; 10 end)</code> shows {{1}}.</p>`,
      lacunas: [
        { aceitas: ['[2, 4, 6]', '[2,4,6]'] },
        { aceitas: ['[11, 14]', '[11,14]'] },
      ],
      dicas: [
        'map applies the function to each element and returns a list of the same length.',
        'filter keeps only the elements for which the condition is true.',
        'Write the answer as a list, in square brackets.',
      ],
      explicacao: '<p><code>map</code> doubles each number: <code>[2, 4, 6]</code>. <code>filter</code> keeps those greater than 10: <code>[11, 14]</code>.</p>',
      verificacao: 'iex> Enum.map([1, 2, 3], fn x -> x * 2 end)\n[2, 4, 6]\niex> Enum.filter([5, 8, 11, 14], fn x -> x > 10 end)\n[11, 14]',
    },
    {
      id: 'ex00-a05-e03',
      tipo: 'multipla',
      conceito: 'if as an expression',
      dificuldade: 2,
      enunciado: `<p>What does this line return?</p>${AC.h.codigo('iex> if 3 > 5, do: :yes, else: :no', { lang: 'iex' })}`,
      opcoes: [
        { texto: '<code>:no</code>', correta: true },
        { texto: '<code>:yes</code>', feedback: '3 > 5 is false, so the chosen path is the else.' },
        { texto: '<code>false</code>', feedback: 'false is the value of the condition, but if returns the value of the chosen path.' },
        { texto: 'Nothing: if only runs code, it does not return a value.', feedback: 'In Elixir, if is an expression and always returns a value.' },
      ],
      dicas: [
        'Evaluate the condition first.',
        'A false condition leads to the else.',
        'if returns the value of the chosen path.',
      ],
      explicacao: '<p><code>3 &gt; 5</code> is false, so the <code>if</code> returns the value of the <code>else</code>: the atom <code>:no</code>.</p>',
      verificacao: 'iex> if 3 > 5, do: :yes, else: :no\n:no',
    },
    {
      id: 'ex00-a05-e04',
      tipo: 'lacunas',
      conceito: 'The reduce accumulator',
      dificuldade: 3,
      enunciado: `<p>Follow the accumulator in this reduction.</p>${AC.h.codigo('iex> Enum.reduce([5, 1, 4], 0, fn x, acc -> acc + x end)', { lang: 'iex' })}`,
      formato: 'html',
      modelo: '<p>After the 5, the accumulator is {{0}}. After the 1, it is {{1}}. The final result is {{2}}.</p>',
      lacunas: [
        { aceitas: ['5'] },
        { aceitas: ['6'] },
        { aceitas: ['10'] },
      ],
      dicas: [
        'The accumulator starts at 0.',
        'For each element, the new accumulator is acc + x.',
        '0 + 5, then 5 + 1, then 6 + 4.',
      ],
      explicacao: '<p>0 + 5 = 5; 5 + 1 = 6; 6 + 4 = 10. The last accumulator is the result.</p>',
      verificacao: 'iex> Enum.reduce([5, 1, 4], 0, fn x, acc -> acc + x end)\n10\niex> Enum.scan([5, 1, 4], fn x, acc -> acc + x end)\n[5, 6, 10]',
    },
    {
      id: 'ex00-a05-e05',
      tipo: 'multipla',
      conceito: 'Debugging repetition',
      dificuldade: 4,
      enunciado: `<p>Someone wants to add up a list and writes:</p>
        ${AC.h.codigo(`
          iex> total = 0
          0
          iex> Enum.each([1, 2, 3], fn x -> total = total + x end)
          :ok
          iex> total
          0`, { lang: 'iex' })}
        <p>Why is <code>total</code> still 0?</p>`,
      opcoes: [
        { texto: 'The total inside the function is a new name that only exists there; the outer total was never altered. To add up, use Enum.reduce or Enum.sum.', correta: true },
        { texto: 'Because Enum.each did not run the function.', feedback: 'It ran it three times. The problem is where the result goes.' },
        { texto: 'Because total = total + x should have been written outside the function.', feedback: 'Outside the function there is no x. The right way is to accumulate with reduce.' },
        { texto: 'Because lists cannot be added up in Elixir.', feedback: 'They can: Enum.sum([1, 2, 3]) gives 6.' },
      ],
      dicas: [
        'Reread lesson 4: values do not change, names are rebound.',
        'A binding inside a function only counts inside it.',
        'Which Enum function carries an accumulator from one stage to the next?',
      ],
      explicacao: '<p>Each call of the function creates its own <code>total</code> and throws it away when it ends. To accumulate, the value has to be returned and passed on: that is what <code>Enum.reduce([1, 2, 3], 0, fn x, acc -&gt; acc + x end)</code> does.</p>',
      verificacao: 'iex> Enum.reduce([1, 2, 3], 0, fn x, acc -> acc + x end)\n6\niex> Enum.sum([1, 2, 3])\n6',
    },
    {
      id: 'ex00-a05-d1',
      tipo: 'lacunas',
      conceito: 'Filter, transform and summarize',
      dificuldade: 5,
      enunciado: `<p>Work out by hand the result of this conveyor belt.</p>
        ${AC.h.codigo(`
          1..10
          |> Enum.filter(fn n -> rem(n, 3) == 0 end)
          |> Enum.map(fn n -> n * n end)
          |> Enum.sum()`, { lang: 'elixir' })}`,
      formato: 'html',
      modelo: '<p>The <code>filter</code> lets {{0}} numbers through. The final result is {{1}}.</p>',
      lacunas: [
        { aceitas: ['3', 'three'] },
        { aceitas: ['126'] },
      ],
      dicas: [
        'First, which numbers from 1 to 10 leave a remainder of 0 when divided by 3?',
        'Then square each of them.',
        'The squares are 9, 36 and 81.',
      ],
      explicacao: '<p>The multiples of 3 between 1 and 10 are 3, 6 and 9. Their squares are 9, 36 and 81, which add up to 126.</p>',
      verificacao: 'iex> 1..10 |> Enum.filter(fn n -> rem(n, 3) == 0 end) |> Enum.map(fn n -> n * n end) |> Enum.sum()\n126',
    },
  ], 'en');
})(globalThis.AC);
