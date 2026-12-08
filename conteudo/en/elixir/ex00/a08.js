/* Elixir, Module 00, lesson 8 — Recursion */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, passos } = AC.h.para('en');

  const modulo = `
    defmodule Recursion do
      def factorial(0), do: 1
      def factorial(n) when n > 0, do: n * factorial(n - 1)

      def sum([]), do: 0
      def sum([head | tail]), do: head + sum(tail)

      def count_down(0), do: :done

      def count_down(n) when n > 0 do
        IO.puts(n)
        count_down(n - 1)
      end
    end`;

  AC.util.registrarAula({
    id: 'ex00-a08',
    modulo: 'ex00',
    numero: 8,
    titulo: 'Recursion',
    minutos: 40,
    referencias: [
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, ch. 7 (<cite>Lists and Recursion</cite>)',
      '<cite>Elixir: do zero à concorrência</cite> (in Portuguese), Tiago Davi, ch. 5 (sections 5.1, on head and tail, and 5.4, on recursion)',
      'Official Elixir guide, <cite>Getting Started</cite>, section <cite>Recursion</cite>',
      'Erlang/OTP efficiency guide, <cite>The Seven Myths of Erlang Performance</cite> (tail recursion)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Define recursion and identify a function's base case and recursive case.</li>
          <li>Follow a recursive call by substitution and understand the call stack.</li>
          <li>Walk through lists using the head-and-tail form, <code>[head | tail]</code>.</li>
          <li>Recognize tail recursion, with an accumulator, and know when it matters.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a05">Lesson 5</a> (repetition and accumulators) and <a href="#aula-ex00-a07">lesson
        7</a> (pure functions). It helps to reread <code>Enum.reduce</code> from lesson 5, which is recursive
        underneath.</p>`,

      introducao: `
        <p>You are at the end of a long line and want to know your position, but you cannot see the front. So you ask
        the person ahead of you: "what's your position?". They do not know either, and ask the person ahead of them.
        The question travels forward until it reaches the first person, who answers: "I'm number 1". The answer comes
        back: the second person says "then I'm 2", the third "I'm 3", until it reaches you.</p>
        <p>Nobody had to count the whole line. Each person solved a smaller problem (asking the person in front) and
        added 1. And there was one person who knew the answer without asking: the first. Those two pieces, a smaller
        problem of the same kind and a case that is solved directly, are all there is to recursion.</p>`,

      teoria: `
        <p>A function is <strong>${t('recursao', 'recursive')}</strong> when it calls itself. To work, it needs two
        parts:</p>
        <ul>
          <li>The <strong>${t('caso-base', 'base case')}</strong>: an input whose answer is known without another
          call. In the line, the first person.</li>
          <li>The <strong>recursive case</strong>: the function solves one part and calls itself with a smaller
          problem, one that gets closer to the base case.</li>
        </ul>
        <p>The classic example is the factorial: <em>n!</em> is the product of 1 through <em>n</em>. It has a natural
        recursive definition: 0! = 1 (base case) and <em>n</em>! = <em>n</em> × (<em>n</em> − 1)! (recursive case).
        So 4! = 4 × 3! = 4 × 3 × 2! = ... = 24.</p>
        <p>Lists have a recursive definition too: a list is either empty, or a first element (the
        <strong>head</strong>) followed by another list (the <strong>tail</strong>). That is why almost every function
        over lists has one case for the empty list and another for head and tail.</p>
        <p>Every call still waiting for a result is kept on the ${t('pilha-de-chamadas', 'call stack')}, along with
        what is left to do when the answer arrives. A recursion with no base case, or one that never reaches it, does
        not end: the stack grows until memory runs out.</p>
        <p>In Elixir, recursion is not an advanced trick: it is the basic way to repeat. The <code>Enum</code>
        functions you used in earlier lessons are written this way underneath.</p>`,

      tecnica: `
        <p>In Elixir, a function can have several <strong>clauses</strong>, one for each shape of input. When the
        function is called, the BEAM tries the clauses from top to bottom and uses the first one that matches. This
        mechanism, pattern matching, is covered in depth in Modules 02 and 04; here it serves to separate the base case
        from the recursive case.</p>
        ${codigo(modulo, { lang: 'elixir', titulo: 'recursion.ex' })}
        <ul>
          <li><code>def factorial(0)</code> only matches the number 0: it is the base case.</li>
          <li><code>def factorial(n) when n &gt; 0</code> matches any number greater than zero. The <code>when</code>
          is a guard: an extra condition for the clause to apply.</li>
          <li><code>def sum([])</code> matches the empty list. <code>def sum([head | tail])</code> matches any list with
          at least one element, splitting the head from the tail.</li>
        </ul>
        ${codigo(`
          iex> Recursion.factorial(5)
          120
          iex> Recursion.sum([3, 5, 2])
          10
          iex> Recursion.count_down(3)
          3
          2
          1
          :done`, { lang: 'iex' })}
        <p>The <code>[head | tail]</code> form also works outside functions:</p>
        ${codigo(`
          iex> [head | tail] = [3, 5, 2]
          [3, 5, 2]
          iex> head
          3
          iex> tail
          [5, 2]`, { lang: 'iex' })}
        <p>With the guard <code>when n &gt; 0</code>, a negative number matches no clause, and the error shows up right
        away instead of an endless recursion:</p>
        ${codigo(`
          iex> Recursion.factorial(-1)
          ** (FunctionClauseError) no function clause matching in Recursion.factorial/1`, { lang: 'iex' })}`,

      exemplos: `
        <p><strong>Adding up a list, by substitution.</strong> Replacing each call with the clause that matches:</p>
        ${codigo(`
          Recursion.sum([3, 5, 2])
          3 + Recursion.sum([5, 2])
          3 + (5 + Recursion.sum([2]))
          3 + (5 + (2 + Recursion.sum([])))
          3 + (5 + (2 + 0))
          10`, { lang: 'expr' })}
        <p>The additions only happen on the way back, after the empty list answers 0. Until then, every call waits.</p>

        <p><strong>Tail recursion.</strong> A call is a <em>tail call</em> when it is the last thing the function does:
        no calculation is left for later. For that, the partial result travels in an accumulator, as in
        <code>Enum.reduce</code>:</p>
        ${codigo(`
          defmodule TailSum do
            def sum(list), do: sum(list, 0)

            defp sum([], acc), do: acc
            defp sum([head | tail], acc), do: sum(tail, acc + head)
          end`, { lang: 'elixir' })}
        ${codigo(`
          iex> TailSum.sum([3, 5, 2])
          10
          iex> TailSum.sum(Enum.to_list(1..1_000_000))
          500000500000`, { lang: 'iex' })}
        <p>The public function <code>sum/1</code> just starts the work with the accumulator at 0. The private one,
        <code>defp</code>, does the recursion. With ${t('recursao-de-cauda', 'tail recursion')}, the BEAM does not need
        to keep anything on the stack: the new call simply takes the place of the previous one. A million elements or a
        billion, the stack uses the same memory.</p>
        ${nota('nota', `<p>That does not mean tail recursion is always faster. The Erlang efficiency guide shows that,
        for walking lists and building results, the ordinary version usually performs about the same. Where tail
        recursion is essential is in loops that never end, such as a server that waits for messages forever, a topic
        for Module 11.</p>`, 'A common myth')}`,

      interno: `
        <p>Follow <code>factorial(4)</code> by substitution. Before moving on, try to predict the next line:</p>
        ${passos('Recursion.factorial(4)', [
          { codigo: 'Recursion.factorial(4)', html: '<p>4 is not 0, so the second clause applies: <code>4 * factorial(3)</code>.</p>' },
          { codigo: '4 * factorial(3)', html: '<p>The multiplication has to wait for the result of <code>factorial(3)</code>. That wait goes on the stack.</p>' },
          { codigo: '4 * (3 * factorial(2))', html: '<p>One more call, one more wait.</p>' },
          { codigo: '4 * (3 * (2 * factorial(1)))', html: '<p>The stack now holds three pending multiplications.</p>' },
          { codigo: '4 * (3 * (2 * (1 * factorial(0))))', html: '<p><code>factorial(0)</code> matches the first clause: it is the base case.</p>' },
          { codigo: '4 * (3 * (2 * (1 * 1)))', html: '<p>The base case answers 1 with no further call. From here on, the stack starts to unwind.</p>' },
          { codigo: '4 * (3 * (2 * 1))', html: '<p>1 × 1 = 1.</p>' },
          { codigo: '4 * (3 * 2)', html: '<p>2 × 1 = 2.</p>' },
          { codigo: '4 * 6', html: '<p>3 × 2 = 6.</p>' },
          { codigo: '24', html: '<p>4 × 6 = 24. There were five calls: from <code>factorial(4)</code> down to <code>factorial(0)</code>.</p>' },
        ])}
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 250" role="img" aria-labelledby="x08d-t x08d-d">
            <title id="x08d-t">Call stack of sum([3, 5, 2])</title>
            <desc id="x08d-d">Four stacked calls, from bottom to top: sum([3, 5, 2]) waits for 3 plus the result above; sum([5, 2]) waits for 5 plus; sum([2]) waits for 2 plus; sum([]) returns 0. On the way back, the results come down: 0, 2, 7 and 10.</desc>
            <defs><marker id="x08d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa d-destaque" x="20" y="20" width="330" height="40" rx="6"/>
            <text class="d-codigo" x="36" y="45">sum([])</text>
            <text class="d-texto-2" x="334" y="45" text-anchor="end">base case: returns 0</text>
            <rect class="d-caixa" x="20" y="70" width="330" height="40" rx="6"/>
            <text class="d-codigo" x="36" y="95">sum([2])</text>
            <text class="d-texto-2" x="334" y="95" text-anchor="end">waits: 2 + ?</text>
            <rect class="d-caixa" x="20" y="120" width="330" height="40" rx="6"/>
            <text class="d-codigo" x="36" y="145">sum([5, 2])</text>
            <text class="d-texto-2" x="334" y="145" text-anchor="end">waits: 5 + ?</text>
            <rect class="d-caixa" x="20" y="170" width="330" height="40" rx="6"/>
            <text class="d-codigo" x="36" y="195">sum([3, 5, 2])</text>
            <text class="d-texto-2" x="334" y="195" text-anchor="end">waits: 3 + ?</text>
            <path class="d-seta" d="M380 190V36" marker-end="url(#x08d-p)"/>
            <text class="d-texto-2" x="392" y="120">the stack grows</text>
            <path class="d-seta" d="M500 36V190" marker-end="url(#x08d-p)"/>
            <text class="d-texto-2" x="512" y="44">0</text>
            <text class="d-texto-2" x="512" y="94">2 + 0 = 2</text>
            <text class="d-texto-2" x="512" y="144">5 + 2 = 7</text>
            <text class="d-texto-2" x="512" y="194">3 + 7 = 10</text>
            <text class="d-texto-2" x="20" y="238">Each box is a call waiting for the one above. With tail recursion, that wait does not exist.</text>
          </svg>
          <figcaption>The stack grows until the base case and then unwinds, handing back the results.</figcaption>
        </figure>`,

      aplicacoes: `
        <ul>
          <li><strong>Folders inside folders.</strong> Computing a folder's size means adding up its files and, for each
          subfolder, doing the same thing.</li>
          <li><strong>Tree structures.</strong> HTML pages, JSON files, menus with submenus and family trees are walked
          recursively.</li>
          <li><strong>Divide and conquer.</strong> Sorting algorithms such as merge sort split the list in half, sort each
          half recursively and merge them.</li>
          <li><strong>Servers on the BEAM.</strong> A process that handles requests is a function that waits for a
          message, responds and calls itself with tail recursion, forever. That is how GenServer, from Module 12, works
          underneath.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Forgetting the base case.</strong> The function calls itself without stopping.</li>
          <li><strong>Not getting closer to the base case.</strong> Calling <code>factorial(n)</code> instead of
          <code>factorial(n - 1)</code>.</li>
          <li><strong>An unreachable base case.</strong> A function that steps down by 2 from an odd number skips zero.
          That is the topic of the module challenge.</li>
          <li><strong>Clauses in the wrong order.</strong> Since the BEAM uses the first clause that matches, a general
          clause before the base case makes it unreachable:</li>
        </ul>
        ${codigo(`
          defmodule Broken do
            def factorial(n), do: n * factorial(n - 1)
            def factorial(0), do: 1
          end`, { lang: 'elixir', verificar: false })}
        <p>The compiler warns that the second clause will never be used (<em>this clause cannot match because a
        previous clause always matches</em>). Read the warnings: they point out defects before the program runs.</p>`,

      boasPraticas: `
        <ul>
          <li>Write the base case first, and check that every recursive call gets closer to it.</li>
          <li>Use guards, such as <code>when n &gt; 0</code>, to reject invalid input with a clear error.</li>
          <li>For long or never-ending loops, use tail recursion with an accumulator.</li>
          <li>Hide the accumulator function with <code>defp</code> and expose a simple function with
          <code>def</code>.</li>
          <li>In everyday code, prefer <code>Enum</code> functions when they express the intention; write recursion
          when the shape of the problem calls for it.</li>
        </ul>`,

      guiados: ['ex00-a08-e01', 'ex00-a08-e02', 'ex00-a08-e03'],
      independentes: ['ex00-a08-e04', 'ex00-a08-e05'],

      desafio: {
        exercicio: 'ex00-a08-d1',
        texto: '<p>Complete a recursive function that counts the elements of a list.</p>',
      },

      revisao: `
        <ul>
          <li>Recursion: a function that calls itself with a smaller problem.</li>
          <li>The base case answers directly; the recursive case gets closer to it.</li>
          <li>Lists are empty or <code>[head | tail]</code>; functions over lists follow that shape.</li>
          <li>Pending calls stay on the stack; without a reachable base case, recursion does not end.</li>
          <li>With tail recursion, the call is the last thing done, and the stack does not grow.</li>
        </ul>
        <details class="recordar"><summary>What are the two parts of every recursive function?</summary>
          <div><p>The base case, which answers without another call, and the recursive case, which calls the function
          with a smaller problem.</p></div></details>
        <details class="recordar"><summary>In <code>[head | tail] = [7, 8, 9]</code>, what are <code>head</code> and <code>tail</code>?</summary>
          <div><p><code>head</code> is 7 and <code>tail</code> is <code>[8, 9]</code>.</p></div></details>
        <details class="recordar"><summary>What makes a recursive call a "tail call"?</summary>
          <div><p>Being the last thing the function does, with no calculation left pending for later.</p></div></details>
        <p>This is the last lesson of Module 00. Next come the module challenge, which traces a recursion, and the
        assessment, with three questions about this lesson.</p>`,
    },
  }, [
    {
      id: 'ex00-a08-e01',
      tipo: 'multipla',
      conceito: 'Base case',
      dificuldade: 1,
      enunciado: '<p>In <code>Recursion.sum</code>, which clause is the base case?</p>',
      opcoes: [
        { texto: '<code>def sum([]), do: 0</code>', correta: true },
        { texto: '<code>def sum([head | tail]), do: head + sum(tail)</code>', feedback: 'That one calls itself: it is the recursive case.' },
        { texto: 'Both.', feedback: 'Only one answers without calling the function again.' },
        { texto: 'Neither: sum has no base case.', feedback: 'It does: the empty list.' },
      ],
      dicas: [
        'The base case answers without calling the function again.',
        'Which clause has no sum on the right-hand side?',
        'What is the sum of an empty list?',
      ],
      explicacao: '<p>The empty list has a sum of 0, with no further call. It is the base case, where every call eventually ends up.</p>',
    },
    {
      id: 'ex00-a08-e02',
      tipo: 'lacunas',
      conceito: 'Recursive calls',
      dificuldade: 2,
      enunciado: '<p>About <code>Recursion.factorial(3)</code>:</p>',
      formato: 'html',
      modelo: '<p>The result is {{0}}. Counting the first call and the call to <code>factorial(0)</code>, the function is called {{1}} times.</p>',
      lacunas: [
        { aceitas: ['6', 'six'] },
        { aceitas: ['4', 'four'] },
      ],
      dicas: [
        '3! = 3 × 2 × 1.',
        'The calls are factorial(3), factorial(2), ...',
        'Go down to factorial(0) and count.',
      ],
      explicacao: '<p>3 × 2 × 1 × 1 = 6, with the calls factorial(3), factorial(2), factorial(1) and factorial(0): four.</p>',
      verificacao: 'iex> Recursion.factorial(3)\n6',
    },
    {
      id: 'ex00-a08-e03',
      tipo: 'ordenar',
      conceito: 'Substitution',
      dificuldade: 2,
      enunciado: '<p>Order the evaluation of <code>Recursion.sum([4, 1])</code> by substitution, from the first line to the last.</p>',
      codigo: true,
      itens: [
        'Recursion.sum([4, 1])',
        '4 + Recursion.sum([1])',
        '4 + (1 + Recursion.sum([]))',
        '4 + (1 + 0)',
        '5',
      ],
      dicas: [
        'Start with the original call.',
        'Each step replaces a call to sum with the clause that matches.',
        'The base case, sum([]), becomes 0.',
      ],
      explicacao: '<p>The head keeps coming off the list until it is empty; then the additions happen on the way back: 1 + 0 = 1, and 4 + 1 = 5.</p>',
      verificacao: 'iex> Recursion.sum([4, 1])\n5',
    },
    {
      id: 'ex00-a08-e04',
      tipo: 'multipla',
      conceito: 'Debugging recursion',
      dificuldade: 4,
      enunciado: `<p>This function should compute powers, such as 2³ = 8:</p>
        ${AC.h.codigo(`
          defmodule Power do
            def power(_base, 0), do: 1
            def power(base, exp), do: base * power(base, exp)
          end`, { lang: 'elixir' })}
        <p>What happens with <code>Power.power(2, 3)</code>?</p>`,
      opcoes: [
        { texto: 'It never ends: exp stays 3 in every call, and the base case is never reached. The call should be power(base, exp - 1).', correta: true },
        { texto: 'It returns 8.', feedback: 'Follow the calls: power(2, 3) calls power(2, 3) again.' },
        { texto: 'It returns 1, because the base case comes first.', feedback: 'The base case only matches when exp is 0.' },
        { texto: 'The compiler rejects the module.', feedback: 'The code is valid; the mistake is one of logic.' },
      ],
      dicas: [
        'Write down the first two calls.',
        'What changes from one call to the next?',
        'Every recursive call has to get closer to the base case.',
      ],
      explicacao: '<p>Without decreasing <code>exp</code>, every call is the same as the previous one. Fixed to <code>base * power(base, exp - 1)</code>, the sequence is power(2, 3), power(2, 2), power(2, 1), power(2, 0), and the result is 2 × 2 × 2 × 1 = 8.</p>',
      verificacao: 'iex> defmodule PowerFixed do def power(_base, 0), do: 1; def power(base, exp), do: base * power(base, exp - 1) end\n\niex> PowerFixed.power(2, 3)\n8',
    },
    {
      id: 'ex00-a08-e05',
      tipo: 'lacunas',
      conceito: 'Tail recursion',
      dificuldade: 3,
      enunciado: '<p>Follow the accumulator of <code>TailSum.sum([2, 4, 6])</code>. The first private call is <code>sum([2, 4, 6], 0)</code>.</p>',
      formato: 'html',
      modelo: '<p>After the 2, the accumulator is {{0}}. After the 4, it is {{1}}. When the list is empty, the function returns {{2}}.</p>',
      lacunas: [
        { aceitas: ['2'] },
        { aceitas: ['6'] },
        { aceitas: ['12'] },
      ],
      dicas: [
        'Each call passes acc + head to the next one.',
        'sum([4, 6], 2), then sum([6], 6)...',
        'The base case returns the accumulator.',
      ],
      explicacao: '<p>sum([2, 4, 6], 0) → sum([4, 6], 2) → sum([6], 6) → sum([], 12) → 12. No addition is left pending: each call already carries the total so far.</p>',
      verificacao: 'iex> TailSum.sum([2, 4, 6])\n12',
    },
    {
      id: 'ex00-a08-d1',
      tipo: 'lacunas',
      conceito: 'Writing a recursion',
      dificuldade: 4,
      enunciado: '<p>Complete the <code>size</code> function, which counts the elements of a list. <code>MyList.size([7, 8, 9])</code> should give 3.</p>',
      formato: 'codigo',
      lang: 'elixir',
      modelo: 'defmodule MyList do\n  def size([]), do: {{0}}\n  def size([_head | tail]), do: {{1}} + size({{2}})\nend',
      lacunas: [
        { aceitas: ['0'], exato: true },
        { aceitas: ['1'], exato: true },
        { aceitas: ['tail'], exato: true },
      ],
      dicas: [
        'How many elements does the empty list have?',
        'Each head counts as one element; its value does not matter, which is why its name starts with an underscore.',
        'The rest of the count is the size of the tail.',
      ],
      explicacao: '<p>The empty list has size 0; a list with a head has 1 more than its tail. The underscore in <code>_head</code> signals that the value is not used. Elixir already ships this function: <code>length([7, 8, 9])</code>.</p>',
      verificacao: 'iex> defmodule MyList do def size([]), do: 0; def size([_head | tail]), do: 1 + size(tail) end\n\niex> MyList.size([7, 8, 9])\n3\niex> length([7, 8, 9])\n3',
    },
  ], 'en');
})(globalThis.AC);
