/* Desafio do Módulo 00 de Elixir — Rastreie a recursão */
(function (AC) {
  'use strict';
  const { codigo, passos } = AC.h.para('pt');

  AC.conteudos.pt.desafiosModulo.ex00 = {
    modulo: 'ex00',
    titulo: 'Rastreie a recursão',
    introducao: `
      <p>Este desafio junta o módulo inteiro: um algoritmo, uma condição, valores que não mudam, uma função pura e
      uma recursão. Sua tarefa é executar o programa abaixo à mão, com um teste de mesa, como na aula 2: escreva cada
      chamada, o que ela espera e o que devolve.</p>
      <p>Não há laço nem variável que muda. Só substituição, uma chamada de cada vez. Quando terminar, responda às
      perguntas; a execução passo a passo para conferir aparece depois da sua primeira tentativa.</p>`,
    programa: `
      ${codigo(`
        defmodule Challenge do
          def mystery(0), do: 0
          def mystery(n), do: n + mystery(n - 2)
        end`, { lang: 'elixir', titulo: 'challenge.ex' })}
      <p>A primeira cláusula só combina com o número 0. A segunda combina com qualquer outro número.</p>`,
    conferir: `
      ${passos('Challenge.mystery(6)', [
        { codigo: 'Challenge.mystery(6)', html: '<p>6 não é 0: vale a segunda cláusula, <code>6 + mystery(4)</code>.</p>' },
        { codigo: '6 + mystery(4)', html: '<p>A soma espera o resultado de <code>mystery(4)</code>.</p>' },
        { codigo: '6 + (4 + mystery(2))', html: '<p>Mais uma chamada pendente.</p>' },
        { codigo: '6 + (4 + (2 + mystery(0)))', html: '<p><code>mystery(0)</code> combina com a primeira cláusula: caso base.</p>' },
        { codigo: '6 + (4 + (2 + 0))', html: '<p>O caso base devolve 0. Foram quatro chamadas: 6, 4, 2 e 0.</p>' },
        { codigo: '6 + (4 + 2)', html: '<p>A pilha começa a se desfazer.</p>' },
        { codigo: '6 + 6', html: '<p>4 + 2 = 6.</p>' },
        { codigo: '12', html: '<p>A função soma os números pares de n até 2. Com um n ímpar, a sequência pularia o zero: 5, 3, 1, -1, -3...</p>' },
      ])}
      ${codigo(`
        iex> Challenge.mystery(6)
        12
        iex> Challenge.mystery(4)
        6`, { lang: 'iex', titulo: 'O mesmo resultado, no IEx' })}`,
    exercicios: ['ex00-dm-e1', 'ex00-dm-e2'],
  };

  AC.util.registrarExercicio({
    id: 'ex00-dm-e1',
    aula: null,
    modulo: 'ex00',
    tipo: 'lacunas',
    conceito: 'Rastrear uma recursão',
    dificuldade: 4,
    enunciado: '<p>Faça o teste de mesa de <code>Challenge.mystery(6)</code>.</p>',
    formato: 'html',
    modelo: `<p>O resultado é {{0}}.</p>
      <p>Contando a chamada inicial e a que chega ao caso base, a função é chamada {{1}} vezes.</p>`,
    lacunas: [
      { aceitas: ['12', 'doze'] },
      { aceitas: ['4', 'quatro'] },
    ],
    dicas: [
      'Monte uma tabela com as colunas Chamada, Espera e Devolve.',
      'Cada chamada diminui n em 2: mystery(6), mystery(4)...',
      'O caso base, mystery(0), devolve 0; depois, some na volta: 2 + 0, 4 + 2, 6 + 6.',
    ],
    explicacao: `
      <div class="tabela-rolavel"><table>
        <caption>Teste de mesa de Challenge.mystery(6)</caption>
        <thead><tr><th scope="col">Chamada</th><th scope="col">Cláusula</th><th scope="col">Espera</th><th scope="col">Devolve</th></tr></thead>
        <tbody>
          <tr><td>mystery(6)</td><td>segunda</td><td>6 + mystery(4)</td><td>12</td></tr>
          <tr><td>mystery(4)</td><td>segunda</td><td>4 + mystery(2)</td><td>6</td></tr>
          <tr><td>mystery(2)</td><td>segunda</td><td>2 + mystery(0)</td><td>2</td></tr>
          <tr><td>mystery(0)</td><td>primeira (caso base)</td><td>nada</td><td>0</td></tr>
        </tbody>
      </table></div>
      <p>Quatro chamadas, resultado 12: a soma dos pares 6, 4 e 2.</p>`,
    verificacao: 'iex> Challenge.mystery(6)\n12',
  }, 'pt');

  AC.util.registrarExercicio({
    id: 'ex00-dm-e2',
    aula: null,
    modulo: 'ex00',
    tipo: 'multipla',
    conceito: 'Caso base inalcançável',
    dificuldade: 5,
    enunciado: '<p>O que acontece com <code>Challenge.mystery(5)</code>, e qual correção resolve?</p>',
    opcoes: [
      { texto: 'Nunca chega ao caso base, porque n pula o zero (5, 3, 1, -1...). A correção é trocar o primeiro caso base por <code>def mystery(n) when n &lt;= 0, do: 0</code>.', correta: true },
      { texto: 'Devolve 9, a soma de 5, 3 e 1. O programa está certo e não precisa de correção.', feedback: 'Seria 9 se a recursão parasse no 1, mas nenhuma cláusula faz isso: depois do 1 vem mystery(-1), depois mystery(-3), e assim por diante.' },
      { texto: 'Devolve 0, porque 5 é ímpar. A correção é testar se n é par antes de somar.', feedback: 'Nenhuma cláusula testa se o número é ímpar. Siga as chamadas, uma por uma.' },
      { texto: 'Dá FunctionClauseError ao chegar em -1. A correção é uma cláusula para números negativos.', feedback: 'A segunda cláusula combina com qualquer número, inclusive os negativos, então nenhum erro de cláusula acontece: a recursão segue sem parar.' },
    ],
    dicas: [
      'Escreva as chamadas: mystery(5), mystery(3), mystery(1)...',
      'Alguma delas é mystery(0)?',
      'Que caso base pegaria todos os números menores ou iguais a zero?',
    ],
    explicacao: '<p>De 2 em 2 a partir de um ímpar, a sequência pula o zero e nunca para. Com o caso base <code>def mystery(n) when n &lt;= 0, do: 0</code> no lugar do primeiro, <code>mystery(5)</code> passa a devolver 5 + 3 + 1 + 0 = 9. É o erro do "caso base inalcançável" da aula 8.</p>',
    verificacao: 'iex> defmodule ChallengeFixed do def mystery(n) when n <= 0, do: 0; def mystery(n), do: n + mystery(n - 2) end\n\niex> ChallengeFixed.mystery(5)\n9\niex> ChallengeFixed.mystery(6)\n12',
  }, 'pt');
})(globalThis.AC);
