/*
 * Elixir Module 00 assessment: a bank of 24 questions (3 per lesson). Each
 * attempt draws 12, with at least one from each lesson. Questions with code
 * have "verificacao", which the tests run in Elixir.
 */
(function (AC) {
  'use strict';
  const { codigo } = AC.h.para('en');

  const q = (aula, dados) => Object.assign({ aula, dificuldade: 2 }, dados);

  AC.conteudos.en.avaliacoes.ex00 = {
    modulo: 'ex00',
    numQuestoes: 12,
    notaMinima: 70,
    banco: [
      q('ex00-a01', {
        id: 'ex00-q01', tipo: 'multipla', conceito: 'BEAM',
        enunciado: '<p>What does the BEAM run?</p>',
        opcoes: [
          { texto: 'The bytecode produced by the Elixir compiler.', correta: true },
          { texto: 'The .ex source code, line by line, with no compilation.' },
          { texto: 'Machine code produced by the C compiler.' },
          { texto: 'HTML pages.' },
        ],
        explicacao: '<p>Elixir is compiled to bytecode, and the BEAM, the virtual machine, runs that bytecode.</p>',
      }),
      q('ex00-a01', {
        id: 'ex00-q02', tipo: 'multipla', conceito: 'Division in Elixir',
        enunciado: `<p>What does IEx show?</p>${codigo('iex> div(9, 2)', { lang: 'iex' })}`,
        opcoes: [
          { texto: '<code>4</code>', correta: true },
          { texto: '<code>4.5</code>' },
          { texto: '<code>5</code>' },
          { texto: '<code>1</code>' },
        ],
        explicacao: '<p><code>div</code> does integer division: 9 divided by 2 is 4, remainder 1. <code>9 / 2</code> would give <code>4.5</code>.</p>',
        verificacao: 'iex> div(9, 2)\n4',
      }),
      q('ex00-a01', {
        id: 'ex00-q03', tipo: 'vf', conceito: 'Pipe and IEx',
        enunciado: '<p>Mark true or false.</p>',
        afirmacoes: [
          { texto: 'The <code>|&gt;</code> operator carries the result of one step into the next step.', valor: true },
          { texto: 'IEx permanently saves the code typed into it.', valor: false },
        ],
        explicacao: '<p>The pipe chains transformations. What you type in IEx is gone when you close it; code you want to keep goes in files.</p>',
      }),
      q('ex00-a02', {
        id: 'ex00-q04', tipo: 'multipla', conceito: 'Properties of algorithms',
        enunciado: '<p>An algorithm has the step "repeat forever: add 1 to the total". Which property does it break?</p>',
        opcoes: [
          { texto: 'Finiteness', correta: true },
          { texto: 'Input' },
          { texto: 'Output' },
          { texto: 'Effectiveness' },
        ],
        explicacao: '<p>An algorithm must finish after a finite number of steps.</p>',
      }),
      q('ex00-a02', {
        id: 'ex00-q05', tipo: 'multipla', conceito: 'Flowchart symbols',
        enunciado: '<p>In a flowchart, what does the parallelogram stand for?</p>',
        opcoes: [
          { texto: 'Data input or output.', correta: true },
          { texto: 'A decision.' },
          { texto: 'The start and the end.' },
          { texto: 'A processing step.' },
        ],
        explicacao: '<p>Parallelogram: input or output. Diamond: decision. Oval: start and end. Rectangle: processing.</p>',
      }),
      q('ex00-a02', {
        id: 'ex00-q06', tipo: 'lacunas', conceito: 'Desk check', formato: 'html',
        enunciado: '<p>Fill in the blanks.</p>',
        modelo: '<p>In the desk check of <code>largest_value</code> with <code>[6, 1, 9]</code>, the final value of <code>largest</code> is {{0}}, and the step <code>largest ← n</code> runs {{1}} time(s) inside the repetitions.</p>',
        lacunas: [
          { aceitas: ['9', 'nine'] },
          { aceitas: ['1', 'one', 'once'] },
        ],
        explicacao: '<p>largest starts at 6. 1 is not larger. 9 is: largest becomes 9, the only change.</p>',
        verificacao: 'iex> Enum.max([6, 1, 9])\n9',
      }),
      q('ex00-a03', {
        id: 'ex00-q07', tipo: 'multipla', conceito: 'Precedence',
        enunciado: `<p>What is the result?</p>${codigo('iex> true or false and false', { lang: 'iex' })}`,
        opcoes: [
          { texto: '<code>true</code>', correta: true },
          { texto: '<code>false</code>' },
          { texto: 'A syntax error.' },
          { texto: '<code>nil</code>' },
        ],
        explicacao: '<p><code>and</code> comes before <code>or</code>: the expression is <code>true or (false and false)</code>, which is <code>true</code>.</p>',
        verificacao: 'iex> true or false and false\ntrue',
      }),
      q('ex00-a03', {
        id: 'ex00-q08', tipo: 'lacunas', conceito: 'Truth table', formato: 'html',
        enunciado: '<p>Fill in the blanks.</p>',
        modelo: '<p><code>not true</code> is {{0}}. <code>false or false</code> is {{1}}. <code>true and true</code> is {{2}}.</p>',
        lacunas: [
          { aceitas: ['false'], opcoes: ['true', 'false'] },
          { aceitas: ['false'], opcoes: ['true', 'false'] },
          { aceitas: ['true'], opcoes: ['true', 'false'] },
        ],
        explicacao: '<p><code>false</code>, <code>false</code> and <code>true</code>.</p>',
        verificacao: 'iex> not true\nfalse\niex> false or false\nfalse\niex> true and true\ntrue',
      }),
      q('ex00-a03', {
        id: 'ex00-q09', tipo: 'vf', conceito: 'Logic in Elixir',
        enunciado: '<p>Mark true or false.</p>',
        afirmacoes: [
          { texto: '<code>not (a or b)</code> is equivalent to <code>not a and not b</code>.', valor: true },
          { texto: 'In Elixir, <code>=</code> compares two values and returns true or false.', valor: false },
        ],
        explicacao: '<p>The first is one of De Morgan\'s laws. In Elixir, <code>=</code> is the match operator; comparison is <code>==</code>.</p>',
      }),
      q('ex00-a04', {
        id: 'ex00-q10', tipo: 'multipla', conceito: 'Binding',
        enunciado: `<p>What is the value of <code>y</code> at the end?</p>${codigo(`
          iex> x = 3
          iex> y = x
          iex> x = 4
          iex> y`, { lang: 'iex' })}`,
        opcoes: [
          { texto: '<code>3</code>', correta: true },
          { texto: '<code>4</code>' },
          { texto: '<code>7</code>' },
          { texto: 'An error, because x was rebound.' },
        ],
        explicacao: '<p>Rebinding <code>x</code> does not change the value <code>y</code> points to.</p>',
        verificacao: 'iex> x = 3\n3\niex> y = x\n3\niex> x = 4\n4\niex> y\n3',
      }),
      q('ex00-a04', {
        id: 'ex00-q11', tipo: 'multipla', conceito: 'Types and money',
        enunciado: '<p>What is the recommended way to store the price $19.90?</p>',
        opcoes: [
          { texto: 'The integer 1990, in cents.', correta: true },
          { texto: 'The float 19.9.' },
          { texto: 'The text "19.90".' },
          { texto: 'The atom :price.' },
        ],
        explicacao: '<p>Floats are not exact, and text cannot be used in arithmetic. Integer cents are exact.</p>',
      }),
      q('ex00-a04', {
        id: 'ex00-q12', tipo: 'lacunas', conceito: 'Number operations', formato: 'html',
        enunciado: '<p>Fill in what IEx shows.</p>',
        modelo: '<p><code>rem(10, 3)</code> shows {{0}}. <code>10 / 2</code> shows {{1}}.</p>',
        lacunas: [
          { aceitas: ['1'] },
          { aceitas: ['5.0'] },
        ],
        explicacao: '<p>The remainder of 10 by 3 is 1. The <code>/</code> operator always returns a float: <code>5.0</code>.</p>',
        verificacao: 'iex> rem(10, 3)\n1\niex> 10 / 2\n5.0',
      }),
      q('ex00-a05', {
        id: 'ex00-q13', tipo: 'multipla', conceito: 'filter',
        enunciado: `<p>What does IEx show?</p>${codigo('iex> Enum.filter([1, 2, 3, 4], fn x -> x > 2 end)', { lang: 'iex' })}`,
        opcoes: [
          { texto: '<code>[3, 4]</code>', correta: true },
          { texto: '<code>[1, 2]</code>' },
          { texto: '<code>[false, false, true, true]</code>' },
          { texto: '<code>7</code>' },
        ],
        explicacao: '<p><code>filter</code> keeps the elements for which the function returns <code>true</code>: 3 and 4.</p>',
        verificacao: 'iex> Enum.filter([1, 2, 3, 4], fn x -> x > 2 end)\n[3, 4]',
      }),
      q('ex00-a05', {
        id: 'ex00-q14', tipo: 'lacunas', conceito: 'reduce', formato: 'html',
        enunciado: '<p>Fill in the blank.</p>',
        modelo: '<p><code>Enum.reduce([2, 3, 4], 0, fn x, acc -&gt; acc + x end)</code> returns {{0}}.</p>',
        lacunas: [
          { aceitas: ['9', 'nine'] },
        ],
        explicacao: '<p>The accumulator goes through 0, 2, 5 and 9.</p>',
        verificacao: 'iex> Enum.reduce([2, 3, 4], 0, fn x, acc -> acc + x end)\n9',
      }),
      q('ex00-a05', {
        id: 'ex00-q15', tipo: 'vf', conceito: 'Control structures',
        enunciado: '<p>Mark true or false.</p>',
        afirmacoes: [
          { texto: 'Sequence, decision and repetition are enough to write any algorithm.', valor: true },
          { texto: '<code>Enum.each</code> is the right way to compute a sum in Elixir.', valor: false },
        ],
        explicacao: '<p>That is the Böhm–Jacopini result. <code>Enum.each</code> is for side effects; to add things up, use <code>Enum.sum</code> or <code>Enum.reduce</code>.</p>',
      }),
      q('ex00-a06', {
        id: 'ex00-q16', tipo: 'multipla', conceito: 'Paradigms',
        enunciado: '<p>In which paradigm is a program a sequence of commands that change state through assignments?</p>',
        opcoes: [
          { texto: 'Imperative', correta: true },
          { texto: 'Functional' },
          { texto: 'Declarative' },
          { texto: 'Logic' },
        ],
        explicacao: '<p>State changed through assignments is the hallmark of the imperative paradigm.</p>',
      }),
      q('ex00-a06', {
        id: 'ex00-q17', tipo: 'multipla', conceito: 'Shared mutable state',
        enunciado: `<p>What does this Python program print?</p>${codigo(`
          a = [1]
          b = a
          b.append(2)
          print(a)`, { lang: 'python' })}`,
        opcoes: [
          { texto: '<code>[1, 2]</code>', correta: true },
          { texto: '<code>[1]</code>' },
          { texto: '<code>[2]</code>' },
          { texto: 'An error.' },
        ],
        explicacao: '<p><code>a</code> and <code>b</code> are two names for the same mutable list.</p>',
      }),
      q('ex00-a06', {
        id: 'ex00-q18', tipo: 'vf', conceito: 'Objects and immutability',
        enunciado: '<p>Mark true or false.</p>',
        afirmacoes: [
          { texto: 'In object orientation, an object bundles state and methods.', valor: true },
          { texto: 'In Elixir, <code>Account.deposit(acc, 50)</code> changes the balance stored in <code>acc</code>.', valor: false },
        ],
        explicacao: '<p>The function returns a new map; <code>acc</code> does not change.</p>',
      }),
      q('ex00-a07', {
        id: 'ex00-q19', tipo: 'multipla', conceito: 'Pure functions',
        enunciado: '<p>Which of these expressions calls only pure code?</p>',
        opcoes: [
          { texto: '<code>String.upcase("ana")</code>', correta: true },
          { texto: '<code>IO.puts("ana")</code>' },
          { texto: '<code>DateTime.utc_now()</code>' },
          { texto: '<code>:rand.uniform(10)</code>' },
        ],
        explicacao: '<p><code>String.upcase</code> always returns the same text for the same input and changes nothing. The others write to the screen, read the clock or draw a random number.</p>',
      }),
      q('ex00-a07', {
        id: 'ex00-q20', tipo: 'lacunas', conceito: 'Pipe', formato: 'html',
        enunciado: '<p>Fill in the blank.</p>',
        modelo: '<p><code>[1, 2, 3] |&gt; Enum.map(fn x -&gt; x * x end) |&gt; Enum.sum()</code> returns {{0}}.</p>',
        lacunas: [
          { aceitas: ['14', 'fourteen'] },
        ],
        explicacao: '<p>The squares are 1, 4 and 9, which add up to 14.</p>',
        verificacao: 'iex> [1, 2, 3] |> Enum.map(fn x -> x * x end) |> Enum.sum()\n14',
      }),
      q('ex00-a07', {
        id: 'ex00-q21', tipo: 'vf', conceito: 'Functional programming',
        enunciado: '<p>Mark true or false.</p>',
        afirmacoes: [
          { texto: '<code>x |&gt; f(a)</code> is the same as <code>f(x, a)</code>.', valor: true },
          { texto: 'A function that reads the clock is pure, as long as it prints nothing.', valor: false },
        ],
        explicacao: '<p>The pipe passes the value as the first argument. Reading the clock makes the result change for the same inputs.</p>',
      }),
      q('ex00-a08', {
        id: 'ex00-q22', tipo: 'multipla', conceito: 'Base case',
        enunciado: '<p>What happens to a recursive function whose base case is never reached?</p>',
        opcoes: [
          { texto: 'It never finishes: calls pile up until memory runs out.', correta: true },
          { texto: 'It returns zero.' },
          { texto: 'The compiler always rejects the code.' },
          { texto: 'It runs only once.' },
        ],
        explicacao: '<p>Without a reachable base case, the recursion does not stop. In general, the compiler has no way to notice.</p>',
      }),
      q('ex00-a08', {
        id: 'ex00-q23', tipo: 'lacunas', conceito: 'Recursion', formato: 'html',
        enunciado: '<p>Using the <code>Recursion</code> module from lesson 8, fill in the blanks.</p>',
        modelo: '<p><code>Recursion.factorial(4)</code> returns {{0}}. <code>Recursion.sum([])</code> returns {{1}}.</p>',
        lacunas: [
          { aceitas: ['24'] },
          { aceitas: ['0'] },
        ],
        explicacao: '<p>4 × 3 × 2 × 1 = 24. The empty list is the base case of <code>sum</code> and returns 0.</p>',
        verificacao: 'iex> Recursion.factorial(4)\n24\niex> Recursion.sum([])\n0',
      }),
      q('ex00-a08', {
        id: 'ex00-q24', tipo: 'ordenar', conceito: 'Substitution', codigo: true,
        enunciado: '<p>Put the evaluation of <code>factorial(2)</code> by substitution in order.</p>',
        itens: ['factorial(2)', '2 * factorial(1)', '2 * (1 * factorial(0))', '2 * (1 * 1)', '2'],
        explicacao: '<p>The calls go down to the base case, <code>factorial(0)</code> = 1, and the multiplications happen on the way back.</p>',
        verificacao: 'iex> Recursion.factorial(2)\n2',
      }),
    ],
  };
})(globalThis.AC);
