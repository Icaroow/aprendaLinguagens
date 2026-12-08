/* Module 1, lesson 8 — Your first C program */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, saida } = AC.h.para('en');
  const { realcarC } = AC.destaque;

  const linhas = [
    ['#include <stdio.h>', 'Asks the preprocessor to include the header of the input and output library. That header is what declares printf.'],
    ['', 'Blank line: purely for visual layout. The compiler ignores it.'],
    ['int main(void) {', 'Starts the main function. int: it returns a whole number to the system. void: it takes nothing in. The brace opens the body.'],
    ['    printf("Hello, world!\\n");', 'Calls printf to write the text in quotes. \\n is the line break. The semicolon ends the statement.'],
    ['    return 0;', 'Ends main and hands 0 to the operating system: "I finished successfully".'],
    ['}', 'Closes the body of main.'],
  ];
  const anatomia = `
    <div class="tabela-rolavel"><table class="anatomia">
      <caption>The program line by line</caption>
      <thead><tr><th scope="col">Line</th><th scope="col">Code</th><th scope="col">What it does</th></tr></thead>
      <tbody>${linhas.map(([cod, txt], i) => `
        <tr><td class="num">${i + 1}</td><td><code>${cod ? realcarC(cod) : ''}</code></td><td>${AC.util.escapar(txt)}</td></tr>`).join('')}
      </tbody>
    </table></div>`;

  AC.util.registrarAula({
    id: 'm01-a08',
    modulo: 'm01',
    numero: 8,
    titulo: 'Your first C program',
    minutos: 30,
    backes: 'Chapter 1, first program',
    secoes: {
      objetivo: `
        <p>You will read the classic first C program line by line, understand the role of each part and predict
        exactly what it shows on the screen. You will also learn a little about the history and the versions of
        the language we are going to use.</p>`,

      conceito: `
        <p>This is the program that, since 1978, has opened almost every C course:</p>
        ${codigo(`
          #include <stdio.h>

          int main(void) {
              printf("Hello, world!\\n");
              return 0;
          }`, { titulo: 'hello.c' })}
        <p>It has four ingredients that will show up in all of your programs:</p>
        <ul>
          <li><strong>A preprocessor directive</strong>, <code>#include &lt;stdio.h&gt;</code>, which brings in the
          ${t('cabecalho', 'header file')} with the declarations of the input and output functions.</li>
          <li><strong>The <code>${t('main', 'main')}</code> function</strong>, where execution begins. Every complete
          C program has exactly one.</li>
          <li><strong>Statements</strong>, each one ending in <code>;</code>.</li>
          <li><strong>A return value</strong>, the exit code you met in the previous lesson.</li>
        </ul>

        <p><strong>A little history.</strong> C was created by Dennis Ritchie in the early 1970s. In 1978, Brian
        Kernighan and Ritchie published the book <cite>The C Programming Language</cite>, which made "hello, world"
        famous. The language was then standardized: ANSI C in 1989 (C89, adopted by ISO in 1990 as C90), followed
        by C99, C11, C17 and C23. Each ${t('padrao-c', 'standard')} is a document that says exactly what a C
        program means.</p>

        ${nota('atualizacao', `<p>This platform follows C17 and points out when C23 changes something. One example
        already shows up here: up to C17, writing <code>int main()</code> with empty parentheses meant "unspecified
        parameters". In C23, it came to mean the same as <code>int main(void)</code>. Writing <code>void</code>
        works the same way in every standard, so that is the form we use.</p>`)}`,

      funcionamento: `
        <p><code>${t('printf', 'printf')}</code> writes to standard output, which is normally the terminal. The text
        in quotes is written exactly as it is, with one exception: the backslash starts an
        ${t('sequencia-escape', 'escape sequence')}, which stands for a special character.</p>
        <div class="tabela-rolavel"><table>
          <caption>The most common escape sequences</caption>
          <thead><tr><th scope="col">Write</th><th scope="col">To get</th></tr></thead>
          <tbody>
            <tr><td><code>\\n</code></td><td>Line break (newline)</td></tr>
            <tr><td><code>\\t</code></td><td>Tab</td></tr>
            <tr><td><code>\\"</code></td><td>Quotation marks inside the text</td></tr>
            <tr><td><code>\\\\</code></td><td>A single backslash</td></tr>
          </tbody>
        </table></div>
        <p>Putting it together with the previous lesson: the preprocessor replaces the <code>#include</code> with the
        declarations from <code>stdio.h</code>; the compiler translates <code>main</code>; the linker adds the code
        for <code>printf</code>, which lives in the standard library; the operating system loads the program; the
        startup code calls <code>main</code>; <code>printf</code> asks the system to write the bytes to the
        terminal; <code>return 0</code> ends everything successfully.</p>

        ${anatomia}`,

      exemplosSimples: `
        <p><strong>Two lines of output.</strong></p>
        ${codigo(`
          #include <stdio.h>

          int main(void) {
              printf("First line\\n");
              printf("Second line\\n");
              return 0;
          }`)}
        ${saida(`
          First line
          Second line`)}

        <p><strong>Without the <code>\\n</code>.</strong> Each <code>printf</code> carries on where the previous one
        stopped:</p>
        ${codigo(`
          printf("Hello, ");
          printf("world!");
          printf("\\n");`, { titulo: 'Snippet inside main' })}
        ${saida(`Hello, world!`)}

        <p><strong>Quotation marks and tabs.</strong></p>
        ${codigo(`printf("Name:\\t\\"Ana\\"\\n");`, { titulo: 'Snippet inside main' })}
        ${saida(`Name:   "Ana"`)}
        <p>The exact width of a tab depends on the terminal; most commonly it aligns to multiples of 8 columns.</p>`,

      exemplosPraticos: `
        <p>A business card in the terminal:</p>
        ${codigo(`
          #include <stdio.h>

          int main(void) {
              printf("Name: Ana Souza\\n");
              printf("Course: Programming in C\\n");
              printf("Current module: 1\\n");
              return 0;
          }`, { titulo: 'card.c' })}
        ${saida(`
          Name: Ana Souza
          Course: Programming in C
          Current module: 1`)}
        <p>On your own computer, with GCC installed (Module 4), you would compile and run it like this:</p>
        ${codigo(`
          gcc -std=c17 -Wall -Wextra card.c -o card
          ./card`, { lang: 'texto', titulo: 'In the terminal' })}
        <p><code>-std=c17</code> pins down the language standard, and <code>-Wall -Wextra</code> turn on the
        compiler's warnings, which point out suspicious code even when it is not an error. Always use them.</p>
        ${nota('atencao', `<p>If you print accented letters or symbols, such as é or °, the Windows terminal may show
        them garbled (for example, "Ã©"). The program is fine; the problem is the terminal's character encoding.
        You will understand why in Module 8.</p>`)}`,

      visualizacao: `
        <p>Reread the table "The program line by line" in How it works, now with the diagram from lesson 7 in mind:
        each line of the program is handled by a different stage. Line 1, by the preprocessor. Lines 3 to 6, by the
        compiler. And <code>printf</code>, which you called but did not write, arrives at linking.</p>
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 170" role="img" aria-labelledby="a08d-t a08d-d">
            <title id="a08d-t">Who takes care of each part of the program</title>
            <desc id="a08d-d">The #include line is handled by the preprocessor; the main function is translated by the compiler and the assembler; printf's code joins at linking, coming from the standard library.</desc>
            <rect class="d-caixa" x="20" y="16" width="290" height="40" rx="6"/>
            <rect class="d-caixa" x="20" y="66" width="290" height="40" rx="6"/>
            <rect class="d-caixa" x="20" y="116" width="290" height="40" rx="6"/>
            <text class="d-codigo" x="36" y="41">#include &lt;stdio.h&gt;</text>
            <text class="d-codigo" x="36" y="91">int main(void) { ... }</text>
            <text class="d-codigo" x="36" y="141">printf (standard library)</text>
            <rect class="d-caixa d-destaque" x="380" y="16" width="240" height="40" rx="6"/>
            <rect class="d-caixa d-destaque" x="380" y="66" width="240" height="40" rx="6"/>
            <rect class="d-caixa d-destaque" x="380" y="116" width="240" height="40" rx="6"/>
            <text class="d-texto" x="500" y="41" text-anchor="middle">preprocessor</text>
            <text class="d-texto" x="500" y="91" text-anchor="middle">compiler and assembler</text>
            <text class="d-texto" x="500" y="141" text-anchor="middle">linker</text>
            <line class="d-seta" x1="310" y1="36" x2="380" y2="36"/>
            <line class="d-seta" x1="310" y1="86" x2="380" y2="86"/>
            <line class="d-seta" x1="310" y1="136" x2="380" y2="136"/>
          </svg>
          <figcaption>Three parts of the same program, three different tools.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Forgetting the <code>;</code>.</strong> GCC reports something like <code>expected ';' before
          'return'</code>, pointing at the next line, because it only notices the gap when it reaches the next
          statement.</li>
          <li><strong>Writing <code>Printf</code>.</strong> C is case-sensitive: <code>Printf</code> and
          <code>printf</code> are different names.</li>
          <li><strong>Forgetting <code>#include &lt;stdio.h&gt;</code>.</strong> Without the declaration, using
          <code>printf</code> is invalid in modern C; recent GCC versions treat it as an error.</li>
          <li><strong>Copying code from a word processor with curly quotes (“ ”).</strong> C only accepts straight
          quotes ("). The compiler shows messages such as <code>stray '\\342' in program</code>.</li>
          <li><strong>Writing <code>void main()</code>.</strong> The standard defines <code>main</code> as returning
          <code>int</code>. Some compilers accept other forms, but do not count on it.</li>
          <li><strong>Forgetting the <code>\\n</code> at the end.</strong> The output ends up glued to the
          terminal's next text.</li>
        </ul>`,

      exercicios: ['m01-a08-e01', 'm01-a08-e02', 'm01-a08-e03', 'm01-a08-e04', 'm01-a08-e05'],

      desafio: {
        exercicio: 'm01-a08-d1',
        texto: '<p>Assemble a complete program from its pieces. It is the first step toward writing one on your own.</p>',
      },

      resumo: `
        <ul>
          <li><code>#include &lt;stdio.h&gt;</code> brings in the input and output declarations, including printf.</li>
          <li>Execution starts in <code>main</code>; <code>return 0;</code> signals success to the system.</li>
          <li>Statements end with <code>;</code>; blocks go between braces.</li>
          <li><code>printf</code> writes the text in quotes; <code>\\n</code> breaks the line.</li>
          <li>C is case-sensitive and only accepts straight quotes.</li>
          <li>We use C17, with notes about C23; compile with <code>-std=c17 -Wall -Wextra</code>.</li>
        </ul>
        <p>In Module 2, you will learn to think through the solution to a problem before writing code, and to test
        algorithms on paper.</p>`,
    },
  }, [
    {
      id: 'm01-a08-e01',
      tipo: 'multipla',
      conceito: '#include',
      dificuldade: 1,
      enunciado: '<p>What does <code>#include &lt;stdio.h&gt;</code> do?</p>',
      opcoes: [
        { texto: 'Asks the preprocessor to include the declarations of the input and output library, such as printf\'s.', correta: true },
        { texto: 'Runs the program.', feedback: 'It is resolved before compilation even starts; it does not run anything.' },
        { texto: 'Creates the main function.', feedback: 'You write main yourself, further down.' },
        { texto: 'Shows text on the screen.', feedback: 'What shows text is printf, which is declared in stdio.h.' },
      ],
      dicas: [
        'Who handles the lines that start with #?',
        'stdio stands for standard input/output.',
        'What does the compiler need to know before it accepts a call to printf?',
      ],
      explicacao: '<p>The preprocessor replaces the line with the contents of stdio.h, which declares printf and other input and output functions.</p>',
    },
    {
      id: 'm01-a08-e02',
      tipo: 'multipla',
      conceito: 'printf output',
      dificuldade: 2,
      enunciado: `<p>What is the exact output of this snippet?</p>
        ${codigo(`
          printf("A");
          printf("B\\n");
          printf("C\\n");`)}`,
      opcoes: [
        { texto: '<pre class="saida-opcao">AB\nC</pre>', correta: true },
        { texto: '<pre class="saida-opcao">A\nB\nC</pre>', feedback: 'The first printf has no \\n, so B carries on along the same line as A.' },
        { texto: '<pre class="saida-opcao">ABC</pre>', feedback: 'There is a \\n after B, so C goes on the line below.' },
        { texto: '<pre class="saida-opcao">A B C</pre>', feedback: 'printf does not add spaces on its own.' },
      ],
      dicas: [
        'printf does not start a new line by itself.',
        'Look for where the \\n are.',
        'Write out the output character by character, the way the terminal would.',
      ],
      explicacao: '<p>"A" is written; "B" comes right after it, followed by a line break; "C" appears on the line below, followed by another line break.</p>',
    },
    {
      id: 'm01-a08-e03',
      tipo: 'lacunas',
      conceito: 'Program structure',
      dificuldade: 2,
      enunciado: '<p>Complete the program so that it compiles and shows <code>Hi</code> followed by a line break.</p>',
      formato: 'codigo',
      modelo: '#include <{{0}}>\n\nint {{1}}(void) {\n    printf("Hi{{2}}");\n    return 0;\n}',
      lacunas: [
        { aceitas: ['stdio.h'], exato: true },
        { aceitas: ['main'], exato: true },
        { aceitas: ['\\n'], exato: true },
      ],
      dicas: [
        'The header that declares printf has a name that suggests "standard input/output".',
        'Every C program starts running in the same function.',
        'The line break is a two-character escape sequence: a backslash and a letter.',
      ],
      explicacao: '<p>stdio.h, main and \\n. Notice that the answers are case-sensitive, just like C itself.</p>',
    },
    {
      id: 'm01-a08-e04',
      tipo: 'vf',
      conceito: 'Basic rules of C',
      dificuldade: 1,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'C is case-sensitive: Printf and printf are different names.', valor: true, explicacao: 'That is why Printf would be an error.' },
        { texto: 'return 0; shows the number 0 on the screen.', valor: false, explicacao: 'It hands the 0 to the operating system, without showing anything.' },
        { texto: 'Inside quotes, \\n stands for a line break.', valor: true, explicacao: 'It is an escape sequence.' },
        { texto: 'A C program starts running in the main function.', valor: true, explicacao: 'After the startup code, which calls it.' },
      ],
      dicas: [
        'Reread the line-by-line table.',
        'The exit code is seen by the system, not by whoever is looking at the screen.',
        'Only one statement is false.',
      ],
      explicacao: '<p>Only the second one is false.</p>',
    },
    {
      id: 'm01-a08-e05',
      tipo: 'multipla',
      conceito: 'Spotting errors',
      dificuldade: 2,
      enunciado: `<p>When compiling the program below, GCC showed <code>error: expected ';' before 'return'</code>. Where is the error?</p>
        ${codigo(`
          #include <stdio.h>

          int main(void) {
              printf("Hi\\n")
              return 0;
          }`)}`,
      opcoes: [
        { texto: 'A semicolon is missing at the end of the printf line, just before the return.', correta: true },
        { texto: 'On the return line, which is written wrong.', feedback: 'The return line is correct. The compiler mentions it because that is where it noticed the gap.' },
        { texto: 'In the #include.', feedback: 'The #include is correct.' },
        { texto: 'In main\'s braces.', feedback: 'The braces open and close correctly.' },
      ],
      dicas: [
        'The message says it expected a ; before return.',
        'What comes immediately before return?',
        'Compare the statements: do they all end the same way?',
      ],
      explicacao: '<p>The <code>;</code> after <code>printf("Hi\\n")</code> is missing. The compiler only notices when it reaches <code>return</code>, which is why it mentions that word. When a message points to a line that looks right, check the line before it.</p>',
    },
    {
      id: 'm01-a08-d1',
      tipo: 'ordenar',
      conceito: 'Program structure',
      dificuldade: 3,
      enunciado: '<p>Put the lines in the right order to form a program that shows <code>Hello, C!</code>.</p>',
      codigo: true,
      itens: [
        '#include <stdio.h>',
        'int main(void) {',
        '    printf("Hello, C!\\n");',
        '    return 0;',
        '}',
      ],
      dicas: [
        'Preprocessor directives come before everything else.',
        'The statements have to be inside the body of main.',
        'The return is the last statement before the closing brace.',
      ],
      explicacao: '<p>First the #include, then the opening of main, the printf, the return and the closing brace. This structure will appear in every program you write.</p>',
    },
  ], 'en');
})(globalThis.AC);
