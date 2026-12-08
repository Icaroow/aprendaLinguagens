/* Elixir, Module 00, lesson 2 — Algorithms, pseudocode and flowcharts */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, passos } = AC.h.para('en');

  const largestValue = `
    ALGORITHM largest_value
      INPUT: a list of numbers, with at least one number
      largest ← the first number in the list
      FOR EACH number n in the rest of the list DO
        IF n > largest THEN
          largest ← n
        END IF
      END FOR
      OUTPUT: largest
    END`;

  AC.util.registrarAula({
    id: 'ex00-a02',
    modulo: 'ex00',
    numero: 2,
    titulo: 'Algorithms, pseudocode and flowcharts',
    minutos: 30,
    referencias: [
      'Donald E. Knuth, <cite>The Art of Computer Programming</cite>, vol. 1, section 1.1 (<cite>Algorithms</cite>): the five properties of an algorithm',
      'ISO 5807:1985, <cite>Information processing: documentation symbols and conventions</cite>: flowchart symbols',
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, ch. 1, section <cite>Think Different(ly)</cite>',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Define an algorithm and recognize the five properties every algorithm must have.</li>
          <li>Write an algorithm in pseudocode, with well-defined input, steps and output.</li>
          <li>Read and draw flowcharts using the standard symbols.</li>
          <li>Run an algorithm by hand with a desk check and find mistakes before writing any code.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a01">Lesson 1: What programming is</a>, especially the input, processing and
        output model.</p>`,

      introducao: `
        <p>You ask someone for directions to their house and get: "go straight, turn at the bakery, it's close". For
        someone who knows the neighborhood, that is enough. For someone who has never been there, it is not:
        straight until where? Which bakery? Turn which way? How close?</p>
        <p>Now compare: "leave the station by the north exit; walk 200 meters along A Street; at the second corner,
        turn right onto B Street; it's number 45, the blue gate". Anyone gets there. The difference between the two
        versions is the difference between a vague idea and an algorithm.</p>
        <p>The computer is the visitor who has never been to the neighborhood and cannot ask anything. This lesson
        is about writing instructions that work for it.</p>`,

      teoria: `
        <p>An ${t('algoritmo', 'algorithm')} is a finite sequence of precise steps that solves a problem. In Donald
        Knuth's classic formulation, every algorithm has five properties:</p>
        <ol>
          <li><strong>Finiteness:</strong> it ends after a finite number of steps.</li>
          <li><strong>Definiteness:</strong> each step is precise, with no ambiguity.</li>
          <li><strong>Input:</strong> it receives zero or more input values.</li>
          <li><strong>Output:</strong> it produces one or more results.</li>
          <li><strong>Effectiveness:</strong> each step is simple enough to actually be carried out, even with pencil
          and paper.</li>
        </ol>
        <p>Before writing code, it is common to describe the algorithm in two ways that do not depend on any
        language:</p>
        <ul>
          <li><strong>${t('pseudocodigo', 'Pseudocode')}</strong> writes the steps as structured text, close to human
          language, with keywords such as IF, THEN, WHILE. There is no single standard; what matters is being clear
          and consistent. In this track, keywords are in capitals and the arrow ← means "store this value under this
          name".</li>
          <li>A <strong>${t('fluxograma', 'flowchart')}</strong> draws the steps as boxes connected by arrows. The
          most common symbols were standardized by ISO 5807: an oval for start and end, a rectangle for a processing
          step, a diamond for a decision and a parallelogram for data input or output.</li>
        </ul>
        <p>Finally, the <strong>${t('teste-de-mesa', 'desk check')}</strong>: running the algorithm by hand, step by
        step, writing down in a table the value of everything after each step. It is the cheapest way to find a
        mistake, because it happens before a single line of code exists.</p>`,

      tecnica: `
        <p>A classic problem: finding the largest number in a list. First, define the input and output. The input is
        a list with at least one number; the output is the largest of them. Then, the steps:</p>
        ${codigo(largestValue, { lang: 'pseudo', titulo: 'Pseudocode: the largest value in a list' })}
        <p>Notice the design decisions this short text already carries:</p>
        <ul>
          <li>The input requires at least one number. With an empty list there would be no "first number", and the
          algorithm would have no answer. This is an ${t('caso-limite', 'edge case')}: an input at the boundary of
          what the algorithm accepts, where mistakes tend to hide.</li>
          <li>The starting value of <code>largest</code> is the first number in the list, not zero. If it were zero,
          the list <code>[-5, -2]</code> would give zero as the answer, a number that is not even in the list.</li>
          <li>FOR EACH guarantees finiteness: the list has a length, and each number is visited once.</li>
        </ul>
        <p>In Elixir, this algorithm already comes ready-made in the standard library:</p>
        ${codigo(`
          iex> Enum.max([4, 9, 2, 7])
          9`, { lang: 'iex' })}
        <p>Having the function ready does not make the algorithm less important. Knowing what happens inside is what
        lets you choose the right function, predict the result and know what it does with an empty list.</p>
        ${nota('atencao', `<p>In pseudocode, <code>largest ← n</code> replaces the value stored in
        <code>largest</code>. In Elixir, values do not change once created; lesson 4 shows how the language deals
        with that, and lesson 5 writes this same algorithm the functional way.</p>`)}`,

      exemplos: `
        <p><strong>Average with validation.</strong> An algorithm also has to say what to do with invalid
        input.</p>
        ${codigo(`
          ALGORITHM average_of_two_grades
            INPUT: grade1 and grade2, numbers
            IF grade1 or grade2 is outside the range 0 to 10 THEN
              OUTPUT: "invalid grade"
            ELSE
              OUTPUT: (grade1 + grade2) / 2
            END IF
          END`, { lang: 'pseudo' })}
        <p>Both possible outputs are written down. No input is left without an answer.</p>

        <p><strong>Even or odd, as a flowchart.</strong> A number is even when the remainder of dividing it by 2 is
        zero.</p>
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 300" role="img" aria-labelledby="x02d-t x02d-d">
            <title id="x02d-t">Flowchart: even or odd</title>
            <desc id="x02d-d">Start, read a number n, decision: is the remainder of n divided by 2 zero? If yes, write even; if no, write odd. Both paths reach the end.</desc>
            <defs><marker id="x02d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa" x="265" y="10" width="110" height="36" rx="18"/>
            <text class="d-texto" x="320" y="33" text-anchor="middle">start</text>
            <path class="d-caixa" d="M250 70H410L390 110H230Z"/>
            <text class="d-texto" x="320" y="95" text-anchor="middle">read n</text>
            <path class="d-caixa d-destaque" d="M320 132L410 172L320 212L230 172Z"/>
            <text class="d-texto" x="320" y="168" text-anchor="middle">remainder of</text>
            <text class="d-texto" x="320" y="186" text-anchor="middle">n by 2 = 0?</text>
            <path class="d-caixa" d="M60 150H200L184 194H44Z"/>
            <text class="d-texto" x="122" y="177" text-anchor="middle">write "even"</text>
            <path class="d-caixa" d="M456 150H596L580 194H440Z"/>
            <text class="d-texto" x="518" y="177" text-anchor="middle">write "odd"</text>
            <rect class="d-caixa" x="265" y="250" width="110" height="36" rx="18"/>
            <text class="d-texto" x="320" y="273" text-anchor="middle">end</text>
            <path class="d-seta" d="M320 46V68" marker-end="url(#x02d-p)"/>
            <path class="d-seta" d="M320 110V130" marker-end="url(#x02d-p)"/>
            <path class="d-seta" d="M230 172H204" marker-end="url(#x02d-p)"/>
            <path class="d-seta" d="M410 172H438" marker-end="url(#x02d-p)"/>
            <text class="d-texto-2" x="215" y="162" text-anchor="middle">yes</text>
            <text class="d-texto-2" x="425" y="162" text-anchor="middle">no</text>
            <path class="d-seta" d="M122 194V268H263" marker-end="url(#x02d-p)"/>
            <path class="d-seta" d="M518 194V268H377" marker-end="url(#x02d-p)"/>
          </svg>
          <figcaption>An oval for start and end, a parallelogram for input and output, a diamond for the decision. Every decision has two exits, and both must lead somewhere.</figcaption>
        </figure>
        <p>In Elixir, the remainder of a division is the <code>rem</code> function:</p>
        ${codigo(`
          iex> rem(7, 2)
          1
          iex> rem(10, 2)
          0`, { lang: 'iex' })}

        <p><strong>Desk check.</strong> Running <code>largest_value</code> by hand on the list
        <code>[4, 9, 2, 7]</code>:</p>
        <div class="tabela-rolavel"><table>
          <caption>Desk check of largest_value with [4, 9, 2, 7]</caption>
          <thead><tr><th scope="col">Step</th><th scope="col">n</th><th scope="col">n &gt; largest?</th><th scope="col">largest after the step</th></tr></thead>
          <tbody>
            <tr><td>start</td><td>–</td><td>–</td><td>4</td></tr>
            <tr><td>1st repetition</td><td>9</td><td>yes</td><td>9</td></tr>
            <tr><td>2nd repetition</td><td>2</td><td>no</td><td>9</td></tr>
            <tr><td>3rd repetition</td><td>7</td><td>no</td><td>9</td></tr>
            <tr><td>end</td><td>–</td><td>–</td><td>9 (output)</td></tr>
          </tbody>
        </table></div>`,

      interno: `
        <p>A desk check imitates the computer: one line at a time, skipping nothing and assuming nothing. Step
        through the run below and, before moving on, try to predict the next step.</p>
        ${passos('Running largest_value on the list [4, 9, 2, 7]', [
          { lang: 'pseudo', codigo: 'largest ← the first number in the list', html: '<p><code>largest</code> now holds 4. Still left: 9, 2 and 7.</p>' },
          { lang: 'pseudo', codigo: 'FOR EACH number n in the rest of the list DO', html: '<p>First repetition: <code>n</code> is 9.</p>' },
          { lang: 'pseudo', codigo: 'IF n > largest THEN', html: '<p>Is 9 &gt; 4? Yes. The step inside the IF runs.</p>' },
          { lang: 'pseudo', codigo: 'largest ← n', html: '<p><code>largest</code> now holds 9.</p>' },
          { lang: 'pseudo', codigo: 'FOR EACH number n in the rest of the list DO', html: '<p>Second repetition: <code>n</code> is 2. Is 2 &gt; 9? No. <code>largest</code> stays 9.</p>' },
          { lang: 'pseudo', codigo: 'FOR EACH number n in the rest of the list DO', html: '<p>Third repetition: <code>n</code> is 7. Is 7 &gt; 9? No. <code>largest</code> stays 9.</p>' },
          { lang: 'pseudo', codigo: 'OUTPUT: largest', html: '<p>The list is over. The algorithm ends and returns 9.</p>' },
        ])}
        <p>Notice that the number of steps depends on the length of the list: with 4 numbers, 3 repetitions; with a
        thousand numbers, 999. Measuring how the work grows with the size of the input is the beginning of
        algorithm analysis, which comes back in Module 05.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Routes.</strong> Map apps use shortest-path algorithms to choose the route.</li>
          <li><strong>Searching and sorting.</strong> Every contact list in alphabetical order was sorted by an
          algorithm, and every catalog search uses another.</li>
          <li><strong>Team design work.</strong> Pseudocode and flowcharts show up in design discussions, in
          documentation and in technical interviews, precisely because they do not depend on a language.</li>
          <li><strong>Business processes.</strong> Flowcharts describe how an order is handled, how credit is
          approved, how a form flows, even when none of it becomes code.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>An algorithm that never ends.</strong> A repetition whose condition never stops holding breaks
          finiteness.</li>
          <li><strong>Ambiguous steps.</strong> "Add a little" or "until it looks good" cannot be executed.</li>
          <li><strong>Forgetting edge cases.</strong> An empty list, a negative number, zero, the first and the last
          element.</li>
          <li><strong>A wrong starting value.</strong> Starting the largest at zero fails for lists of negative
          numbers only.</li>
          <li><strong>A flowchart decision with only one exit.</strong> Every diamond needs two paths.</li>
          <li><strong>Jumping straight to code.</strong> Without knowing the steps, coding turns into trial and
          error.</li>
        </ul>`,

      boasPraticas: `
        <ul>
          <li>Start by writing down the input and the output. Many questions only show up there.</li>
          <li>One step, one action. If a step has an "and" in the middle, it may be two steps.</li>
          <li>Desk check with a typical example and with at least one edge case.</li>
          <li>Use names that say what the value represents: <code>largest</code>, not <code>x</code>.</li>
          <li>Only translate into code once the desk check passes.</li>
        </ul>`,

      guiados: ['ex00-a02-e01', 'ex00-a02-e02', 'ex00-a02-e03'],
      independentes: ['ex00-a02-e04', 'ex00-a02-e05'],

      desafio: {
        exercicio: 'ex00-a02-d1',
        texto: '<p>Desk check an algorithm you did not write and find out what it computes.</p>',
      },

      revisao: `
        <ul>
          <li>An algorithm is finite and definite, has input and output, and its steps are effective.</li>
          <li>Pseudocode and flowcharts describe algorithms without depending on a language.</li>
          <li>A diamond is a decision; a rectangle, processing; a parallelogram, input or output; an oval, start and end.</li>
          <li>A desk check runs the algorithm by hand and reveals mistakes before there is code.</li>
          <li>Edge cases, such as the empty list, are where mistakes tend to appear.</li>
        </ul>
        <details class="recordar"><summary>What are the five properties of an algorithm?</summary>
          <div><p>Finiteness, definiteness, input, output and effectiveness.</p></div></details>
        <details class="recordar"><summary>Why is starting the largest value at zero a mistake?</summary>
          <div><p>Because, in a list of negative numbers only, zero would never be beaten and the answer would be a
          number that is not even in the list.</p></div></details>
        <details class="recordar"><summary>Which flowchart symbol represents a decision, and how many exits does it have?</summary>
          <div><p>The diamond, with two exits: one for yes and one for no.</p></div></details>
        <p>The Module 00 assessment has three questions about this lesson.</p>`,
    },
  }, [
    {
      id: 'ex00-a02-e01',
      tipo: 'vf',
      conceito: 'Properties of algorithms',
      dificuldade: 1,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'An algorithm must end after a finite number of steps.', valor: true, explicacao: 'That is finiteness.' },
        { texto: '"Stir until it\'s done" is a well-defined step.', valor: false, explicacao: '"Done" depends on judgment; it lacks definiteness.' },
        { texto: 'Pseudocode can only be written with the words of an official standard.', valor: false, explicacao: 'There is no single standard; what matters is clarity and consistency.' },
        { texto: 'An algorithm produces at least one result.', valor: true, explicacao: 'That is the output property.' },
      ],
      dicas: [
        'Recall the five properties from the Theoretical foundations.',
        'A well-defined step does not depend on who carries it out.',
        'Two statements are true.',
      ],
      explicacao: '<p>True, false, false, true.</p>',
    },
    {
      id: 'ex00-a02-e02',
      tipo: 'ordenar',
      conceito: 'Building an algorithm',
      dificuldade: 2,
      enunciado: '<p>Order the stages of building an algorithm, from first to last.</p>',
      itens: [
        'Define the input and the output',
        'Write the steps in pseudocode',
        'Desk check with examples and edge cases',
        'Fix the steps that failed the check',
        'Translate into a programming language',
      ],
      dicas: [
        'You cannot write steps without knowing what goes in and what comes out.',
        'A desk check needs written steps to run.',
        'Code comes last.',
      ],
      explicacao: '<p>Input and output, pseudocode, desk check, fixes and, finally, code. In practice, checking and fixing repeat until the check passes.</p>',
    },
    {
      id: 'ex00-a02-e03',
      tipo: 'multipla',
      conceito: 'Flowchart symbols',
      dificuldade: 1,
      enunciado: '<p>In a flowchart, which symbol represents a decision, such as "is n greater than 10?"</p>',
      opcoes: [
        { texto: 'Diamond', correta: true },
        { texto: 'Rectangle', feedback: 'A rectangle is a processing step, with no choice of path.' },
        { texto: 'Oval', feedback: 'The oval marks the start and the end.' },
        { texto: 'Parallelogram', feedback: 'A parallelogram is data input or output.' },
      ],
      dicas: [
        'A decision has two exits.',
        'Look back at the even-or-odd flowchart.',
        'It is the shape with four points.',
      ],
      explicacao: '<p>The diamond represents the decision, with one exit for yes and one for no.</p>',
    },
    {
      id: 'ex00-a02-e04',
      tipo: 'lacunas',
      conceito: 'Desk checking',
      dificuldade: 3,
      enunciado: '<p>Desk check <code>largest_value</code> with the list <code>[3, 8, 8, 1]</code>.</p>',
      formato: 'html',
      modelo: '<p>At the end, the output is {{0}}. Inside the repetitions, the step <code>largest ← n</code> runs {{1}} time(s).</p>',
      lacunas: [
        { aceitas: ['8', 'eight'] },
        { aceitas: ['1', 'one', 'once'] },
      ],
      dicas: [
        'Start with largest at 3 and go through 8, 8 and 1.',
        'The condition is n > largest, strictly greater. What happens when n equals largest?',
        'Only the first 8 is greater than the value stored at that moment.',
      ],
      explicacao: '<p>largest starts at 3. The first 8 is greater: largest becomes 8 (1 run). The second 8 is not greater than 8. Neither is 1. Output: 8, with a single update.</p>',
      verificacao: 'iex> Enum.max([3, 8, 8, 1])\n8',
    },
    {
      id: 'ex00-a02-e05',
      tipo: 'multipla',
      conceito: 'Debugging algorithms',
      dificuldade: 4,
      enunciado: `<p>This algorithm should find the smallest number in a list with at least one number.</p>
        ${AC.h.codigo(`
          ALGORITHM smallest_value
            smallest ← 0
            FOR EACH number n in the list DO
              IF n < smallest THEN
                smallest ← n
              END IF
            END FOR
            OUTPUT: smallest
          END`, { lang: 'pseudo' })}
        <p>For which list does it give a wrong answer, and why?</p>`,
      opcoes: [
        { texto: 'For [5, 3, 9]: it answers 0, because no number is smaller than the starting value 0.', correta: true },
        { texto: 'For [-4, 2, 7]: it answers 0.', feedback: 'Desk check it: -4 is smaller than 0, so smallest becomes -4, which is correct.' },
        { texto: 'For no list: the algorithm is correct.', feedback: 'Try a list of positive numbers only.' },
        { texto: 'For [2]: it never ends.', feedback: 'The list is finite, so the repetition ends. The problem is something else.' },
      ],
      dicas: [
        'Be suspicious of the starting value of smallest.',
        'Desk check with a list where every number is positive.',
        'The fix is to start with the first number in the list, as in largest_value.',
      ],
      explicacao: '<p>With [5, 3, 9], no number is smaller than 0, and the output is 0, which is not even in the list. The fix is to start <code>smallest</code> with the first number in the list.</p>',
    },
    {
      id: 'ex00-a02-d1',
      tipo: 'lacunas',
      conceito: 'Desk checking',
      dificuldade: 4,
      enunciado: `<p>Desk check this algorithm with the list <code>[5, -2, 3, -1]</code>.</p>
        ${AC.h.codigo(`
          ALGORITHM mystery
            total ← 0
            FOR EACH number n in the list DO
              IF n > 0 THEN
                total ← total + n
              END IF
            END FOR
            OUTPUT: total
          END`, { lang: 'pseudo' })}`,
      formato: 'html',
      modelo: '<p>The output is {{0}}. The IF condition is true {{1}} time(s). In one phrase, the algorithm computes the {{2}} of the positive numbers.</p>',
      lacunas: [
        { aceitas: ['8', 'eight'] },
        { aceitas: ['2', 'two', 'twice'] },
        { aceitas: ['sum'], opcoes: ['sum', 'average', 'count', 'largest'] },
      ],
      dicas: [
        'Build a table with the columns n, n > 0? and total.',
        'Negative numbers do not pass the condition; total does not change on them.',
        'total receives 5 and then 3.',
      ],
      explicacao: '<p>total: 0 → 5 (n = 5) → 5 (n = -2, skipped) → 8 (n = 3) → 8 (n = -1, skipped). The condition holds twice, and the algorithm adds up the positive numbers.</p>',
      verificacao: 'iex> [5, -2, 3, -1] |> Enum.filter(fn n -> n > 0 end) |> Enum.sum()\n8',
    },
  ], 'en');
})(globalThis.AC);
