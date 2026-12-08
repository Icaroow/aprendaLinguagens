/* Elixir, Module 00, lesson 3 — Programming logic and computational thinking */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, passos } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'ex00-a03',
    modulo: 'ex00',
    numero: 3,
    titulo: 'Programming logic and computational thinking',
    minutos: 30,
    referencias: [
      'Jeannette M. Wing, <cite>Computational Thinking</cite>, Communications of the ACM, vol. 49, no. 3, 2006',
      'Official Elixir guide, <cite>Getting Started</cite>, section <cite>Basic types</cite> (booleans and operators)',
      '<cite>Elixir: do zero à concorrência</cite> (in Portuguese), Tiago Davi, ch. 2 (section 2.1, on everything being an expression)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Work with boolean values and with the AND, OR and NOT operators.</li>
          <li>Build and read a truth table.</li>
          <li>Write conditions with comparisons and understand the order they are evaluated in, including short-circuiting.</li>
          <li>Use the four pillars of computational thinking to tackle a new problem.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a02">Lesson 2: Algorithms, pseudocode and flowcharts</a>. The decisions in flowcharts
        are exactly the logical conditions of this lesson.</p>`,

      introducao: `
        <p>"If it's raining and I have an umbrella, I'll walk; otherwise, I'll take the bus." You make decisions like
        this all day without thinking. The "and" in that sentence has a precise meaning: it only holds if both
        things are true. Raining with no umbrella means the bus.</p>
        <p>Now: "free entry for children or seniors". That "or" says one of the conditions is enough. And if someone
        asks "what about people who are neither children nor seniors?", the answer depends on understanding
        negation.</p>
        <p>Programs make decisions like these all the time, and they cannot stumble over the meaning of "and", "or"
        and "not". Logic gives those three an exact meaning, and that is the first topic of this lesson.</p>`,

      teoria: `
        <p>A <strong>proposition</strong> is a statement that is either true or false: "7 is greater than 5", "the
        list is empty". Those two possible results are the ${t('valor-logico', 'boolean values')}, named after the
        mathematician George Boole.</p>
        <p>Propositions combine with three operators:</p>
        <ul>
          <li><strong>AND</strong> (conjunction): true only when both parts are true.</li>
          <li><strong>OR</strong> (disjunction): true when at least one part is true. This is the inclusive "or":
          both at once also counts.</li>
          <li><strong>NOT</strong> (negation): flips the value.</li>
        </ul>
        <p>A ${t('tabela-verdade', 'truth table')} lists every possible combination and the result of each. With two
        propositions, there are four combinations.</p>
        <div class="tabela-rolavel"><table>
          <caption>Truth table for AND, OR and NOT</caption>
          <thead><tr><th scope="col">a</th><th scope="col">b</th><th scope="col">a and b</th><th scope="col">a or b</th><th scope="col">not a</th></tr></thead>
          <tbody>
            <tr><td><code>true</code></td><td><code>true</code></td><td><code>true</code></td><td><code>true</code></td><td><code>false</code></td></tr>
            <tr><td><code>true</code></td><td><code>false</code></td><td><code>false</code></td><td><code>true</code></td><td><code>false</code></td></tr>
            <tr><td><code>false</code></td><td><code>true</code></td><td><code>false</code></td><td><code>true</code></td><td><code>true</code></td></tr>
            <tr><td><code>false</code></td><td><code>false</code></td><td><code>false</code></td><td><code>false</code></td><td><code>true</code></td></tr>
          </tbody>
        </table></div>
        <p>De Morgan's two laws help negate compound conditions: "not (a and b)" is the same as "(not a) or (not
        b)"; and "not (a or b)" is the same as "(not a) and (not b)". Negating an AND turns it into an OR, and vice
        versa.</p>
        <p>${t('pensamento-computacional', 'Computational thinking')}, a term popularized by Jeannette Wing in 2006,
        is the way of tackling problems that programming trains. It is usually described as four pillars:</p>
        <ul>
          <li><strong>${t('decomposicao', 'Decomposition')}:</strong> breaking a large problem into smaller parts.</li>
          <li><strong>Pattern recognition:</strong> noticing what repeats, so you solve it once and reuse it.</li>
          <li><strong>${t('abstracao', 'Abstraction')}:</strong> ignoring the details that do not matter for the
          question you want to answer.</li>
          <li><strong>Algorithm:</strong> writing the solution as precise steps.</li>
        </ul>`,

      tecnica: `
        <p>In Elixir, the boolean values are <code>true</code> and <code>false</code>. Comparisons return one of them:
        <code>==</code> (equal), <code>!=</code> (not equal), <code>&gt;</code>, <code>&lt;</code>,
        <code>&gt;=</code> and <code>&lt;=</code>. The logical operators are written <code>and</code>,
        <code>or</code> and <code>not</code>.</p>
        ${codigo(`
          iex> 7 > 5 and 2 > 3
          false
          iex> 7 > 5 or 2 > 3
          true
          iex> not (1 == 1)
          false
          iex> 10 >= 10
          true`, { lang: 'iex' })}
        <p><strong>Precedence.</strong> Just as multiplication comes before addition, <code>not</code> comes before
        <code>and</code>, which comes before <code>or</code>:</p>
        ${codigo(`
          iex> true or false and false
          true
          iex> (true or false) and false
          false`, { lang: 'iex' })}
        <p>The first line reads as <code>true or (false and false)</code>. Whenever in doubt, parentheses make the
        intention explicit for whoever reads the code.</p>
        <p><strong>${t('curto-circuito', 'Short-circuiting')}.</strong> If the left side of an <code>and</code> is
        false, the result is already false, and the right side is not even evaluated. With <code>or</code>, the same
        happens when the left side is true. This is not just about saving work: it lets you protect a calculation
        that would fail.</p>
        ${codigo(`
          iex> divisor = 0
          0
          iex> 10 / divisor > 1
          ** (ArithmeticError) bad argument in arithmetic expression
          iex> divisor != 0 and 10 / divisor > 1
          false`, { lang: 'iex' })}
        <p>On the third line, <code>divisor != 0</code> is false, so the division by zero never happens.</p>
        <p><strong>Strict booleans.</strong> <code>and</code>, <code>or</code> and <code>not</code> require
        <code>true</code> or <code>false</code> on the left side. Any other value is an error:</p>
        ${codigo(`
          iex> count = 1
          1
          iex> count and true
          ** (BadBooleanError) expected a boolean on left-side of "and", got: 1`, { lang: 'iex' })}
        <p>Elixir also has <code>&amp;&amp;</code>, <code>||</code> and <code>!</code>, which accept any value; the
        difference between the two groups is a Module 02 topic.</p>`,

      exemplos: `
        <p><strong>Access to a restricted area.</strong> Only someone who is logged in and has the administrator
        role gets in.</p>
        ${codigo(`
          iex> logged_in = true
          true
          iex> admin = false
          false
          iex> logged_in and admin
          false`, { lang: 'iex' })}

        <p><strong>Free entry.</strong> Children under 12 or people aged 65 and over.</p>
        ${codigo(`
          iex> age = 70
          70
          iex> age < 12 or age >= 65
          true`, { lang: 'iex' })}
        <p>To write "pays full price", just negate the condition. By De Morgan's law,
        <code>not (age &lt; 12 or age &gt;= 65)</code> is the same as <code>age &gt;= 12 and age &lt; 65</code>:
        neither a child nor a senior.</p>

        <p><strong>Computational thinking in practice: organizing a school chess tournament.</strong></p>
        <ul>
          <li>Decomposition: sign-ups, pairing each round, recording results, final standings.</li>
          <li>Patterns: every round repeats the same steps (pair, play, record). Solve one round and repeat.</li>
          <li>Abstraction: for pairing, what matters is each player's points and who has already played whom; the
          color of their shirt does not.</li>
          <li>Algorithm: "sort by points; pair the first player with the next one they have not faced yet..."</li>
        </ul>`,

      interno: `
        <p>The computer evaluates a condition the way you would evaluate a math expression: it replaces names with
        values and simplifies, one step at a time, respecting precedence and stopping early whenever
        short-circuiting allows.</p>
        ${passos('Evaluating age >= 18 and (has_ticket or invited)', [
          { codigo: 'age >= 18 and (has_ticket or invited)', html: '<p>The entry rule for a concert: an adult and, on top of that, with a ticket or an invitation. First case: <code>age</code> is 16, <code>has_ticket</code> is <code>true</code>, <code>invited</code> is <code>false</code>.</p>' },
          { codigo: '16 >= 18 and (true or false)', html: '<p>Each name is replaced by its value.</p>' },
          { codigo: 'false and (true or false)', html: '<p>16 &gt;= 18 is false.</p>' },
          { codigo: 'false', html: '<p>An <code>and</code> with a false left side is already false. The right side is not even evaluated: short-circuiting.</p>' },
          { codigo: '20 >= 18 and (true or false)', html: '<p>Second case: now <code>age</code> is 20, with the same other values.</p>' },
          { codigo: 'true and (true or false)', html: '<p>20 &gt;= 18 is true, so the right side has to be evaluated.</p>' },
          { codigo: 'true and true', html: '<p>Inside the parentheses, <code>true or false</code> is true.</p>' },
          { codigo: 'true', html: '<p>Both parts are true: the person gets in.</p>' },
        ])}
        <p>Underneath, the CPU stores a boolean value as a number (zero or non-zero) and decides which instruction
        to execute next with a conditional jump, like the <code>JUMPZ</code> in the simulator from
        <a href="#aula-m01-a03">C lesson 3</a>. Short-circuiting is exactly that: a jump that skips evaluating the
        right side.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Search filters.</strong> "Price up to 200 and free shipping, or delivery tomorrow" is a logical
          expression.</li>
          <li><strong>Access control.</strong> Who can view, edit or delete each thing in a system.</li>
          <li><strong>Form validation.</strong> The email is not empty and contains an @; the password has at least
          12 characters.</li>
          <li><strong>Alerts.</strong> "Temperature above 30 and humidity below 20" triggers a fire-risk warning.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Swapping AND for OR.</strong> "Under 12 and 65 or over" is never true: nobody has both ages at
          once.</li>
          <li><strong>Negating only part of it.</strong> The opposite of "a and b" is not "not a and not b"; it is
          "not a or not b".</li>
          <li><strong>Using <code>=</code> to compare.</strong> In Elixir, <code>=</code> does not compare: it is the
          match operator, a Module 02 topic. To compare, use <code>==</code>.</li>
          <li><strong>Relying on precedence without noticing.</strong> <code>true or false and false</code> is
          <code>true</code>; if you meant the other reading, you are missing parentheses.</li>
          <li><strong>Comparing an integer with a float and expecting a difference.</strong> <code>1 == 1.0</code> is
          <code>true</code>. To require the same type, there is <code>===</code>.</li>
        </ul>
        ${codigo(`
          iex> 1 == 1.0
          true
          iex> 1 === 1.0
          false`, { lang: 'iex' })}`,

      boasPraticas: `
        <ul>
          <li>Use parentheses in conditions that mix <code>and</code> and <code>or</code>, even when precedence
          would already sort it out.</li>
          <li>Give conditions names that sound like questions: <code>adult</code>, <code>has_ticket</code>. In
          Elixir, functions that return a boolean usually end in <code>?</code>, such as
          <code>String.contains?</code>.</li>
          <li>Avoid double negatives: <code>not not_allowed</code> is confusing; prefer <code>allowed</code>.</li>
          <li>In an <code>and</code>, put first the condition that protects the other, like
          <code>divisor != 0</code>.</li>
          <li>For small conditions, build the truth table and check every combination.</li>
        </ul>`,

      guiados: ['ex00-a03-e01', 'ex00-a03-e02', 'ex00-a03-e03'],
      independentes: ['ex00-a03-e04', 'ex00-a03-e05'],

      desafio: {
        exercicio: 'ex00-a03-d1',
        texto: '<p>Negating a compound condition is where logic fools people most. Use De Morgan.</p>',
      },

      revisao: `
        <ul>
          <li>AND is only true when both parts are true; OR, when at least one is; NOT flips the value.</li>
          <li>Precedence is NOT, then AND, then OR; parentheses make the intention clear.</li>
          <li>Short-circuiting: <code>false and ...</code> and <code>true or ...</code> do not evaluate the right side.</li>
          <li>De Morgan: negating an AND becomes an OR of the negations, and vice versa.</li>
          <li>Computational thinking: decomposition, patterns, abstraction and algorithms.</li>
        </ul>
        <details class="recordar"><summary>What is <code>false and X</code>, whatever X is?</summary>
          <div><p><code>false</code>. And X is never even evaluated.</p></div></details>
        <details class="recordar"><summary>What is the negation of "an adult with a ticket"?</summary>
          <div><p>"A minor, or someone without a ticket".</p></div></details>
        <details class="recordar"><summary>Which pillar of computational thinking is "ignoring what does not matter"?</summary>
          <div><p>Abstraction.</p></div></details>
        <p>The Module 00 assessment has three questions about this lesson.</p>`,
    },
  }, [
    {
      id: 'ex00-a03-e01',
      tipo: 'vf',
      conceito: 'Logical operators',
      dificuldade: 1,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: '<code>a and b</code> is true when at least one of the parts is true.', valor: false, explicacao: 'That describes or. and requires both.' },
        { texto: '<code>a or b</code> is true when both parts are true.', valor: true, explicacao: 'or is inclusive: both at once also counts.' },
        { texto: '<code>not true</code> is <code>false</code>.', valor: true, explicacao: 'Negation flips the value.' },
        { texto: 'With two propositions, the truth table has four rows.', valor: true, explicacao: 'Two possibilities for each: 2 × 2 = 4.' },
      ],
      dicas: [
        'Check the truth table in the Theoretical foundations.',
        'The "or" of logic is inclusive.',
        'Only one statement is false.',
      ],
      explicacao: '<p>False, true, true, true.</p>',
    },
    {
      id: 'ex00-a03-e02',
      tipo: 'lacunas',
      conceito: 'Truth tables',
      dificuldade: 1,
      enunciado: '<p>Fill in the result of each expression.</p>',
      formato: 'html',
      modelo: '<p><code>true and false</code> is {{0}}. <code>false or true</code> is {{1}}. <code>not false</code> is {{2}}.</p>',
      lacunas: [
        { aceitas: ['false'], opcoes: ['true', 'false'] },
        { aceitas: ['true'], opcoes: ['true', 'false'] },
        { aceitas: ['true'], opcoes: ['true', 'false'] },
      ],
      dicas: [
        'and needs both parts to be true.',
        'or needs at least one.',
        'not flips the value.',
      ],
      explicacao: '<p><code>false</code>, <code>true</code> and <code>true</code>.</p>',
      verificacao: 'iex> true and false\nfalse\niex> false or true\ntrue\niex> not false\ntrue',
    },
    {
      id: 'ex00-a03-e03',
      tipo: 'multipla',
      conceito: 'Evaluating conditions',
      dificuldade: 2,
      enunciado: `<p>What is the result?</p>${AC.h.codigo('iex> not (3 > 2) or 5 == 5', { lang: 'iex' })}`,
      opcoes: [
        { texto: '<code>true</code>', correta: true },
        { texto: '<code>false</code>', feedback: 'The left side is false, but or still looks at the right side, which is true.' },
        { texto: 'An error, because you cannot mix not and or.', feedback: 'You can. not comes first and or after.' },
        { texto: '<code>5</code>', feedback: 'A comparison returns true or false, not a number.' },
      ],
      dicas: [
        'Evaluate what is inside the parentheses first.',
        'not (3 > 2) is not true.',
        'false or true is...',
      ],
      explicacao: '<p><code>3 &gt; 2</code> is <code>true</code>; <code>not true</code> is <code>false</code>; <code>5 == 5</code> is <code>true</code>; <code>false or true</code> is <code>true</code>.</p>',
      verificacao: 'iex> not (3 > 2) or 5 == 5\ntrue',
    },
    {
      id: 'ex00-a03-e04',
      tipo: 'lacunas',
      conceito: 'Computational thinking',
      dificuldade: 3,
      enunciado: '<p>You are going to build a library system. Name the pillar of computational thinking behind each move.</p>',
      formato: 'html',
      modelo: `<p>Splitting the system into book records, loans and returns: {{0}}.</p>
        <p>Noticing that lending a book and lending a magazine follow the same steps: {{1}}.</p>
        <p>Keeping only each book's title, author and whether it is on loan, not its cover color: {{2}}.</p>
        <p>Writing "if the book is not on loan, record the loan and the return date": {{3}}.</p>`,
      lacunas: [
        { aceitas: ['decomposition'], opcoes: ['decomposition', 'patterns', 'abstraction', 'algorithm'] },
        { aceitas: ['patterns'], opcoes: ['decomposition', 'patterns', 'abstraction', 'algorithm'] },
        { aceitas: ['abstraction'], opcoes: ['decomposition', 'patterns', 'abstraction', 'algorithm'] },
        { aceitas: ['algorithm'], opcoes: ['decomposition', 'patterns', 'abstraction', 'algorithm'] },
      ],
      dicas: [
        'Breaking into parts is one pillar; noticing what repeats is another.',
        'Choosing what to keep and what to ignore is abstraction.',
        'Each pillar appears once.',
      ],
      explicacao: '<p>Decomposition, pattern recognition, abstraction and algorithm, in that order.</p>',
    },
    {
      id: 'ex00-a03-e05',
      tipo: 'multipla',
      conceito: 'Debugging conditions',
      dificuldade: 4,
      enunciado: `<p>The rule is: free entry for children under 12 or for anyone 65 or older. Someone wrote:</p>
        ${AC.h.codigo('free_entry = age < 12 and age >= 65', { lang: 'elixir' })}
        <p>What happens?</p>`,
      opcoes: [
        { texto: '<code>free_entry</code> is always <code>false</code>: nobody is under 12 and 65 or older at the same time. and should be or.', correta: true },
        { texto: 'It works for children but not for seniors.', feedback: 'Try age = 8: 8 < 12 is true, but 8 >= 65 is false, and the and gives false.' },
        { texto: 'It raises an error, because and cannot be used with comparisons.', feedback: 'It can. The problem is one of logic, not syntax.' },
        { texto: 'It is correct.', feedback: 'Build a table with ages 8, 30 and 70 and check.' },
      ],
      dicas: [
        'Try three ages: 8, 30 and 70.',
        'and requires both conditions to be true at the same time.',
        'The rule says "or".',
      ],
      explicacao: '<p>No age satisfies both conditions together, so the result is always false. The correct version is <code>age &lt; 12 or age &gt;= 65</code>.</p>',
      verificacao: 'iex> Enum.map([8, 30, 70], fn age -> age < 12 and age >= 65 end)\n[false, false, false]\niex> Enum.map([8, 30, 70], fn age -> age < 12 or age >= 65 end)\n[true, false, true]',
    },
    {
      id: 'ex00-a03-d1',
      tipo: 'multipla',
      conceito: 'De Morgan\'s laws',
      dificuldade: 5,
      enunciado: `<p>A page can only be edited by someone who is logged in and is an administrator:</p>
        ${AC.h.codigo('can_edit = logged_in and admin', { lang: 'elixir' })}
        <p>Which expression says exactly when editing should be <strong>blocked</strong>?</p>`,
      opcoes: [
        { texto: '<code>not logged_in or not admin</code>', correta: true },
        { texto: '<code>not logged_in and not admin</code>', feedback: 'That only blocks someone who is neither logged in nor an admin. A logged-in user who is not an admin would get through.' },
        { texto: '<code>not logged_in and admin</code>', feedback: 'That blocks only one very specific case. Build the truth table.' },
        { texto: '<code>logged_in or admin</code>', feedback: 'That is true precisely for people with some access.' },
      ],
      dicas: [
        'Blocking is the opposite of being allowed to edit: not (logged_in and admin).',
        'By De Morgan\'s law, negating an and turns it into an or.',
        'Check it with the truth table of the four combinations.',
      ],
      explicacao: '<p><code>not (logged_in and admin)</code> is equivalent to <code>not logged_in or not admin</code>: missing either condition is enough to block. The check below covers all four combinations.</p>',
      verificacao: 'iex> for a <- [true, false], b <- [true, false], do: (not (a and b)) == (not a or not b)\n[true, true, true, true]',
    },
  ], 'en');
})(globalThis.AC);
