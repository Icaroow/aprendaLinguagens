/* Elixir, Module 00, lesson 7 — Functional programming: immutability and pure functions */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, passos } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'ex00-a07',
    modulo: 'ex00',
    numero: 7,
    titulo: 'Functional programming: immutability and pure functions',
    minutos: 35,
    referencias: [
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, ch. 3 (<cite>Immutability</cite>) and ch. 5 (<cite>Anonymous Functions</cite>)',
      '<cite>Designing Elixir Systems with OTP</cite>, James Edward Gray II and Bruce A. Tate, ch. 4 (<cite>Build a Functional Core</cite>)',
      '<cite>Elixir: do zero à concorrência</cite> (in Portuguese), Tiago Davi, ch. 1 (section 1.1, on the functional paradigm)',
      '<cite>Elixir Succinctly</cite>, Emanuele DelBono, ch. 1 (<cite>The Language</cite>)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Explain what functional programming is and where it comes from.</li>
          <li>Define immutability, pure functions and side effects, and recognize each one in code.</li>
          <li>Use functions as values: store them, pass them as arguments and apply them to collections.</li>
          <li>Compose transformations with the pipe operator and separate the pure core from the edges with effects.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a04">Lesson 4</a> (binding), <a href="#aula-ex00-a05">lesson 5</a>
        (<code>Enum</code> and anonymous functions) and <a href="#aula-ex00-a06">lesson 6</a> (shared state).</p>`,

      introducao: `
        <p>A calculator is reliable in a very particular way: 2 + 3 gives 5 today, tomorrow and ten years from now, on
        any calculator, no matter what you calculated before. It remembers nothing and depends on nothing besides the
        numbers you type.</p>
        <p>Now think of "pick a random number", "read the time" or "send a message". Every time you do them, the
        result is different, or something changes in the world. These operations are necessary, but they are harder
        to test and to understand.</p>
        <p>Functional programming is the idea of writing most of a program like the calculator, and keeping operations
        of the second kind at the edges, few and clearly marked. Elixir was designed for this.</p>`,

      teoria: `
        <p>${t('programacao-funcional', 'Functional programming')} builds programs out of functions that receive
        values and return values, like functions in mathematics. Its roots are in Alonzo Church's lambda calculus,
        from the 1930s. The first language to follow the idea was Lisp, by John McCarthy, in 1958. Then came ML,
        Haskell and Erlang, created at Ericsson in 1986 for telephone switches that could not stop. Elixir, created by
        José Valim and released in 2012, runs on the same machine as Erlang.</p>
        <p>Four ideas hold the paradigm up:</p>
        <ul>
          <li><strong>${t('imutabilidade', 'Immutability')}:</strong> once created, a value never changes. To
          "change" something, you create a new value.</li>
          <li><strong>${t('funcao-pura', 'Pure function')}:</strong> given the same inputs, it always returns the same
          result, and it has no ${t('efeito-colateral', 'side effects')}: it does not write to the screen, does not
          save files, does not alter anything outside itself, and does not read anything that can change, such as the
          clock.</li>
          <li><strong>${t('transparencia-referencial', 'Referential transparency')}:</strong> as a consequence, a call
          to a pure function can be replaced with its result without changing the program. If <code>double(4)</code>
          is 8, wherever <code>double(4)</code> is written you can read 8.</li>
          <li><strong>Functions as values:</strong> a function can be stored under a name, passed as an argument or
          returned by another function. A ${t('funcao-de-ordem-superior', 'higher-order function')} is one that
          receives or returns functions, such as <code>Enum.map</code>.</li>
        </ul>
        <p>No useful program is made only of pure functions: at some point it has to read input and show output. The
        functional proposal is to isolate those effects in a thin layer, at the edges, and keep the rest pure.</p>`,

      tecnica: `
        <p><strong>Immutability.</strong> Elixir functions never alter what they receive; they return something
        new.</p>
        ${codigo(`
          iex> list = [1, 2, 3]
          [1, 2, 3]
          iex> List.delete(list, 2)
          [1, 3]
          iex> list
          [1, 2, 3]
          iex> name = "ana"
          "ana"
          iex> String.upcase(name)
          "ANA"
          iex> name
          "ana"`, { lang: 'iex' })}
        <p><strong>Functions as values.</strong> An anonymous function can be bound to a name. To call it, you put a
        dot before the parentheses:</p>
        ${codigo(`
          iex> double = fn x -> x * 2 end
          #Function<42.3316493/1 in :erl_eval.expr/6>
          iex> double.(4)
          8
          iex> Enum.map([1, 2, 3], double)
          [2, 4, 6]`, { lang: 'iex' })}
        <p>IEx shows the function as <code>#Function&lt;...&gt;</code>: it is a value like any other, which is why it
        can be passed to <code>Enum.map</code>.</p>
        <p><strong>Named pure functions</strong> live in modules. This one computes a discount in cents:</p>
        ${codigo(`
          defmodule Pricing do
            def apply_discount(price_in_cents, percent) do
              price_in_cents - div(price_in_cents * percent, 100)
            end
          end`, { lang: 'elixir' })}
        ${codigo(`
          iex> Pricing.apply_discount(20000, 10)
          18000
          iex> Pricing.apply_discount(20000, 10)
          18000`, { lang: 'iex' })}
        <p>Same inputs, same result, nothing altered. These operations, on the other hand, have effects or depend on
        the outside world, and are not pure:</p>
        ${codigo(`
          IO.puts("Order confirmed")
          DateTime.utc_now()
          :rand.uniform(6)`, { lang: 'elixir' })}
        <p>The first writes to the screen; the second returns a different time on every call; the third, a random
        number between 1 and 6.</p>
        <p><strong>Composition with the ${t('operador-pipe', 'pipe operator')}.</strong> <code>x |&gt; f(a)</code> is
        the same as <code>f(x, a)</code>: the value on the left goes in as the first argument of the function on the
        right. Without the pipe, calls nest and read from the inside out:</p>
        ${codigo(`
          iex> String.split(String.downcase(String.trim("  Ana Maria  ")), " ")
          ["ana", "maria"]
          iex> "  Ana Maria  " |> String.trim() |> String.downcase() |> String.split(" ")
          ["ana", "maria"]`, { lang: 'iex' })}
        <p>Both lines do the same thing. The second reads in the order the stages happen.</p>`,

      exemplos: `
        <p><strong>Functional core, imperative shell.</strong> A greeting that depends on the time of day. The version
        below is pure, because it receives the hour as an argument:</p>
        ${codigo(`
          defmodule Greeting do
            def for_hour(name, hour) do
              if hour < 12, do: "Good morning, #{name}", else: "Good afternoon, #{name}"
            end
          end`, { lang: 'elixir' })}
        ${codigo(`
          iex> Greeting.for_hour("Ana", 9)
          "Good morning, Ana"
          iex> Greeting.for_hour("Ana", 15)
          "Good afternoon, Ana"`, { lang: 'iex' })}
        <p>Reading the real time happens at the edge of the program, in a single place:
        <code>Greeting.for_hour("Ana", DateTime.utc_now().hour)</code>. The core can be tested with any hour, without
        waiting for the clock to get there. This organization, called functional core and imperative shell, is the
        subject of chapter 4 of <cite>Designing Elixir Systems with OTP</cite> and the basis of the Elixir Academy
        architecture.</p>

        <p><strong>Higher-order functions.</strong> <code>Enum.map</code>, <code>Enum.filter</code> and
        <code>Enum.reduce</code> receive functions. That separates "how to walk through" (which <code>Enum</code>
        already knows) from "what to do with each element" (which you write):</p>
        ${codigo(`
          iex> Enum.filter(["Ana", "Bruno", "Eva"], fn name -> String.length(name) <= 3 end)
          ["Ana", "Eva"]`, { lang: 'iex' })}`,

      interno: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 230" role="img" aria-labelledby="x07d-t x07d-d">
            <title id="x07d-t">A pure function and a function with effects</title>
            <desc id="x07d-d">Above, a pure function: only the arguments go in and only the result comes out. Below, a function with effects: besides the arguments and the result, it exchanges information with the outside world, such as the screen, the clock, files and the network.</desc>
            <defs><marker id="x07d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <text class="d-texto d-forte" x="20" y="24">pure function</text>
            <rect class="d-caixa" x="20" y="40" width="130" height="44" rx="6"/>
            <text class="d-texto" x="85" y="67" text-anchor="middle">arguments</text>
            <rect class="d-caixa d-destaque" x="255" y="40" width="130" height="44" rx="6"/>
            <text class="d-texto" x="320" y="67" text-anchor="middle">function</text>
            <rect class="d-caixa" x="490" y="40" width="130" height="44" rx="6"/>
            <text class="d-texto" x="555" y="67" text-anchor="middle">result</text>
            <path class="d-seta" d="M150 62H253" marker-end="url(#x07d-p)"/>
            <path class="d-seta" d="M385 62H488" marker-end="url(#x07d-p)"/>
            <text class="d-texto d-forte" x="20" y="124">function with effects</text>
            <rect class="d-caixa" x="20" y="140" width="130" height="44" rx="6"/>
            <text class="d-texto" x="85" y="167" text-anchor="middle">arguments</text>
            <rect class="d-caixa d-destaque" x="255" y="140" width="130" height="44" rx="6"/>
            <text class="d-texto" x="320" y="167" text-anchor="middle">function</text>
            <rect class="d-caixa" x="490" y="140" width="130" height="44" rx="6"/>
            <text class="d-texto" x="555" y="167" text-anchor="middle">result</text>
            <path class="d-seta" d="M150 162H253" marker-end="url(#x07d-p)"/>
            <path class="d-seta" d="M385 162H488" marker-end="url(#x07d-p)"/>
            <path class="d-seta" d="M320 184V212" marker-end="url(#x07d-p)" marker-start="url(#x07d-p)"/>
            <text class="d-texto-2" x="335" y="222">outside world: screen, clock, files, network</text>
          </svg>
          <figcaption>Everything a pure function does fits in its input and its output. A function with effects has one more channel, which tests have to simulate.</figcaption>
        </figure>
        <p>The pipe is not magic: the compiler rewrites each stage as an ordinary call, taking the value on the left
        into the first argument. Follow the evaluation, stage by stage:</p>
        ${passos('"  Ana Maria  " |> String.trim() |> String.downcase() |> String.split(" ")', [
          { codigo: '"  Ana Maria  " |> String.trim() |> String.downcase() |> String.split(" ")', html: '<p>The starting value goes onto the belt.</p>' },
          { codigo: '"Ana Maria" |> String.downcase() |> String.split(" ")', html: '<p><code>String.trim("  Ana Maria  ")</code> returned a new string, without the spaces at the ends. The original did not change.</p>' },
          { codigo: '"ana maria" |> String.split(" ")', html: '<p><code>String.downcase("Ana Maria")</code> returned another new string.</p>' },
          { codigo: '["ana", "maria"]', html: '<p><code>String.split("ana maria", " ")</code> returned a list. Each stage depended only on the value it received: that is why the result is always the same.</p>' },
        ])}
        <p><strong>Creating new values does not mean copying everything.</strong> Adding an element to the front of a
        list, with <code>[new | list]</code>, reuses the whole old list without copying it:</p>
        ${codigo(`
          iex> list = [2, 3]
          [2, 3]
          iex> [1 | list]
          [1, 2, 3]`, { lang: 'iex' })}
        <p>The new list is one extra element pointing to the old one. Since the old one never changes, this sharing is
        safe. The BEAM uses the same idea in maps and other structures, and Module 05 shows what each operation
        costs.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Spreadsheets.</strong> A spreadsheet formula is a pure function of the cells it reads: that is why
          the spreadsheet can recalculate everything at any moment.</li>
          <li><strong>Testing.</strong> Pure functions are tested with nothing but inputs and expected outputs, no
          database, network or clock.</li>
          <li><strong>Caching.</strong> The result of a pure function can be stored and reused safely
          (memoization).</li>
          <li><strong>Concurrency.</strong> Immutable data can be read by thousands of processes at once, without
          locks. That is what lets Erlang and Elixir serve millions of connections in messaging systems.</li>
          <li><strong>Web interfaces.</strong> React describes each screen as a function of the data, and Phoenix
          LiveView, in Module 15, follows a similar idea.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Thinking functional programming forbids effects.</strong> It isolates them at the edges; it does
          not eliminate them.</li>
          <li><strong>Calling a function pure when it reads the time or a global setting.</strong> If the result can
          change with the same inputs, it is not pure.</li>
          <li><strong>Expecting a function to alter its argument.</strong> <code>String.upcase(name)</code> does not
          change <code>name</code>; you have to use the result.</li>
          <li><strong>Forgetting the dot when calling an anonymous function.</strong> <code>double(4)</code> looks for a
          named function called <code>double</code>, which does not exist:</li>
        </ul>
        ${codigo(`
          iex> double = fn x -> x * 2 end
          #Function<42.3316493/1 in :erl_eval.expr/6>
          iex> double(4)
          ** (CompileError) undefined function double/1 (there is no such import)`, { lang: 'iex' })}
        <p>The exact message varies a little between Elixir versions, but it always mentions <code>undefined function
        double/1</code>. The right form is <code>double.(4)</code>.</p>
        <ul>
          <li><strong>Huge pipelines.</strong> Ten stages on one line are hard to read; give names to intermediate
          functions.</li>
        </ul>`,

      boasPraticas: `
        <ul>
          <li>Functional core, imperative shell: calculations and rules in pure functions; reading, writing and the
          clock at the edges.</li>
          <li>Pass whatever changes, such as the time or a random number, as an argument instead of fetching it inside
          the function.</li>
          <li>Small functions, with names that say what they compute.</li>
          <li>Start a pipeline with the data, not with a function call.</li>
          <li>Prefer named functions to long anonymous ones: they can be tested and documented.</li>
        </ul>`,

      guiados: ['ex00-a07-e01', 'ex00-a07-e02', 'ex00-a07-e03'],
      independentes: ['ex00-a07-e04', 'ex00-a07-e05'],

      desafio: {
        exercicio: 'ex00-a07-d1',
        texto: '<p>Find the impurity hidden in a function and choose the refactoring that makes it testable.</p>',
      },

      revisao: `
        <ul>
          <li>Immutability: values never change; changing means creating a new value.</li>
          <li>Pure function: same inputs, same result, no side effects.</li>
          <li>Referential transparency: a pure call can be replaced with its result.</li>
          <li>Functions are values; higher-order functions receive or return functions.</li>
          <li><code>x |&gt; f(a)</code> is <code>f(x, a)</code>; a pure core, effects at the edges.</li>
        </ul>
        <details class="recordar"><summary>What are the two conditions for a function to be pure?</summary>
          <div><p>It always returns the same result for the same inputs, and it has no side effects.</p></div></details>
        <details class="recordar"><summary>How do you call an anonymous function stored in <code>double</code>?</summary>
          <div><p>With a dot: <code>double.(4)</code>.</p></div></details>
        <details class="recordar"><summary>What does <code>[1 | list]</code> do to the old list?</summary>
          <div><p>Nothing: it reuses it entirely, without copying, as the rest of the new list.</p></div></details>
        <p>The Module 00 assessment has three questions about this lesson.</p>`,
    },
  }, [
    {
      id: 'ex00-a07-e01',
      tipo: 'vf',
      conceito: 'Pure functions',
      dificuldade: 1,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'A pure function always returns the same result for the same inputs.', valor: true, explicacao: 'It is one of the two conditions.' },
        { texto: 'A function that writes to the screen can be pure, as long as it always returns the same value.', valor: false, explicacao: 'Writing to the screen is a side effect.' },
        { texto: 'In Elixir, a function can be passed as an argument to another.', valor: true, explicacao: 'Functions are values, as in Enum.map(list, double).' },
        { texto: 'Functional programming forbids any side effect in the program.', valor: false, explicacao: 'It isolates effects at the edges.' },
      ],
      dicas: [
        'A pure function has two conditions: a predictable result and no effects.',
        'Does writing to the screen change something outside the function?',
        'Two statements are true.',
      ],
      explicacao: '<p>True, false, true, false.</p>',
    },
    {
      id: 'ex00-a07-e02',
      tipo: 'multipla',
      conceito: 'Recognizing pure functions',
      dificuldade: 2,
      enunciado: '<p>Which of these functions is pure?</p>',
      opcoes: [
        { texto: 'One that receives two prices in cents and returns their sum.', correta: true },
        { texto: 'One that returns today\'s date.', feedback: 'The result changes every day, with the same inputs (none).' },
        { texto: 'One that saves an order to a file.', feedback: 'Saving to a file is a side effect.' },
        { texto: 'One that returns a random number between 1 and 6.', feedback: 'The result changes on every call.' },
      ],
      dicas: [
        'Call each function twice with the same inputs: is the result the same?',
        'Does it touch anything outside itself?',
        'Only one passes both tests.',
      ],
      explicacao: '<p>Adding two values depends only on the inputs and alters nothing. The date, the random number and saving to a file depend on or alter the outside world.</p>',
    },
    {
      id: 'ex00-a07-e03',
      tipo: 'lacunas',
      conceito: 'Functions as values',
      dificuldade: 2,
      enunciado: `<p>After <code>double = fn x -&gt; x * 2 end</code>, fill in what IEx shows.</p>`,
      formato: 'html',
      modelo: '<p><code>double.(5)</code> shows {{0}}. <code>Enum.map([1, 2], double)</code> shows {{1}}.</p>',
      lacunas: [
        { aceitas: ['10'] },
        { aceitas: ['[2, 4]', '[2,4]'] },
      ],
      dicas: [
        'double doubles the number it receives.',
        'Enum.map applies double to each element.',
        'The result of map is a list.',
      ],
      explicacao: '<p><code>double.(5)</code> is 10. <code>Enum.map([1, 2], double)</code> applies the function to each element: <code>[2, 4]</code>.</p>',
      verificacao: 'iex> double = fn x -> x * 2 end\n#Function<0.0/1 in :erl_eval.expr/6>\niex> double.(5)\n10\niex> Enum.map([1, 2], double)\n[2, 4]',
    },
    {
      id: 'ex00-a07-e04',
      tipo: 'multipla',
      conceito: 'Immutability',
      dificuldade: 3,
      enunciado: `<p>What does the last line show?</p>
        ${AC.h.codigo(`
          iex> name = "bia"
          iex> String.capitalize(name)
          iex> name`, { lang: 'iex' })}`,
      opcoes: [
        { texto: '<code>"bia"</code>', correta: true },
        { texto: '<code>"Bia"</code>', feedback: 'String.capitalize returned "Bia", but nobody kept the result. name does not change.' },
        { texto: '<code>nil</code>', feedback: 'name is still bound to the original string.' },
        { texto: 'An error, because name was altered.', feedback: 'Nothing was altered: values are immutable.' },
      ],
      dicas: [
        'Does String.capitalize alter the string it receives?',
        'Was the result of the second line bound to any name?',
        'Values in Elixir never change.',
      ],
      explicacao: '<p>The second line returns a new string, <code>"Bia"</code>, which is thrown away. <code>name</code> is still <code>"bia"</code>.</p>',
      verificacao: 'iex> name = "bia"\n"bia"\niex> String.capitalize(name)\n"Bia"\niex> name\n"bia"',
    },
    {
      id: 'ex00-a07-e05',
      tipo: 'ordenar',
      conceito: 'Composition with the pipe',
      dificuldade: 3,
      enunciado: '<p>Order the lines so that the pipeline turns the string <code>"10,9,2"</code> into the list <code>[2, 9, 10]</code>.</p>',
      codigo: true,
      itens: [
        '"10,9,2"',
        '|> String.split(",")',
        '|> Enum.map(fn s -> String.to_integer(s) end)',
        '|> Enum.sort()',
      ],
      dicas: [
        'A pipeline starts with the data.',
        'To convert each number, you first have to separate them.',
        'Sorting strings and sorting numbers give different results: "10" comes before "2" in alphabetical order.',
      ],
      explicacao: '<p>Split, convert and only then sort. If sorting came before converting, the strings would be in alphabetical order, <code>["10", "2", "9"]</code>, and the result would be <code>[10, 2, 9]</code>.</p>',
      verificacao: 'iex> "10,9,2" |> String.split(",") |> Enum.map(fn s -> String.to_integer(s) end) |> Enum.sort()\n[2, 9, 10]\niex> "10,9,2" |> String.split(",") |> Enum.sort() |> Enum.map(fn s -> String.to_integer(s) end)\n[10, 2, 9]',
    },
    {
      id: 'ex00-a07-d1',
      tipo: 'multipla',
      conceito: 'Functional core',
      dificuldade: 5,
      enunciado: `<p>This function should give free shipping on weekends:</p>
        ${AC.h.codigo(`
          defmodule Shipping do
            def cost(total_in_cents) do
              weekday = Date.day_of_week(Date.utc_today())
              if weekday >= 6, do: 0, else: div(total_in_cents, 10)
            end
          end`, { lang: 'elixir' })}
        <p>The test for the weekend rule only passes on Saturdays and Sundays. What is the best refactoring?</p>`,
      opcoes: [
        { texto: 'Receive the day of the week as an argument, cost(total_in_cents, weekday), and read today\'s date only at the edge, where the function is called.', correta: true },
        { texto: 'Only run the tests on weekends.', feedback: 'The test would still depend on the calendar, and weekdays would go untested.' },
        { texto: 'Replace Date.utc_today() with DateTime.utc_now().', feedback: 'It still reads the clock inside the function: same problem.' },
        { texto: 'Delete the weekend test.', feedback: 'The rule would go unchecked.' },
      ],
      dicas: [
        'With the same inputs, does the function always give the same result?',
        'What does it read from the outside world?',
        'Remember Greeting.for_hour.',
      ],
      explicacao: '<p>The function reads the date, so it is not pure and depends on the day the test runs. Receiving the day as an argument makes it pure: <code>Shipping.cost(5000, 6)</code> is always 0, and <code>Shipping.cost(5000, 2)</code> is always 500, on any day. The real date is read only once, at the edge.</p>',
      verificacao: 'iex> Date.day_of_week(~D[2026-11-28])\n6\niex> if 6 >= 6, do: 0, else: div(5000, 10)\n0\niex> if 2 >= 6, do: 0, else: div(5000, 10)\n500',
    },
  ], 'en');
})(globalThis.AC);
