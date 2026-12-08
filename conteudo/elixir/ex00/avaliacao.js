/*
 * Avaliação do Módulo 00 de Elixir: banco de 24 questões (3 por aula). A cada
 * tentativa, sorteiam-se 12, com pelo menos uma de cada aula. Questões com
 * código têm "verificacao", conferida no Elixir pelos testes.
 */
(function (AC) {
  'use strict';
  const { codigo } = AC.h.para('pt');

  const q = (aula, dados) => Object.assign({ aula, dificuldade: 2 }, dados);

  AC.conteudos.pt.avaliacoes.ex00 = {
    modulo: 'ex00',
    numQuestoes: 12,
    notaMinima: 70,
    banco: [
      q('ex00-a01', {
        id: 'ex00-q01', tipo: 'multipla', conceito: 'BEAM',
        enunciado: '<p>O que a BEAM executa?</p>',
        opcoes: [
          { texto: 'O bytecode produzido pelo compilador do Elixir.', correta: true },
          { texto: 'O código-fonte .ex, linha por linha, sem compilação.' },
          { texto: 'Código de máquina gerado pelo compilador do C.' },
          { texto: 'Páginas HTML.' },
        ],
        explicacao: '<p>O Elixir é compilado para bytecode, e a BEAM, a máquina virtual, executa esse bytecode.</p>',
      }),
      q('ex00-a01', {
        id: 'ex00-q02', tipo: 'multipla', conceito: 'Divisão em Elixir',
        enunciado: `<p>O que o IEx mostra?</p>${codigo('iex> div(9, 2)', { lang: 'iex' })}`,
        opcoes: [
          { texto: '<code>4</code>', correta: true },
          { texto: '<code>4.5</code>' },
          { texto: '<code>5</code>' },
          { texto: '<code>1</code>' },
        ],
        explicacao: '<p><code>div</code> faz a divisão inteira: 9 dividido por 2 dá 4, com resto 1. <code>9 / 2</code> daria <code>4.5</code>.</p>',
        verificacao: 'iex> div(9, 2)\n4',
      }),
      q('ex00-a01', {
        id: 'ex00-q03', tipo: 'vf', conceito: 'Pipe e IEx',
        enunciado: '<p>Marque verdadeiro ou falso.</p>',
        afirmacoes: [
          { texto: 'O operador <code>|&gt;</code> leva o resultado de uma etapa para a etapa seguinte.', valor: true },
          { texto: 'O IEx guarda permanentemente o código digitado nele.', valor: false },
        ],
        explicacao: '<p>O pipe encadeia transformações. O que se digita no IEx some ao fechá-lo; código para guardar vai para arquivos.</p>',
      }),
      q('ex00-a02', {
        id: 'ex00-q04', tipo: 'multipla', conceito: 'Propriedades dos algoritmos',
        enunciado: '<p>Um algoritmo tem o passo "repita para sempre: some 1 ao total". Que propriedade ele viola?</p>',
        opcoes: [
          { texto: 'Finitude', correta: true },
          { texto: 'Entrada' },
          { texto: 'Saída' },
          { texto: 'Efetividade' },
        ],
        explicacao: '<p>Um algoritmo precisa terminar depois de um número finito de passos.</p>',
      }),
      q('ex00-a02', {
        id: 'ex00-q05', tipo: 'multipla', conceito: 'Símbolos de fluxograma',
        enunciado: '<p>Num fluxograma, o que o paralelogramo representa?</p>',
        opcoes: [
          { texto: 'Entrada ou saída de dados.', correta: true },
          { texto: 'Uma decisão.' },
          { texto: 'O início e o fim.' },
          { texto: 'Um processamento.' },
        ],
        explicacao: '<p>Paralelogramo: entrada ou saída. Losango: decisão. Oval: início e fim. Retângulo: processamento.</p>',
      }),
      q('ex00-a02', {
        id: 'ex00-q06', tipo: 'lacunas', conceito: 'Teste de mesa', formato: 'html',
        enunciado: '<p>Complete.</p>',
        modelo: '<p>No teste de mesa de <code>maior_valor</code> com <code>[6, 1, 9]</code>, o valor final de <code>maior</code> é {{0}}, e o passo <code>maior ← n</code> é executado {{1}} vez(es) dentro das repetições.</p>',
        lacunas: [
          { aceitas: ['9', 'nove'] },
          { aceitas: ['1', 'uma', 'um'] },
        ],
        explicacao: '<p>maior começa em 6. O 1 não é maior. O 9 é: maior passa a 9, a única troca.</p>',
        verificacao: 'iex> Enum.max([6, 1, 9])\n9',
      }),
      q('ex00-a03', {
        id: 'ex00-q07', tipo: 'multipla', conceito: 'Precedência',
        enunciado: `<p>Qual é o resultado?</p>${codigo('iex> true or false and false', { lang: 'iex' })}`,
        opcoes: [
          { texto: '<code>true</code>', correta: true },
          { texto: '<code>false</code>' },
          { texto: 'Um erro de sintaxe.' },
          { texto: '<code>nil</code>' },
        ],
        explicacao: '<p><code>and</code> vem antes de <code>or</code>: a expressão é <code>true or (false and false)</code>, que é <code>true</code>.</p>',
        verificacao: 'iex> true or false and false\ntrue',
      }),
      q('ex00-a03', {
        id: 'ex00-q08', tipo: 'lacunas', conceito: 'Tabela-verdade', formato: 'html',
        enunciado: '<p>Complete.</p>',
        modelo: '<p><code>not true</code> é {{0}}. <code>false or false</code> é {{1}}. <code>true and true</code> é {{2}}.</p>',
        lacunas: [
          { aceitas: ['false'], opcoes: ['true', 'false'] },
          { aceitas: ['false'], opcoes: ['true', 'false'] },
          { aceitas: ['true'], opcoes: ['true', 'false'] },
        ],
        explicacao: '<p><code>false</code>, <code>false</code> e <code>true</code>.</p>',
        verificacao: 'iex> not true\nfalse\niex> false or false\nfalse\niex> true and true\ntrue',
      }),
      q('ex00-a03', {
        id: 'ex00-q09', tipo: 'vf', conceito: 'Lógica em Elixir',
        enunciado: '<p>Marque verdadeiro ou falso.</p>',
        afirmacoes: [
          { texto: '<code>not (a or b)</code> é equivalente a <code>not a and not b</code>.', valor: true },
          { texto: 'Em Elixir, <code>=</code> compara dois valores e devolve true ou false.', valor: false },
        ],
        explicacao: '<p>A primeira é uma lei de De Morgan. Em Elixir, <code>=</code> é o operador de casamento de padrões; a comparação é <code>==</code>.</p>',
      }),
      q('ex00-a04', {
        id: 'ex00-q10', tipo: 'multipla', conceito: 'Vinculação',
        enunciado: `<p>Quanto vale <code>y</code> no fim?</p>${codigo(`
          iex> x = 3
          iex> y = x
          iex> x = 4
          iex> y`, { lang: 'iex' })}`,
        opcoes: [
          { texto: '<code>3</code>', correta: true },
          { texto: '<code>4</code>' },
          { texto: '<code>7</code>' },
          { texto: 'Um erro, porque x foi revinculado.' },
        ],
        explicacao: '<p>Revincular <code>x</code> não altera o valor para o qual <code>y</code> aponta.</p>',
        verificacao: 'iex> x = 3\n3\niex> y = x\n3\niex> x = 4\n4\niex> y\n3',
      }),
      q('ex00-a04', {
        id: 'ex00-q11', tipo: 'multipla', conceito: 'Tipos e dinheiro',
        enunciado: '<p>Qual é a forma recomendada de guardar o preço R$ 19,90?</p>',
        opcoes: [
          { texto: 'O inteiro 1990, em centavos.', correta: true },
          { texto: 'O float 19.9.' },
          { texto: 'O texto "19,90".' },
          { texto: 'O átomo :preco.' },
        ],
        explicacao: '<p>Floats não são exatos, e texto não permite contas. Centavos inteiros são exatos.</p>',
      }),
      q('ex00-a04', {
        id: 'ex00-q12', tipo: 'lacunas', conceito: 'Operações numéricas', formato: 'html',
        enunciado: '<p>Complete com o que o IEx mostra.</p>',
        modelo: '<p><code>rem(10, 3)</code> mostra {{0}}. <code>10 / 2</code> mostra {{1}}.</p>',
        lacunas: [
          { aceitas: ['1'] },
          { aceitas: ['5.0'] },
        ],
        explicacao: '<p>O resto de 10 por 3 é 1. O operador <code>/</code> sempre devolve float: <code>5.0</code>.</p>',
        verificacao: 'iex> rem(10, 3)\n1\niex> 10 / 2\n5.0',
      }),
      q('ex00-a05', {
        id: 'ex00-q13', tipo: 'multipla', conceito: 'filter',
        enunciado: `<p>O que o IEx mostra?</p>${codigo('iex> Enum.filter([1, 2, 3, 4], fn x -> x > 2 end)', { lang: 'iex' })}`,
        opcoes: [
          { texto: '<code>[3, 4]</code>', correta: true },
          { texto: '<code>[1, 2]</code>' },
          { texto: '<code>[false, false, true, true]</code>' },
          { texto: '<code>7</code>' },
        ],
        explicacao: '<p><code>filter</code> mantém os elementos para os quais a função devolve <code>true</code>: 3 e 4.</p>',
        verificacao: 'iex> Enum.filter([1, 2, 3, 4], fn x -> x > 2 end)\n[3, 4]',
      }),
      q('ex00-a05', {
        id: 'ex00-q14', tipo: 'lacunas', conceito: 'reduce', formato: 'html',
        enunciado: '<p>Complete.</p>',
        modelo: '<p><code>Enum.reduce([2, 3, 4], 0, fn x, acc -&gt; acc + x end)</code> devolve {{0}}.</p>',
        lacunas: [
          { aceitas: ['9', 'nove'] },
        ],
        explicacao: '<p>O acumulador passa por 0, 2, 5 e 9.</p>',
        verificacao: 'iex> Enum.reduce([2, 3, 4], 0, fn x, acc -> acc + x end)\n9',
      }),
      q('ex00-a05', {
        id: 'ex00-q15', tipo: 'vf', conceito: 'Estruturas de controle',
        enunciado: '<p>Marque verdadeiro ou falso.</p>',
        afirmacoes: [
          { texto: 'Sequência, decisão e repetição bastam para escrever qualquer algoritmo.', valor: true },
          { texto: '<code>Enum.each</code> é a forma indicada de calcular uma soma em Elixir.', valor: false },
        ],
        explicacao: '<p>É o resultado de Böhm e Jacopini. <code>Enum.each</code> serve para efeitos; para somar, use <code>Enum.sum</code> ou <code>Enum.reduce</code>.</p>',
      }),
      q('ex00-a06', {
        id: 'ex00-q16', tipo: 'multipla', conceito: 'Paradigmas',
        enunciado: '<p>Em que paradigma o programa é uma sequência de comandos que alteram o estado com atribuições?</p>',
        opcoes: [
          { texto: 'Imperativo', correta: true },
          { texto: 'Funcional' },
          { texto: 'Declarativo' },
          { texto: 'Lógico' },
        ],
        explicacao: '<p>Estado alterado por atribuições é a marca do paradigma imperativo.</p>',
      }),
      q('ex00-a06', {
        id: 'ex00-q17', tipo: 'multipla', conceito: 'Estado mutável compartilhado',
        enunciado: `<p>O que este programa Python escreve?</p>${codigo(`
          a = [1]
          b = a
          b.append(2)
          print(a)`, { lang: 'python' })}`,
        opcoes: [
          { texto: '<code>[1, 2]</code>', correta: true },
          { texto: '<code>[1]</code>' },
          { texto: '<code>[2]</code>' },
          { texto: 'Um erro.' },
        ],
        explicacao: '<p><code>a</code> e <code>b</code> são dois nomes para a mesma lista mutável.</p>',
      }),
      q('ex00-a06', {
        id: 'ex00-q18', tipo: 'vf', conceito: 'Objetos e imutabilidade',
        enunciado: '<p>Marque verdadeiro ou falso.</p>',
        afirmacoes: [
          { texto: 'Na orientação a objetos, um objeto junta estado e métodos.', valor: true },
          { texto: 'Em Elixir, <code>Account.deposit(acc, 50)</code> altera o saldo guardado em <code>acc</code>.', valor: false },
        ],
        explicacao: '<p>A função devolve um mapa novo; <code>acc</code> não muda.</p>',
      }),
      q('ex00-a07', {
        id: 'ex00-q19', tipo: 'multipla', conceito: 'Funções puras',
        enunciado: '<p>Qual destas expressões chama apenas código puro?</p>',
        opcoes: [
          { texto: '<code>String.upcase("ana")</code>', correta: true },
          { texto: '<code>IO.puts("ana")</code>' },
          { texto: '<code>DateTime.utc_now()</code>' },
          { texto: '<code>:rand.uniform(10)</code>' },
        ],
        explicacao: '<p><code>String.upcase</code> devolve sempre o mesmo texto para a mesma entrada e não altera nada. As outras escrevem na tela, leem o relógio ou sorteiam.</p>',
      }),
      q('ex00-a07', {
        id: 'ex00-q20', tipo: 'lacunas', conceito: 'Pipe', formato: 'html',
        enunciado: '<p>Complete.</p>',
        modelo: '<p><code>[1, 2, 3] |&gt; Enum.map(fn x -&gt; x * x end) |&gt; Enum.sum()</code> devolve {{0}}.</p>',
        lacunas: [
          { aceitas: ['14', 'catorze', 'quatorze'] },
        ],
        explicacao: '<p>Os quadrados são 1, 4 e 9, que somam 14.</p>',
        verificacao: 'iex> [1, 2, 3] |> Enum.map(fn x -> x * x end) |> Enum.sum()\n14',
      }),
      q('ex00-a07', {
        id: 'ex00-q21', tipo: 'vf', conceito: 'Programação funcional',
        enunciado: '<p>Marque verdadeiro ou falso.</p>',
        afirmacoes: [
          { texto: '<code>x |&gt; f(a)</code> é o mesmo que <code>f(x, a)</code>.', valor: true },
          { texto: 'Uma função que lê o relógio é pura, desde que não escreva nada na tela.', valor: false },
        ],
        explicacao: '<p>O pipe põe o valor como primeiro argumento. Ler o relógio faz o resultado mudar com as mesmas entradas.</p>',
      }),
      q('ex00-a08', {
        id: 'ex00-q22', tipo: 'multipla', conceito: 'Caso base',
        enunciado: '<p>O que acontece com uma função recursiva cujo caso base nunca é alcançado?</p>',
        opcoes: [
          { texto: 'Ela não termina: as chamadas se acumulam até a memória acabar.', correta: true },
          { texto: 'Ela devolve zero.' },
          { texto: 'O compilador sempre recusa o código.' },
          { texto: 'Ela executa uma única vez.' },
        ],
        explicacao: '<p>Sem caso base alcançável, a recursão não para. O compilador não tem como perceber isso em geral.</p>',
      }),
      q('ex00-a08', {
        id: 'ex00-q23', tipo: 'lacunas', conceito: 'Recursão', formato: 'html',
        enunciado: '<p>Com o módulo <code>Recursion</code> da aula 8, complete.</p>',
        modelo: '<p><code>Recursion.factorial(4)</code> devolve {{0}}. <code>Recursion.sum([])</code> devolve {{1}}.</p>',
        lacunas: [
          { aceitas: ['24'] },
          { aceitas: ['0'] },
        ],
        explicacao: '<p>4 × 3 × 2 × 1 = 24. A lista vazia é o caso base de <code>sum</code> e devolve 0.</p>',
        verificacao: 'iex> Recursion.factorial(4)\n24\niex> Recursion.sum([])\n0',
      }),
      q('ex00-a08', {
        id: 'ex00-q24', tipo: 'ordenar', conceito: 'Substituição', codigo: true,
        enunciado: '<p>Ordene a avaliação de <code>factorial(2)</code> por substituição.</p>',
        itens: ['factorial(2)', '2 * factorial(1)', '2 * (1 * factorial(0))', '2 * (1 * 1)', '2'],
        explicacao: '<p>As chamadas descem até o caso base, <code>factorial(0)</code> = 1, e as multiplicações são feitas na volta.</p>',
        verificacao: 'iex> Recursion.factorial(2)\n2',
      }),
    ],
  };
})(globalThis.AC);
