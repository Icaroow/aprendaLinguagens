/* Elixir Module 00 challenge — Trace the recursion */
(function (AC) {
  'use strict';
  const { codigo, passos } = AC.h.para('en');

  AC.conteudos.en.desafiosModulo.ex00 = {
    modulo: 'ex00',
    titulo: 'Trace the recursion',
    introducao: `
      <p>This challenge brings the whole module together: an algorithm, a condition, values that never change, a pure
      function and a recursion. Your task is to run the program below by hand, with a desk check, as in lesson 2: write
      down each call, what it is waiting for and what it returns.</p>
      <p>There is no loop and no changing variable. Only substitution, one call at a time. When you are done, answer the
      questions; the step-by-step run to check your work appears after your first attempt.</p>`,
    programa: `
      ${codigo(`
        defmodule Challenge do
          def mystery(0), do: 0
          def mystery(n), do: n + mystery(n - 2)
        end`, { lang: 'elixir', titulo: 'challenge.ex' })}
      <p>The first clause only matches the number 0. The second matches any other number.</p>`,
    conferir: `
      ${passos('Challenge.mystery(6)', [
        { codigo: 'Challenge.mystery(6)', html: '<p>6 is not 0, so the second clause applies: <code>6 + mystery(4)</code>.</p>' },
        { codigo: '6 + mystery(4)', html: '<p>The addition waits for the result of <code>mystery(4)</code>.</p>' },
        { codigo: '6 + (4 + mystery(2))', html: '<p>One more pending call.</p>' },
        { codigo: '6 + (4 + (2 + mystery(0)))', html: '<p><code>mystery(0)</code> matches the first clause: the base case.</p>' },
        { codigo: '6 + (4 + (2 + 0))', html: '<p>The base case returns 0. That makes four calls: 6, 4, 2 and 0.</p>' },
        { codigo: '6 + (4 + 2)', html: '<p>The stack starts to unwind.</p>' },
        { codigo: '6 + 6', html: '<p>4 + 2 = 6.</p>' },
        { codigo: '12', html: '<p>The function adds the even numbers from n down to 2. With an odd n, the sequence would skip zero: 5, 3, 1, -1, -3...</p>' },
      ])}
      ${codigo(`
        iex> Challenge.mystery(6)
        12
        iex> Challenge.mystery(4)
        6`, { lang: 'iex', titulo: 'The same result, in IEx' })}`,
    exercicios: ['ex00-dm-e1', 'ex00-dm-e2'],
  };

  AC.util.registrarExercicio({
    id: 'ex00-dm-e1',
    aula: null,
    modulo: 'ex00',
    tipo: 'lacunas',
    conceito: 'Tracing a recursion',
    dificuldade: 4,
    enunciado: '<p>Desk-check <code>Challenge.mystery(6)</code>.</p>',
    formato: 'html',
    modelo: `<p>The result is {{0}}.</p>
      <p>Counting the first call and the one that reaches the base case, the function is called {{1}} times.</p>`,
    lacunas: [
      { aceitas: ['12', 'twelve'] },
      { aceitas: ['4', 'four'] },
    ],
    dicas: [
      'Draw a table with the columns Call, Waits for and Returns.',
      'Each call lowers n by 2: mystery(6), mystery(4)...',
      'The base case, mystery(0), returns 0; then add on the way back: 2 + 0, 4 + 2, 6 + 6.',
    ],
    explicacao: `
      <div class="tabela-rolavel"><table>
        <caption>Desk check of Challenge.mystery(6)</caption>
        <thead><tr><th scope="col">Call</th><th scope="col">Clause</th><th scope="col">Waits for</th><th scope="col">Returns</th></tr></thead>
        <tbody>
          <tr><td>mystery(6)</td><td>second</td><td>6 + mystery(4)</td><td>12</td></tr>
          <tr><td>mystery(4)</td><td>second</td><td>4 + mystery(2)</td><td>6</td></tr>
          <tr><td>mystery(2)</td><td>second</td><td>2 + mystery(0)</td><td>2</td></tr>
          <tr><td>mystery(0)</td><td>first (base case)</td><td>nothing</td><td>0</td></tr>
        </tbody>
      </table></div>
      <p>Four calls, result 12: the sum of the even numbers 6, 4 and 2.</p>`,
    verificacao: 'iex> Challenge.mystery(6)\n12',
  }, 'en');

  AC.util.registrarExercicio({
    id: 'ex00-dm-e2',
    aula: null,
    modulo: 'ex00',
    tipo: 'multipla',
    conceito: 'Unreachable base case',
    dificuldade: 5,
    enunciado: '<p>What happens with <code>Challenge.mystery(5)</code>, and which fix solves it?</p>',
    opcoes: [
      { texto: 'It never reaches the base case, because n skips zero (5, 3, 1, -1...). The fix is to replace the first base case with <code>def mystery(n) when n &lt;= 0, do: 0</code>.', correta: true },
      { texto: 'It returns 9, the sum of 5, 3 and 1. The program is correct and needs no fix.', feedback: 'It would be 9 if the recursion stopped at 1, but no clause does that: after 1 comes mystery(-1), then mystery(-3), and so on.' },
      { texto: 'It returns 0, because 5 is odd. The fix is to check whether n is even before adding.', feedback: 'No clause checks whether the number is odd. Follow the calls, one at a time.' },
      { texto: 'It raises FunctionClauseError when it reaches -1. The fix is a clause for negative numbers.', feedback: 'The second clause matches any number, negatives included, so no clause error happens: the recursion keeps going forever.' },
    ],
    dicas: [
      'Write out the calls: mystery(5), mystery(3), mystery(1)...',
      'Is any of them mystery(0)?',
      'Which base case would catch every number less than or equal to zero?',
    ],
    explicacao: '<p>Stepping by 2 from an odd number, the sequence skips zero and never stops. With the base case <code>def mystery(n) when n &lt;= 0, do: 0</code> in place of the first one, <code>mystery(5)</code> returns 5 + 3 + 1 + 0 = 9. This is the "unreachable base case" mistake from lesson 8.</p>',
    verificacao: 'iex> defmodule ChallengeFixed do def mystery(n) when n <= 0, do: 0; def mystery(n), do: n + mystery(n - 2) end\n\niex> ChallengeFixed.mystery(5)\n9\niex> ChallengeFixed.mystery(6)\n12',
  }, 'en');
})(globalThis.AC);
