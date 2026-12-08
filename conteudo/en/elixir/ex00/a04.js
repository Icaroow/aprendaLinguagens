/* Elixir, Module 00, lesson 4 — Variables, values and types */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'ex00-a04',
    modulo: 'ex00',
    numero: 4,
    titulo: 'Variables, values and types',
    minutos: 30,
    referencias: [
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, ch. 4 (<cite>Elixir Basics</cite>) and ch. 9 (<cite>An Aside—What Are Types?</cite>)',
      '<cite>Elixir in Action</cite>, 2nd ed., Saša Jurić, ch. 2 (<cite>Building blocks</cite>)',
      '<cite>Elixir: do zero à concorrência</cite> (in Portuguese), Tiago Davi, ch. 2 (section 2.3, an introduction to types)',
      'Official Elixir guide, <cite>Getting Started</cite>, section <cite>Basic types</cite>',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Tell values, types and names apart.</li>
          <li>Understand the difference between assignment in imperative languages and name binding in Elixir.</li>
          <li>Recognize the basic types: integer, float, boolean, atom, string and list.</li>
          <li>Explain what it means for Elixir to be dynamically and strongly typed, and why that prevents silent mistakes.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a03">Lesson 3</a>, for boolean values, and <a href="#aula-ex00-a01">lesson 1</a>, for
        IEx.</p>`,

      introducao: `
        <p>There are two common pictures used to explain what a variable is.</p>
        <p>In the first, a variable is a <strong>labeled box</strong>. The box "age" holds the number 30. On your
        birthday, you open the box, take out the 30 and put in a 31. The box is the same; its contents changed.
        This is how C, Java and most imperative languages work.</p>
        <p>In the second, the value is the object, and the name is a <strong>label stuck onto it</strong>. The 30
        exists; you stick the label "age" onto it. On your birthday, a 31 appears, and you move the label onto it.
        The 30 did not change: it is still 30 for anyone still looking at it. This is how Elixir works.</p>
        <p>The difference sounds philosophical, but it has huge consequences, which will show up throughout the whole
        track. This lesson starts with them.</p>`,

      teoria: `
        <p>A <strong>value</strong> is a concrete piece of data: <code>30</code>, <code>3.5</code>,
        <code>"Ana"</code>, <code>true</code>. Every value has a ${t('tipo-de-dado', 'type')}, which says what values
        are possible and which operations make sense: you can add two integers, but you cannot divide one string by
        another.</p>
        <p>A ${t('variavel', 'variable')} is a name that refers to a value. In imperative languages, it is a place in
        memory whose contents can be replaced: that is <strong>assignment</strong>. In Elixir, values never change
        once created, and what exists instead is ${t('vinculacao', 'binding')}: tying a name to a value. Tying the
        same name to another value later is allowed, and is called rebinding.</p>
        <p>Languages differ on two questions about types:</p>
        <ul>
          <li><strong>When are types checked?</strong> With static typing, as in C and Java, the type of each variable
          is fixed in the code and checked by the compiler. With ${t('tipagem-dinamica', 'dynamic typing')}, as in
          Elixir, Python and JavaScript, the type belongs to the value, and the same name can refer to values of
          different types over the life of the program.</li>
          <li><strong>Does the language convert types on its own?</strong> With strong typing, as in Elixir and
          Python, it refuses: adding a string to a number is an error. With weak typing, it converts silently: in
          JavaScript, <code>"1" + 1</code> gives the string <code>"11"</code>.</li>
        </ul>
        <p>Elixir is dynamic and strong. And since version 1.17, from 2024, the compiler uses a type system that
        catches some mistakes at compile time, without you having to declare any types. That work keeps moving
        forward with every release.</p>`,

      tecnica: `
        <p>Binding a name to a value uses <code>=</code>. Notice that adding 1 does not change the bound value:</p>
        ${codigo(`
          iex> age = 30
          30
          iex> age + 1
          31
          iex> age
          30
          iex> age = age + 1
          31
          iex> age
          31`, { lang: 'iex' })}
        <p>On the fourth line, <code>age + 1</code> computes a new value, 31, and the name <code>age</code> now
        refers to it. The 30 was not altered. Here is the proof: anyone who already had the old value still has
        it.</p>
        ${codigo(`
          iex> x = 10
          10
          iex> y = x
          10
          iex> x = 20
          20
          iex> y
          10`, { lang: 'iex' })}
        <p>The basic types, and the functions that ask about a value's type:</p>
        <div class="tabela-rolavel"><table>
          <caption>Elixir's basic types</caption>
          <thead><tr><th scope="col">Type</th><th scope="col">Examples</th><th scope="col">What it is for</th></tr></thead>
          <tbody>
            <tr><th scope="row">Integer</th><td><code>42</code>, <code>-7</code>, <code>1_000_000</code></td><td>Counts, quantities, money in cents. It has no size limit.</td></tr>
            <tr><th scope="row">${t('ponto-flutuante', 'Float')}</th><td><code>3.5</code>, <code>-0.25</code></td><td>Measurements with a decimal part, like 1.75 meters.</td></tr>
            <tr><th scope="row">Boolean</th><td><code>true</code>, <code>false</code></td><td>Answers to yes-or-no questions.</td></tr>
            <tr><th scope="row">${t('atomo', 'Atom')}</th><td><code>:ok</code>, <code>:error</code></td><td>Constants whose name is their value; widely used to signal outcomes.</td></tr>
            <tr><th scope="row">String</th><td><code>"Ana"</code></td><td>Text in double quotes, in UTF-8.</td></tr>
            <tr><th scope="row">List</th><td><code>[1, 2, 3]</code></td><td>Several values in order.</td></tr>
          </tbody>
        </table></div>
        ${codigo(`
          iex> is_integer(30)
          true
          iex> is_float(3.5)
          true
          iex> is_binary("Ana")
          true
          iex> is_atom(:ok)
          true
          iex> is_list([1, 2, 3])
          true
          iex> is_atom(true)
          true`, { lang: 'iex' })}
        <p>Two curiosities in that session. Strings are checked with <code>is_binary</code>, because in Elixir a
        string is a sequence of bytes (a binary), a Module 02 topic. And <code>true</code> is an atom: booleans are
        simply the atoms <code>:true</code> and <code>:false</code>.</p>
        <p><strong>Strong typing in practice.</strong> Elixir does not guess conversions; you ask for them:</p>
        ${codigo(`
          iex> "1" + 1
          ** (ArithmeticError) bad argument in arithmetic expression
          iex> String.to_integer("1") + 1
          2
          iex> "Age: " <> Integer.to_string(30)
          "Age: 30"
          iex> name = "Ana"
          "Ana"
          iex> "Hello, #{name}!"
          "Hello, Ana!"`, { lang: 'iex' })}
        <p><code>&lt;&gt;</code> joins two strings. The last line uses interpolation: whatever is inside
        <code>#{...}</code> is computed and inserted into the string.</p>`,

      exemplos: `
        <p><strong>Division: three different operations.</strong></p>
        ${codigo(`
          iex> 10 / 4
          2.5
          iex> div(10, 4)
          2
          iex> rem(10, 4)
          2`, { lang: 'iex' })}
        <p><code>/</code> always gives a float; <code>div</code> gives the integer quotient; <code>rem</code> gives
        the remainder. Choosing the right operation is choosing the type of the result.</p>

        <p><strong>Floats are not exact.</strong></p>
        ${codigo(`
          iex> 0.1 + 0.2
          0.30000000000000004
          iex> 0.1 + 0.2 == 0.3
          false`, { lang: 'iex' })}
        <p>This is not a flaw in Elixir: it happens in almost every language, because floats are stored in binary,
        and 0.1 has no exact representation in binary, just as 1/3 has none in decimal. C Module 8 and Module 02 of
        this track explain why. The practical consequence comes next.</p>

        <p><strong>Money in cents.</strong> Monetary amounts are stored as integers, in cents:</p>
        ${codigo(`
          iex> price_in_cents = 1990
          1990
          iex> price_in_cents * 3
          5970`, { lang: 'iex' })}
        <p>$19.90 times 3 is $59.70, with no rounding error at all. When displaying, you divide by 100. Real projects
        also use the <code>Decimal</code> library.</p>`,

      interno: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 220" role="img" aria-labelledby="x04d-t x04d-d">
            <title id="x04d-t">Names bound to values</title>
            <desc id="x04d-d">Before: the name age points to the value 30. After age = age + 1: a new value, 31, was created, and the name age now points to it. The value 30 is unchanged, with no name pointing to it.</desc>
            <defs><marker id="x04d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <text class="d-texto d-forte" x="20" y="28">before</text>
            <rect class="d-caixa d-destaque" x="20" y="60" width="90" height="40" rx="6"/>
            <text class="d-codigo" x="65" y="85" text-anchor="middle">age</text>
            <rect class="d-caixa" x="170" y="60" width="90" height="40" rx="6"/>
            <text class="d-codigo" x="215" y="85" text-anchor="middle">30</text>
            <path class="d-seta" d="M110 80H168" marker-end="url(#x04d-p)"/>
            <line class="d-guia" x1="300" y1="20" x2="300" y2="200"/>
            <text class="d-texto d-forte" x="340" y="28">after age = age + 1</text>
            <rect class="d-caixa d-destaque" x="340" y="130" width="90" height="40" rx="6"/>
            <text class="d-codigo" x="385" y="155" text-anchor="middle">age</text>
            <rect class="d-caixa" x="500" y="60" width="90" height="40" rx="6"/>
            <text class="d-codigo" x="545" y="85" text-anchor="middle">30</text>
            <rect class="d-caixa" x="500" y="130" width="90" height="40" rx="6"/>
            <text class="d-codigo" x="545" y="155" text-anchor="middle">31</text>
            <path class="d-seta" d="M430 150H498" marker-end="url(#x04d-p)"/>
            <text class="d-texto-2" x="545" y="122" text-anchor="middle">new value</text>
            <text class="d-texto-2" x="545" y="195" text-anchor="middle">the 30 did not change</text>
          </svg>
          <figcaption>Rebinding a name does not alter values: it creates a new value and moves the label.</figcaption>
        </figure>
        <p>When no name refers to a value anymore, like the 30 on the right, the virtual machine reclaims that space
        on its own, in a process called garbage collection, covered in Module 10. You never have to free memory by
        hand in Elixir.</p>
        <p>Compare with C: <code>int age = 30;</code> reserves a slot in memory for an integer, and
        <code>age = age + 1;</code> writes 31 over the 30, in the same place. Anyone holding a pointer to that place
        would see the value change under their feet. In Elixir, that never happens to any value, which is why
        different parts of a program can share data without fear.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Forms.</strong> Everything that arrives from a web form is text, even the age. Converting to the
          right type on input prevents mistakes in the rest of the program.</li>
          <li><strong>Financial systems.</strong> Money in integer cents or in <code>Decimal</code>, never in
          floats.</li>
          <li><strong>Outcomes as atoms.</strong> Elixir functions usually return <code>{:ok, value}</code> or
          <code>{:error, reason}</code>; the atom says what happened. That is the topic of Module 07.</li>
          <li><strong>Shared data.</strong> Since nothing changes, the same value can be read by thousands of
          processes at once with no risk, the basis of concurrency in Module 11.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Confusing <code>"1"</code> with <code>1</code>.</strong> One is text, the other a number.</li>
          <li><strong>Thinking <code>age + 1</code> changes <code>age</code>.</strong> It only computes a new value.</li>
          <li><strong>Using floats for money.</strong> Cents get lost to rounding.</li>
          <li><strong>Expecting an integer from <code>/</code>.</strong> For the integer quotient, use <code>div</code>.</li>
          <li><strong>Joining text and a number with <code>&lt;&gt;</code>.</strong> Convert the number or use interpolation.</li>
          <li><strong>Names that say nothing.</strong> <code>x</code>, <code>a1</code> and <code>temp</code> make the
          reader guess.</li>
        </ul>`,

      boasPraticas: `
        <ul>
          <li>Names in <code>snake_case</code> (lowercase words separated by underscores), which is Elixir's
          convention: <code>price_in_cents</code>, <code>user_name</code>.</li>
          <li>Convert data at the edge: as soon as it arrives from outside (a form, a file), turn it into the right
          types; inside the program, work only with those.</li>
          <li>Money in cents or with <code>Decimal</code>.</li>
          <li>When the type matters, check it with the <code>is_*</code> functions or, later on, with pattern
          matching.</li>
          <li>Prefer a new name over rebinding the same name many times; the code becomes easier to follow.</li>
        </ul>`,

      guiados: ['ex00-a04-e01', 'ex00-a04-e02', 'ex00-a04-e03'],
      independentes: ['ex00-a04-e04', 'ex00-a04-e05'],

      desafio: {
        exercicio: 'ex00-a04-d1',
        texto: '<p>Follow a sequence of bindings and say where each label points at the end.</p>',
      },

      revisao: `
        <ul>
          <li>A value is the data; a type says what it can be and what can be done with it; a variable is a name for a value.</li>
          <li>In Elixir, values never change; rebinding a name makes it point to another value.</li>
          <li>Elixir is dynamic (the type belongs to the value) and strong (it does not convert types on its own).</li>
          <li><code>/</code> gives a float; <code>div</code> and <code>rem</code> give the integer quotient and remainder.</li>
          <li>Floats are not exact; money goes in integer cents.</li>
        </ul>
        <details class="recordar"><summary>After <code>x = 10</code>, <code>y = x</code> and <code>x = 20</code>, what is <code>y</code>?</summary>
          <div><p>10. Rebinding <code>x</code> does not touch the value <code>y</code> points to.</p></div></details>
        <details class="recordar"><summary>What is the difference between dynamic typing and weak typing?</summary>
          <div><p>Dynamic means the type belongs to the value and is checked while the program runs. Weak means the
          language converts types on its own. Elixir is dynamic, but strong.</p></div></details>
        <details class="recordar"><summary>Why is <code>0.1 + 0.2 == 0.3</code> false?</summary>
          <div><p>Because 0.1 and 0.2 have no exact representation in binary; their sum ends up slightly above 0.3.</p></div></details>
        <p>The Module 00 assessment has three questions about this lesson.</p>`,
    },
  }, [
    {
      id: 'ex00-a04-e01',
      tipo: 'multipla',
      conceito: 'Data types',
      dificuldade: 1,
      enunciado: '<p>What is the type of the value <code>"42"</code> in Elixir?</p>',
      opcoes: [
        { texto: 'String', correta: true },
        { texto: 'Integer', feedback: 'The quotation marks make it text. The integer would be 42, with no quotes.' },
        { texto: 'Float', feedback: 'There is no decimal part, and it is not a number at all: it is text.' },
        { texto: 'Atom', feedback: 'Atoms start with a colon, like :ok.' },
      ],
      dicas: [
        'Look at the quotation marks.',
        'Anything in double quotes is...',
        'is_binary("42") returns true.',
      ],
      explicacao: '<p>In double quotes, it is a string. To turn it into a number, you have to convert it: <code>String.to_integer("42")</code>.</p>',
      verificacao: 'iex> is_binary("42")\ntrue\niex> String.to_integer("42")\n42',
    },
    {
      id: 'ex00-a04-e02',
      tipo: 'lacunas',
      conceito: 'Integer division and remainder',
      dificuldade: 1,
      enunciado: '<p>Fill in what IEx shows.</p>',
      formato: 'html',
      modelo: '<p><code>div(17, 5)</code> shows {{0}}. <code>rem(17, 5)</code> shows {{1}}. <code>17 / 5</code> shows {{2}}.</p>',
      lacunas: [
        { aceitas: ['3'] },
        { aceitas: ['2'] },
        { aceitas: ['3.4'] },
      ],
      dicas: [
        '17 divided by 5: how many whole times does 5 fit into 17?',
        'The remainder is what is left after taking away 5 three times.',
        '/ always returns a float, written with a point: 3.4.',
      ],
      explicacao: '<p>5 fits into 17 three times (quotient 3) with 2 left over (remainder 2). With <code>/</code>, the result is the float <code>3.4</code>.</p>',
      verificacao: 'iex> div(17, 5)\n3\niex> rem(17, 5)\n2\niex> 17 / 5\n3.4',
    },
    {
      id: 'ex00-a04-e03',
      tipo: 'vf',
      conceito: 'Binding and types',
      dificuldade: 2,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'After <code>x = 1</code>, <code>y = x</code> and <code>x = 2</code>, the value of <code>y</code> is 1.', valor: true, explicacao: 'y still points to the 1.' },
        { texto: '<code>is_atom(:error)</code> returns <code>true</code>.', valor: true, explicacao: ':error is an atom.' },
        { texto: '<code>1 + 1.0</code> gives <code>2.0</code>.', valor: true, explicacao: 'An integer with a float gives a float; both are numbers.' },
        { texto: 'In an addition, Elixir converts <code>"5"</code> into 5 automatically.', valor: false, explicacao: 'Typing is strong: "5" + 1 is an error.' },
      ],
      dicas: [
        'Rebinding one name does not change other names.',
        'Adding an integer to a float is allowed; adding text to a number is not.',
        'Only one statement is false.',
      ],
      explicacao: '<p>True, true, true, false.</p>',
      verificacao: 'iex> x = 1\n1\niex> y = x\n1\niex> x = 2\n2\niex> y\n1\niex> is_atom(:error)\ntrue\niex> 1 + 1.0\n2.0',
    },
    {
      id: 'ex00-a04-e04',
      tipo: 'multipla',
      conceito: 'Strong typing',
      dificuldade: 3,
      enunciado: `<p>What happens on this line?</p>${AC.h.codigo('iex> "Total: " <> 10', { lang: 'iex', verificar: false })}`,
      opcoes: [
        { texto: 'An error: <code>&lt;&gt;</code> only joins strings, and 10 is an integer. You need to convert it with <code>Integer.to_string(10)</code> or use interpolation.', correta: true },
        { texto: 'It shows <code>"Total: 10"</code>.', feedback: 'That would happen in a weakly typed language. Elixir does not convert on its own.' },
        { texto: 'It shows <code>"Total: "</code> and ignores the 10.', feedback: 'Elixir does not ignore values; it either performs the operation or raises an error.' },
        { texto: 'It shows <code>10</code>.', feedback: 'The result would not be just the number. Think about the type on each side.' },
      ],
      dicas: [
        'What is the type on each side of <>?',
        'Elixir is strongly typed.',
        'There is Integer.to_string to turn an integer into text.',
      ],
      explicacao: '<p><code>&lt;&gt;</code> requires two strings. The correct forms are <code>"Total: " &lt;&gt; Integer.to_string(10)</code> or <code>"Total: #{10}"</code>.</p>',
      verificacao: 'iex> "Total: " <> Integer.to_string(10)\n"Total: 10"\niex> "Total: #{10}"\n"Total: 10"',
    },
    {
      id: 'ex00-a04-e05',
      tipo: 'multipla',
      conceito: 'Floats and money',
      dificuldade: 4,
      enunciado: `<p>A shopping cart adds up prices in dollars using floats and checks the total:</p>
        ${AC.h.codigo(`
          iex> 0.1 + 0.2 == 0.3
          false`, { lang: 'iex' })}
        <p>What is the best fix?</p>`,
      opcoes: [
        { texto: 'Store prices as integers, in cents: 10 + 20 == 30 is true.', correta: true },
        { texto: 'Replace == with ===.', feedback: '=== is even stricter: it would also give false.' },
        { texto: 'Round only when displaying the total.', feedback: 'The errors pile up in the intermediate calculations; rounding at the end hides the problem without solving it.' },
        { texto: 'Add in the opposite order: 0.2 + 0.1.', feedback: 'The order does not fix the lack of exactness.' },
      ],
      dicas: [
        'The problem is how floats are represented, not the comparison.',
        'Integers are exact.',
        '$0.10 is 10 cents.',
      ],
      explicacao: '<p>Integers are exact. With prices in cents, <code>10 + 20 == 30</code> is <code>true</code>. To display them, divide by 100 at the end.</p>',
      verificacao: 'iex> 10 + 20 == 30\ntrue\niex> 0.2 + 0.1 == 0.3\nfalse',
    },
    {
      id: 'ex00-a04-d1',
      tipo: 'lacunas',
      conceito: 'Binding',
      dificuldade: 4,
      enunciado: `<p>After this session, what are <code>a</code>, <code>b</code> and <code>c</code>?</p>
        ${AC.h.codigo(`
          iex> a = 5
          iex> b = a * 2
          iex> a = a + 1
          iex> c = a + b`, { lang: 'iex' })}`,
      formato: 'html',
      modelo: '<p><code>a</code> is {{0}}, <code>b</code> is {{1}} and <code>c</code> is {{2}}.</p>',
      lacunas: [
        { aceitas: ['6'] },
        { aceitas: ['10'] },
        { aceitas: ['16'] },
      ],
      dicas: [
        'Keep a table with the value of each name after each line.',
        'b was computed when a was 5. Rebinding a later does not change b.',
        'On the last line, a is 6 and b is 10.',
      ],
      explicacao: '<p>a = 5; b = 10; a becomes 6; c = 6 + 10 = 16. <code>b</code> stays 10, because it was computed with the value <code>a</code> had at that moment.</p>',
      verificacao: 'iex> a = 5\n5\niex> b = a * 2\n10\niex> a = a + 1\n6\niex> c = a + b\n16',
    },
  ], 'en');
})(globalThis.AC);
