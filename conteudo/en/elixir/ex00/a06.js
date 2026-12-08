/* Elixir, Module 00, lesson 6 — Paradigms: imperative and object-oriented */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, saida } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'ex00-a06',
    modulo: 'ex00',
    numero: 6,
    titulo: 'Paradigms: imperative and object-oriented',
    minutos: 30,
    referencias: [
      'Robert W. Floyd, <cite>The Paradigms of Programming</cite>, Communications of the ACM, vol. 22, no. 8, 1979 (1978 Turing Award lecture)',
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, ch. 1, section <cite>Programming Should Be About Transforming Data</cite>',
      '<cite>Designing Elixir Systems with OTP</cite>, James Edward Gray II and Bruce A. Tate, ch. 1 (<cite>Build Your Project in Layers</cite>)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Explain what a programming paradigm is.</li>
          <li>Describe the imperative paradigm: state, assignment and commands in sequence.</li>
          <li>Describe object orientation: classes, objects, methods and encapsulation.</li>
          <li>Recognize the problem of shared mutable state and how Elixir avoids it.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a04">Lesson 4</a> (assignment and binding) and <a href="#aula-ex00-a05">lesson 5</a>
        (loops and <code>Enum</code>).</p>`,

      introducao: `
        <p>There are two ways to order a cake. In the first, you give the recipe step by step: "take the bowl, add
        three eggs, beat them, add the flour...". In the second, you describe the result: "I want a carrot cake with
        chocolate frosting, for ten people", and whoever knows how decides how to make it.</p>
        <p>Both get to the cake, but they think differently. In programming, these ways of thinking are called
        paradigms. Each language favors one or more of them, and knowing which one is Elixir's explains why its code
        looks so different from what you see in other languages.</p>`,

      teoria: `
        <p>A ${t('paradigma', 'programming paradigm')} is a style of organizing your thinking and your code: what the
        basic unit of a program is and how the parts communicate. The term was brought into computing by Robert
        Floyd, in his 1978 Turing Award lecture.</p>
        <p><strong>${t('programacao-imperativa', 'Imperative programming')}.</strong> The program is a sequence of
        commands that change the ${t('estado', 'state')}: the set of values stored in memory at a given moment. The
        central tool is assignment, which replaces the value of a variable. It is the style closest to how the CPU
        works, and C's style. When commands are grouped into procedures (functions that do something), it is called
        procedural programming.</p>
        <p><strong>Object-oriented programming (OOP).</strong> The program is a set of ${t('objeto-oo', 'objects')},
        each bundling data (its state) with behavior (methods) that works on that data. A <strong>class</strong> is
        the template objects are made from. ${t('encapsulamento', 'Encapsulation')} hides an object's internal
        details behind its methods. There is also inheritance (one class reusing another) and polymorphism
        (different objects answering the same message each in their own way). The idea was born with Simula 67, in
        Norway, and took shape in Alan Kay's Smalltalk in the 1970s; today it dominates in Java, C#, Python and
        Ruby.</p>
        <p><strong>${t('programacao-declarativa', 'Declarative programming')}.</strong> Instead of saying how to do
        something, you say what you want: SQL is the classic example (<code>SELECT name FROM students WHERE grade &gt;
        7</code> does not say how to search). Functional programming, the topic of the next lesson, belongs to this
        family.</p>
        <p>Many languages are <strong>multi-paradigm</strong>: Python and JavaScript allow all three styles. Elixir is
        functional, and it has no classes and no objects whose state changes.</p>`,

      tecnica: `
        <p>The same idea, a bank account that receives a deposit, in OOP with Python:</p>
        ${codigo(`
          class BankAccount:
              def __init__(self, owner, balance):
                  self.owner = owner
                  self.balance = balance

              def deposit(self, amount):
                  self.balance = self.balance + amount


          account = BankAccount("Ana", 100)
          account.deposit(50)
          print(account.balance)`, { lang: 'python', titulo: 'Python' })}
        ${saida('150')}
        <p>The <code>account</code> object holds the balance, and the <code>deposit</code> method alters it: after
        the call, the same object has a balance of 150. The state lives inside the object and changes over time.</p>
        <p>In Elixir, data and functions are kept apart. The account is a value (a map, covered in Module 02), and the
        function receives one account and returns another:</p>
        ${codigo(`
          defmodule Account do
            def deposit(account, amount) do
              %{account | balance: account.balance + amount}
            end
          end`, { lang: 'elixir', titulo: 'Elixir' })}
        ${codigo(`
          iex> account = %{owner: "Ana", balance: 100}
          %{balance: 100, owner: "Ana"}
          iex> Account.deposit(account, 50)
          %{balance: 150, owner: "Ana"}
          iex> account
          %{balance: 100, owner: "Ana"}`, { lang: 'iex' })}
        <p><code>%{account | balance: ...}</code> creates a new map, identical to the old one except for the balance.
        The original <code>account</code> still has 100. If the program wants to carry on with the new account, it
        binds a name to the result: <code>account = Account.deposit(account, 50)</code>.</p>
        ${nota('curiosidade', `<p>Elixir has no objects, but it has processes: isolated entities that hold state and
        talk by exchanging messages. Some people argue that this is closer to Alan Kay's original idea of objects than
        many object-oriented languages are. Processes are the topic of Module 11.</p>`)}`,

      exemplos: `
        <p><strong>Applying a 10% discount to a list of prices, in three styles.</strong> The prices are in cents, as
        lesson 4 recommends.</p>
        <p>Imperative: go through the positions of the list and overwrite each one.</p>
        ${codigo(`
          FOR i FROM 0 TO length(prices) - 1 DO
            prices[i] ← prices[i] * 9 / 10
          END FOR`, { lang: 'pseudo' })}
        <p>Object-oriented: each product is an object with an <code>apply_discount</code> method that changes its own
        price; a loop calls the method on every product.</p>
        <p>Functional: describe the new list in terms of the old one.</p>
        ${codigo(`
          iex> Enum.map([1000, 2500, 400], fn cents -> div(cents * 9, 10) end)
          [900, 2250, 360]`, { lang: 'iex' })}
        <p>In the first two, the old list no longer exists. In the third, it is still available, and the new one is a
        different value.</p>

        <p><strong>The shared-state problem.</strong> In Python, lists are mutable, and two names can point to the same
        list:</p>
        ${codigo(`
          original = [1, 2, 3]
          copy = original
          copy.append(4)
          print(original)`, { lang: 'python', titulo: 'Python' })}
        ${saida('[1, 2, 3, 4]')}
        <p>Whoever touched <code>copy</code> changed <code>original</code> without noticing. In large programs, this
        kind of action at a distance is one of the hardest sources of bugs to track down. In Elixir, it cannot
        happen:</p>
        ${codigo(`
          iex> original = [1, 2, 3]
          [1, 2, 3]
          iex> copy = original ++ [4]
          [1, 2, 3, 4]
          iex> original
          [1, 2, 3]`, { lang: 'iex' })}`,

      interno: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 250" role="img" aria-labelledby="x06d-t x06d-d">
            <title id="x06d-t">Mutable object and immutable value</title>
            <desc id="x06d-d">On the left, object orientation: two names, account and other, point to the same object, whose balance is overwritten from 100 to 150; both see the change. On the right, Elixir: account points to the map with a balance of 100; the deposit creates a second map with a balance of 150, pointed to by new_account; the first one stays the same.</desc>
            <defs><marker id="x06d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <text class="d-texto d-forte" x="20" y="26">mutable object (Python)</text>
            <rect class="d-caixa d-destaque" x="20" y="60" width="100" height="36" rx="6"/>
            <text class="d-codigo" x="70" y="83" text-anchor="middle">account</text>
            <rect class="d-caixa d-destaque" x="20" y="150" width="100" height="36" rx="6"/>
            <text class="d-codigo" x="70" y="173" text-anchor="middle">other</text>
            <rect class="d-caixa" x="170" y="92" width="120" height="62" rx="6"/>
            <text class="d-codigo" x="230" y="118" text-anchor="middle">balance:</text>
            <text class="d-codigo" x="230" y="140" text-anchor="middle">100 → 150</text>
            <path class="d-seta" d="M120 78L168 108" marker-end="url(#x06d-p)"/>
            <path class="d-seta" d="M120 168L168 140" marker-end="url(#x06d-p)"/>
            <text class="d-texto-2" x="230" y="210" text-anchor="middle">both names see the 150</text>
            <line class="d-guia" x1="320" y1="20" x2="320" y2="230"/>
            <text class="d-texto d-forte" x="345" y="26">immutable value (Elixir)</text>
            <rect class="d-caixa d-destaque" x="345" y="60" width="120" height="36" rx="6"/>
            <text class="d-codigo" x="405" y="83" text-anchor="middle">account</text>
            <rect class="d-caixa d-destaque" x="345" y="150" width="120" height="36" rx="6"/>
            <text class="d-codigo" x="405" y="173" text-anchor="middle">new_account</text>
            <rect class="d-caixa" x="510" y="56" width="110" height="44" rx="6"/>
            <text class="d-codigo" x="565" y="83" text-anchor="middle">balance: 100</text>
            <rect class="d-caixa" x="510" y="146" width="110" height="44" rx="6"/>
            <text class="d-codigo" x="565" y="173" text-anchor="middle">balance: 150</text>
            <path class="d-seta" d="M465 78H508" marker-end="url(#x06d-p)"/>
            <path class="d-seta" d="M465 168H508" marker-end="url(#x06d-p)"/>
            <text class="d-texto-2" x="485" y="215" text-anchor="middle">two values; the old one never changes</text>
          </svg>
          <figcaption>In OOP, changing the object changes what every name sees. In Elixir, a change is always a new value.</figcaption>
        </figure>
        <p>Creating a new value for every change sounds expensive, but the BEAM does not copy everything: the parts
        that did not change are shared between the old value and the new one. Since nothing changes, sharing is safe.
        It is the same reason thousands of processes can read the same data at once without locks, as you will see in
        Module 11.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Imperative.</strong> Operating systems, drivers and firmware, written in C, where fine control of
          memory matters.</li>
          <li><strong>Object-oriented.</strong> Enterprise systems in Java and C#, graphical interfaces, games.</li>
          <li><strong>Declarative and functional.</strong> SQL queries, data processing, concurrent systems in Elixir
          and Erlang, web interfaces with React, which treats each screen as a function of the data.</li>
          <li><strong>Multi-paradigm in everyday code.</strong> In Python, it is common to see classes living alongside
          <code>map</code>, <code>filter</code> and list comprehensions.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Thinking a paradigm is syntax.</strong> You can write imperative code in almost any language; a
          paradigm is a way of thinking.</li>
          <li><strong>Thinking OOP means classes.</strong> JavaScript, for instance, does object orientation with
          prototypes.</li>
          <li><strong>Looking for the "best" paradigm.</strong> Each one fits certain problems better.</li>
          <li><strong>Bringing the habit of altering values into Elixir.</strong> It is the source of the
          <code>Enum.each</code> mistake from lesson 5.</li>
          <li><strong>Thinking functional code has no state.</strong> It does: the state just is not hidden and does
          not change behind your back; it is passed in and returned explicitly.</li>
        </ul>`,

      boasPraticas: `
        <ul>
          <li>In Elixir, think about the data first and then about the functions that transform it.</li>
          <li>Prefer functions that receive everything they need and return a result, rather than depending on
          something stored elsewhere.</li>
          <li>In object-oriented languages, prefer objects that do not change (value objects) when possible.</li>
          <li>When two parts of a program need the same data, be wary of anything either of them can alter.</li>
        </ul>`,

      guiados: ['ex00-a06-e01', 'ex00-a06-e02', 'ex00-a06-e03'],
      independentes: ['ex00-a06-e04', 'ex00-a06-e05'],

      desafio: {
        exercicio: 'ex00-a06-d1',
        texto: '<p>Analyze a real shared-state bug and choose the fix that eliminates it for good.</p>',
      },

      revisao: `
        <ul>
          <li>A paradigm is a style of organizing your thinking and your code.</li>
          <li>Imperative: commands that change state through assignments.</li>
          <li>Object-oriented: objects bundle state and methods; classes are templates; encapsulation hides details.</li>
          <li>Declarative: say what you want, not how. Functional programming belongs to this family.</li>
          <li>Shared mutable state causes action at a distance; Elixir avoids it because nothing changes.</li>
        </ul>
        <details class="recordar"><summary>What is state, in an imperative program?</summary>
          <div><p>The set of values stored in memory at a given moment, which the commands keep altering.</p></div></details>
        <details class="recordar"><summary>After <code>Account.deposit(account, 50)</code>, why does <code>account</code> still have a balance of 100?</summary>
          <div><p>Because the function returns a new map; the original does not change.</p></div></details>
        <details class="recordar"><summary>What is encapsulation?</summary>
          <div><p>Hiding an object's internal details behind its methods.</p></div></details>
        <p>The Module 00 assessment has three questions about this lesson.</p>`,
    },
  }, [
    {
      id: 'ex00-a06-e01',
      tipo: 'multipla',
      conceito: 'Paradigms',
      dificuldade: 1,
      enunciado: '<p>What is a programming paradigm?</p>',
      opcoes: [
        { texto: 'A style of organizing your thinking and your code, such as imperative, object-oriented or functional.', correta: true },
        { texto: 'A programming language.', feedback: 'A language may favor one or several paradigms, but it is not one.' },
        { texto: 'A set of rules for writing in a language.', feedback: 'That is syntax.' },
        { texto: 'A program that translates code.', feedback: 'That is a compiler or interpreter.' },
      ],
      dicas: [
        'Think "way of thinking", not "tool".',
        'Python allows several of them.',
        'Imperative, object-oriented and functional are examples.',
      ],
      explicacao: '<p>A paradigm is the way a program is organized: what its basic unit is and how the parts communicate.</p>',
    },
    {
      id: 'ex00-a06-e02',
      tipo: 'lacunas',
      conceito: 'Recognizing paradigms',
      dificuldade: 2,
      enunciado: '<p>Name the paradigm behind each description.</p>',
      formato: 'html',
      modelo: `<p>A loop changes the value of a counter on every pass: {{0}}.</p>
        <p>A car stores its speed, and the accelerate method increases it: {{1}}.</p>
        <p>A new list is created by applying a function to each element, without altering the original: {{2}}.</p>`,
      lacunas: [
        { aceitas: ['imperative'], opcoes: ['imperative', 'object-oriented', 'functional'] },
        { aceitas: ['object-oriented'], opcoes: ['imperative', 'object-oriented', 'functional'] },
        { aceitas: ['functional'], opcoes: ['imperative', 'object-oriented', 'functional'] },
      ],
      dicas: [
        'Changing a value by assignment is the hallmark of imperative code.',
        'Data and methods together in one object point to OOP.',
        'Transforming without altering is functional.',
      ],
      explicacao: '<p>Imperative, object-oriented and functional.</p>',
    },
    {
      id: 'ex00-a06-e03',
      tipo: 'vf',
      conceito: 'Object orientation',
      dificuldade: 2,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'A class is a template from which objects are created.', valor: true, explicacao: 'Each object is an instance of the class.' },
        { texto: 'Encapsulation means hiding an object\'s internal details behind its methods.', valor: true, explicacao: 'Users of the object only know its methods.' },
        { texto: 'Elixir has classes, like Java.', valor: false, explicacao: 'Elixir has modules with functions, and data kept separate.' },
        { texto: 'Python lets you program in more than one paradigm.', valor: true, explicacao: 'It is a multi-paradigm language.' },
      ],
      dicas: [
        'Reread the Theoretical foundations.',
        'In Elixir, the account was a map and the deposit a function in a module.',
        'Only one statement is false.',
      ],
      explicacao: '<p>True, true, false, true.</p>',
    },
    {
      id: 'ex00-a06-e04',
      tipo: 'multipla',
      conceito: 'Shared mutable state',
      dificuldade: 3,
      enunciado: `<p>What does this Python program print?</p>
        ${AC.h.codigo(`
          prices = [10, 20]
          cart = prices
          cart.append(30)
          print(prices)`, { lang: 'python' })}`,
      opcoes: [
        { texto: '<code>[10, 20, 30]</code>', correta: true },
        { texto: '<code>[10, 20]</code>', feedback: 'cart and prices are two names for the same list. Changing one changes "the other".' },
        { texto: '<code>[30]</code>', feedback: 'append adds to the end; it does not erase what was there.' },
        { texto: 'An error, because cart is not a list.', feedback: 'cart points to the same list as prices.' },
      ],
      dicas: [
        'cart = prices does not copy the list.',
        'How many lists exist in memory?',
        'Compare with the original and copy example.',
      ],
      explicacao: '<p>There is only one list, with two names. <code>cart.append(30)</code> alters it, and <code>prices</code> sees the change: <code>[10, 20, 30]</code>.</p>',
    },
    {
      id: 'ex00-a06-e05',
      tipo: 'multipla',
      conceito: 'Immutability',
      dificuldade: 4,
      enunciado: `<p>With the lesson's <code>Account</code> module already defined, what does the last line show?</p>
        ${AC.h.codigo(`
          iex> acc = %{owner: "Bia", balance: 40}
          iex> Account.deposit(acc, 10)
          iex> Account.deposit(acc, 5)`, { lang: 'iex' })}`,
      opcoes: [
        { texto: '<code>%{balance: 45, owner: "Bia"}</code>', correta: true },
        { texto: '<code>%{balance: 55, owner: "Bia"}</code>', feedback: 'The first deposit returned a new map that nobody kept. acc still has a balance of 40.' },
        { texto: '<code>%{balance: 40, owner: "Bia"}</code>', feedback: 'deposit returns a new map with the added balance; what does not change is acc.' },
        { texto: 'An error, because acc has already been used.', feedback: 'A value can be used as many times as needed.' },
      ],
      dicas: [
        'Was the result of the second line bound to any name?',
        'acc still points to the map with a balance of 40.',
        '40 + 5.',
      ],
      explicacao: '<p>The result of the first deposit was not kept, and <code>acc</code> does not change. The second deposit starts from 40: balance 45. To chain them, you would need <code>acc = Account.deposit(acc, 10)</code>.</p>',
      verificacao: 'iex> acc = %{owner: "Bia", balance: 40}\n%{balance: 40, owner: "Bia"}\niex> Account.deposit(acc, 10)\n%{balance: 50, owner: "Bia"}\niex> Account.deposit(acc, 5)\n%{balance: 45, owner: "Bia"}',
    },
    {
      id: 'ex00-a06-d1',
      tipo: 'multipla',
      conceito: 'Analyzing shared state',
      dificuldade: 4,
      enunciado: `<p>In an online store written in Java, the cart screen and the receipt screen receive the same <code>Order</code> object. A coupon discount, applied by the cart screen, alters the object's total. Sometimes the customer reloads the cart, the coupon is applied again, and the receipt shows a double discount.</p>
        <p>Which change eliminates this whole class of bug, not just this case?</p>`,
      opcoes: [
        { texto: 'Make the discount return a new order without altering the original; each screen decides which value to use.', correta: true },
        { texto: 'Add a comment in the code telling people not to apply the coupon twice.', feedback: 'Comments prevent nothing. The bug comes back with the next change.' },
        { texto: 'Store a "coupon already applied" flag inside the object.', feedback: 'It fixes this case, but the object is still mutable and shared: another method can cause the same problem.' },
        { texto: 'Reload the receipt every time the cart changes.', feedback: 'The receipt would still see the already-altered total.' },
      ],
      dicas: [
        'The cause is one alterable object used by two parts of the program.',
        'Which option removes the possibility of alteration?',
        'Think of Elixir\'s Account.deposit.',
      ],
      explicacao: '<p>The bug comes from shared mutable state. When applying a discount produces a new value, applying it twice to the original gives the same result, and no screen alters what the other sees. That is Elixir\'s default behavior.</p>',
    },
  ], 'en');
})(globalThis.AC);
