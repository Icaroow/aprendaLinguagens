/* Elixir, Módulo 00, aula 8 — Recursividade */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, passos } = AC.h.para('pt');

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
    titulo: 'Recursividade',
    minutos: 40,
    referencias: [
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, cap. 7 (<cite>Lists and Recursion</cite>)',
      '<cite>Elixir: do zero à concorrência</cite>, Tiago Davi, cap. 5 (seções 5.1, <cite>Head e tail</cite>, e 5.4, <cite>Recursividade</cite>)',
      'Guia oficial do Elixir, <cite>Getting Started</cite>, seção <cite>Recursion</cite>',
      'Guia de eficiência do Erlang/OTP, <cite>The Seven Myths of Erlang Performance</cite> (recursão de cauda)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Definir recursão e identificar o caso base e o caso recursivo de uma função.</li>
          <li>Acompanhar uma chamada recursiva por substituição e entender a pilha de chamadas.</li>
          <li>Percorrer listas com a forma cabeça e cauda, <code>[head | tail]</code>.</li>
          <li>Reconhecer a recursão de cauda, com acumulador, e saber quando ela importa.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a05">Aula 5</a> (repetição e acumulador) e <a href="#aula-ex00-a07">aula 7</a>
        (funções puras). Ajuda reler o <code>Enum.reduce</code> da aula 5, que por dentro é recursivo.</p>`,

      introducao: `
        <p>Você está no fim de uma fila longa e quer saber em que posição está, mas não enxerga o começo. Então
        pergunta para a pessoa da frente: "qual é a sua posição?". Ela também não sabe, e pergunta para a da frente
        dela. A pergunta vai passando até chegar à primeira pessoa, que responde: "sou a 1". A resposta volta: a
        segunda diz "então sou a 2", a terceira "sou a 3", até chegar em você.</p>
        <p>Ninguém precisou contar a fila inteira. Cada pessoa resolveu um problema menor (perguntar para a da frente)
        e somou 1. E houve uma pessoa que sabia a resposta sem perguntar: a primeira. Essas duas peças, um problema
        menor do mesmo tipo e um caso que se resolve direto, são toda a recursão.</p>`,

      teoria: `
        <p>Uma função é <strong>${t('recursao', 'recursiva')}</strong> quando chama a si mesma. Para funcionar, ela
        precisa de duas partes:</p>
        <ul>
          <li>O <strong>${t('caso-base', 'caso base')}</strong>: uma entrada para a qual a resposta é conhecida sem nova
          chamada. Na fila, a primeira pessoa.</li>
          <li>O <strong>caso recursivo</strong>: a função resolve uma parte e chama a si mesma com um problema menor,
          que se aproxima do caso base.</li>
        </ul>
        <p>O exemplo clássico é o fatorial: <em>n!</em> é o produto de 1 até <em>n</em>. Ele tem uma definição
        recursiva natural: 0! = 1 (caso base) e <em>n</em>! = <em>n</em> × (<em>n</em> − 1)! (caso recursivo). Assim,
        4! = 4 × 3! = 4 × 3 × 2! = ... = 24.</p>
        <p>Listas também têm uma definição recursiva: uma lista é vazia, ou é um primeiro elemento (a
        <strong>cabeça</strong>) seguido de outra lista (a <strong>cauda</strong>). Por isso, quase toda função sobre
        listas tem um caso para a lista vazia e outro para cabeça e cauda.</p>
        <p>Cada chamada que ainda espera um resultado fica guardada na ${t('pilha-de-chamadas', 'pilha de chamadas')},
        com o que falta fazer quando a resposta chegar. Uma recursão sem caso base, ou que nunca chega a ele, não
        termina: a pilha cresce até a memória acabar.</p>
        <p>Em Elixir, recursão não é um truque avançado: é a forma básica de repetir. As funções do <code>Enum</code>
        que você usou nas aulas anteriores são escritas assim por dentro.</p>`,

      tecnica: `
        <p>Em Elixir, uma função pode ter várias <strong>cláusulas</strong>, cada uma para um formato de entrada. Ao
        chamar a função, a BEAM testa as cláusulas de cima para baixo e usa a primeira que combina. Esse mecanismo, o
        casamento de padrões, é estudado a fundo nos Módulos 02 e 04; aqui ele serve para separar o caso base do caso
        recursivo.</p>
        ${codigo(modulo, { lang: 'elixir', titulo: 'recursion.ex' })}
        <ul>
          <li><code>def factorial(0)</code> só combina com o número 0: é o caso base.</li>
          <li><code>def factorial(n) when n &gt; 0</code> combina com qualquer número maior que zero. O
          <code>when</code> é uma guarda: uma condição extra para a cláusula valer.</li>
          <li><code>def sum([])</code> combina com a lista vazia. <code>def sum([head | tail])</code> combina com
          qualquer lista com pelo menos um elemento, separando a cabeça da cauda.</li>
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
        <p>A forma <code>[head | tail]</code> também funciona fora das funções:</p>
        ${codigo(`
          iex> [head | tail] = [3, 5, 2]
          [3, 5, 2]
          iex> head
          3
          iex> tail
          [5, 2]`, { lang: 'iex' })}
        <p>Com a guarda <code>when n &gt; 0</code>, um número negativo não combina com nenhuma cláusula, e o erro
        aparece na hora, em vez de uma recursão sem fim:</p>
        ${codigo(`
          iex> Recursion.factorial(-1)
          ** (FunctionClauseError) no function clause matching in Recursion.factorial/1`, { lang: 'iex' })}`,

      exemplos: `
        <p><strong>Somar uma lista, por substituição.</strong> Trocando cada chamada pela cláusula que combina:</p>
        ${codigo(`
          Recursion.sum([3, 5, 2])
          3 + Recursion.sum([5, 2])
          3 + (5 + Recursion.sum([2]))
          3 + (5 + (2 + Recursion.sum([])))
          3 + (5 + (2 + 0))
          10`, { lang: 'expr' })}
        <p>As somas só acontecem na volta, depois que a lista vazia responde 0. Até lá, cada chamada espera.</p>

        <p><strong>Recursão de cauda.</strong> Uma chamada é <em>de cauda</em> quando é a última coisa que a função
        faz: não sobra nenhuma conta para depois. Para isso, o resultado parcial vai num acumulador, como no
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
        <p>A função pública <code>sum/1</code> só começa o trabalho com o acumulador em 0. A privada,
        <code>defp</code>, faz a recursão. Na ${t('recursao-de-cauda', 'recursão de cauda')}, a BEAM não precisa
        guardar nada na pilha: a nova chamada simplesmente ocupa o lugar da anterior. Um milhão de elementos ou um
        bilhão, a memória usada pela pilha é a mesma.</p>
        ${nota('nota', `<p>Isso não quer dizer que a recursão de cauda seja sempre mais rápida. O guia de eficiência
        do Erlang mostra que, para percorrer listas e montar resultados, a versão comum costuma ter desempenho
        parecido. Onde a recursão de cauda é indispensável é nos laços que não terminam, como um servidor que espera
        mensagens para sempre, assunto do Módulo 11.</p>`, 'Mito comum')}`,

      interno: `
        <p>Acompanhe <code>factorial(4)</code> por substituição. Antes de avançar, tente prever a próxima linha:</p>
        ${passos('Recursion.factorial(4)', [
          { codigo: 'Recursion.factorial(4)', html: '<p>4 não é 0, então vale a segunda cláusula: <code>4 * factorial(3)</code>.</p>' },
          { codigo: '4 * factorial(3)', html: '<p>A multiplicação precisa esperar o resultado de <code>factorial(3)</code>. Essa espera fica na pilha.</p>' },
          { codigo: '4 * (3 * factorial(2))', html: '<p>Mais uma chamada, mais uma espera.</p>' },
          { codigo: '4 * (3 * (2 * factorial(1)))', html: '<p>A pilha tem agora três multiplicações pendentes.</p>' },
          { codigo: '4 * (3 * (2 * (1 * factorial(0))))', html: '<p><code>factorial(0)</code> combina com a primeira cláusula: é o caso base.</p>' },
          { codigo: '4 * (3 * (2 * (1 * 1)))', html: '<p>O caso base responde 1 sem nova chamada. A partir daqui, a pilha começa a se desfazer.</p>' },
          { codigo: '4 * (3 * (2 * 1))', html: '<p>1 × 1 = 1.</p>' },
          { codigo: '4 * (3 * 2)', html: '<p>2 × 1 = 2.</p>' },
          { codigo: '4 * 6', html: '<p>3 × 2 = 6.</p>' },
          { codigo: '24', html: '<p>4 × 6 = 24. Foram cinco chamadas: de <code>factorial(4)</code> até <code>factorial(0)</code>.</p>' },
        ])}
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 250" role="img" aria-labelledby="x08d-t x08d-d">
            <title id="x08d-t">Pilha de chamadas de sum([3, 5, 2])</title>
            <desc id="x08d-d">Quatro chamadas empilhadas, de baixo para cima: sum([3, 5, 2]) espera 3 mais o resultado de cima; sum([5, 2]) espera 5 mais; sum([2]) espera 2 mais; sum([]) devolve 0. Na volta, os resultados descem: 0, 2, 7 e 10.</desc>
            <defs><marker id="x08d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa d-destaque" x="20" y="20" width="330" height="40" rx="6"/>
            <text class="d-codigo" x="36" y="45">sum([])</text>
            <text class="d-texto-2" x="334" y="45" text-anchor="end">caso base: devolve 0</text>
            <rect class="d-caixa" x="20" y="70" width="330" height="40" rx="6"/>
            <text class="d-codigo" x="36" y="95">sum([2])</text>
            <text class="d-texto-2" x="334" y="95" text-anchor="end">espera: 2 + ?</text>
            <rect class="d-caixa" x="20" y="120" width="330" height="40" rx="6"/>
            <text class="d-codigo" x="36" y="145">sum([5, 2])</text>
            <text class="d-texto-2" x="334" y="145" text-anchor="end">espera: 5 + ?</text>
            <rect class="d-caixa" x="20" y="170" width="330" height="40" rx="6"/>
            <text class="d-codigo" x="36" y="195">sum([3, 5, 2])</text>
            <text class="d-texto-2" x="334" y="195" text-anchor="end">espera: 3 + ?</text>
            <path class="d-seta" d="M380 190V36" marker-end="url(#x08d-p)"/>
            <text class="d-texto-2" x="392" y="120">a pilha cresce</text>
            <path class="d-seta" d="M500 36V190" marker-end="url(#x08d-p)"/>
            <text class="d-texto-2" x="512" y="44">0</text>
            <text class="d-texto-2" x="512" y="94">2 + 0 = 2</text>
            <text class="d-texto-2" x="512" y="144">5 + 2 = 7</text>
            <text class="d-texto-2" x="512" y="194">3 + 7 = 10</text>
            <text class="d-texto-2" x="20" y="238">Cada caixa é uma chamada esperando a de cima. Na recursão de cauda, essa espera não existe.</text>
          </svg>
          <figcaption>A pilha cresce até o caso base e se desfaz devolvendo os resultados.</figcaption>
        </figure>`,

      aplicacoes: `
        <ul>
          <li><strong>Pastas dentro de pastas.</strong> Calcular o tamanho de uma pasta é somar os arquivos e, para cada
          subpasta, fazer a mesma coisa.</li>
          <li><strong>Estruturas em árvore.</strong> Páginas HTML, arquivos JSON, menus com submenus e árvores
          genealógicas são percorridos recursivamente.</li>
          <li><strong>Dividir para conquistar.</strong> Algoritmos de ordenação como o <em>merge sort</em> dividem a
          lista ao meio, ordenam cada metade recursivamente e juntam.</li>
          <li><strong>Servidores na BEAM.</strong> Um processo que atende pedidos é uma função que espera uma mensagem,
          responde e chama a si mesma em recursão de cauda, para sempre. É assim que o GenServer, do Módulo 12,
          funciona por dentro.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Esquecer o caso base.</strong> A função chama a si mesma sem parar.</li>
          <li><strong>Não se aproximar do caso base.</strong> Chamar <code>factorial(n)</code> em vez de
          <code>factorial(n - 1)</code>.</li>
          <li><strong>Caso base inalcançável.</strong> Uma função que desce de 2 em 2 a partir de um número ímpar pula
          o zero. É o assunto do desafio do módulo.</li>
          <li><strong>Cláusulas na ordem errada.</strong> Como a BEAM usa a primeira cláusula que combina, uma cláusula
          geral antes do caso base o torna inalcançável:</li>
        </ul>
        ${codigo(`
          defmodule Broken do
            def factorial(n), do: n * factorial(n - 1)
            def factorial(0), do: 1
          end`, { lang: 'elixir', verificar: false })}
        <p>O compilador avisa que a segunda cláusula nunca será usada (<em>this clause cannot match because a previous
        clause always matches</em>). Leia os avisos: eles apontam defeitos antes de o programa rodar.</p>`,

      boasPraticas: `
        <ul>
          <li>Escreva o caso base primeiro, e confira que toda chamada recursiva se aproxima dele.</li>
          <li>Use guardas, como <code>when n &gt; 0</code>, para recusar entradas inválidas com um erro claro.</li>
          <li>Para laços longos ou sem fim, use recursão de cauda com acumulador.</li>
          <li>Esconda a função com acumulador com <code>defp</code> e exponha uma função simples com
          <code>def</code>.</li>
          <li>No código do dia a dia, prefira as funções do <code>Enum</code> quando elas expressam a intenção; escreva
          recursão quando a estrutura do problema pedir.</li>
        </ul>`,

      guiados: ['ex00-a08-e01', 'ex00-a08-e02', 'ex00-a08-e03'],
      independentes: ['ex00-a08-e04', 'ex00-a08-e05'],

      desafio: {
        exercicio: 'ex00-a08-d1',
        texto: '<p>Complete uma função recursiva que conta os elementos de uma lista.</p>',
      },

      revisao: `
        <ul>
          <li>Recursão: uma função que chama a si mesma com um problema menor.</li>
          <li>Caso base resolve direto; caso recursivo se aproxima dele.</li>
          <li>Listas são vazias ou <code>[head | tail]</code>; funções sobre listas seguem essa forma.</li>
          <li>Chamadas pendentes ficam na pilha; sem caso base alcançável, a recursão não termina.</li>
          <li>Na recursão de cauda, a chamada é a última coisa feita, e a pilha não cresce.</li>
        </ul>
        <details class="recordar"><summary>Quais são as duas partes de toda função recursiva?</summary>
          <div><p>O caso base, que responde sem nova chamada, e o caso recursivo, que chama a função com um problema
          menor.</p></div></details>
        <details class="recordar"><summary>Em <code>[head | tail] = [7, 8, 9]</code>, quanto valem <code>head</code> e <code>tail</code>?</summary>
          <div><p><code>head</code> vale 7 e <code>tail</code> vale <code>[8, 9]</code>.</p></div></details>
        <details class="recordar"><summary>O que torna uma chamada recursiva "de cauda"?</summary>
          <div><p>Ser a última coisa que a função faz, sem nenhuma conta pendente para depois.</p></div></details>
        <p>Esta é a última aula do Módulo 00. Depois dela vêm o desafio do módulo, que rastreia uma recursão, e a
        avaliação, com três questões sobre esta aula.</p>`,
    },
  }, [
    {
      id: 'ex00-a08-e01',
      tipo: 'multipla',
      conceito: 'Caso base',
      dificuldade: 1,
      enunciado: '<p>Em <code>Recursion.sum</code>, qual cláusula é o caso base?</p>',
      opcoes: [
        { texto: '<code>def sum([]), do: 0</code>', correta: true },
        { texto: '<code>def sum([head | tail]), do: head + sum(tail)</code>', feedback: 'Essa chama a si mesma: é o caso recursivo.' },
        { texto: 'As duas.', feedback: 'Só uma responde sem chamar a função de novo.' },
        { texto: 'Nenhuma: sum não tem caso base.', feedback: 'Tem: a lista vazia.' },
      ],
      dicas: [
        'O caso base responde sem chamar a função de novo.',
        'Qual cláusula não tem sum do lado direito?',
        'Qual é a soma de uma lista vazia?',
      ],
      explicacao: '<p>A lista vazia tem soma 0, sem nenhuma nova chamada. É o caso base, aonde toda chamada acaba chegando.</p>',
    },
    {
      id: 'ex00-a08-e02',
      tipo: 'lacunas',
      conceito: 'Chamadas recursivas',
      dificuldade: 2,
      enunciado: '<p>Sobre <code>Recursion.factorial(3)</code>:</p>',
      formato: 'html',
      modelo: '<p>O resultado é {{0}}. Contando a chamada inicial e a de <code>factorial(0)</code>, a função é chamada {{1}} vezes.</p>',
      lacunas: [
        { aceitas: ['6', 'seis'] },
        { aceitas: ['4', 'quatro'] },
      ],
      dicas: [
        '3! = 3 × 2 × 1.',
        'As chamadas são factorial(3), factorial(2), ...',
        'Vá até factorial(0) e conte.',
      ],
      explicacao: '<p>3 × 2 × 1 × 1 = 6, com as chamadas factorial(3), factorial(2), factorial(1) e factorial(0): quatro.</p>',
      verificacao: 'iex> Recursion.factorial(3)\n6',
    },
    {
      id: 'ex00-a08-e03',
      tipo: 'ordenar',
      conceito: 'Substituição',
      dificuldade: 2,
      enunciado: '<p>Ordene a avaliação de <code>Recursion.sum([4, 1])</code> por substituição, da primeira linha à última.</p>',
      codigo: true,
      itens: [
        'Recursion.sum([4, 1])',
        '4 + Recursion.sum([1])',
        '4 + (1 + Recursion.sum([]))',
        '4 + (1 + 0)',
        '5',
      ],
      dicas: [
        'Comece pela chamada original.',
        'Cada passo troca uma chamada de sum pela cláusula que combina.',
        'O caso base, sum([]), vira 0.',
      ],
      explicacao: '<p>A cabeça vai saindo da lista até a lista vazia; então as somas são feitas na volta: 1 + 0 = 1, e 4 + 1 = 5.</p>',
      verificacao: 'iex> Recursion.sum([4, 1])\n5',
    },
    {
      id: 'ex00-a08-e04',
      tipo: 'multipla',
      conceito: 'Depuração de recursão',
      dificuldade: 4,
      enunciado: `<p>Esta função deveria calcular potências, como 2³ = 8:</p>
        ${AC.h.codigo(`
          defmodule Power do
            def power(_base, 0), do: 1
            def power(base, exp), do: base * power(base, exp)
          end`, { lang: 'elixir' })}
        <p>O que acontece com <code>Power.power(2, 3)</code>?</p>`,
      opcoes: [
        { texto: 'Nunca termina: exp continua 3 em todas as chamadas, e o caso base nunca é alcançado. A chamada deveria ser power(base, exp - 1).', correta: true },
        { texto: 'Devolve 8.', feedback: 'Siga as chamadas: power(2, 3) chama power(2, 3) de novo.' },
        { texto: 'Devolve 1, porque o caso base vem primeiro.', feedback: 'O caso base só combina quando exp é 0.' },
        { texto: 'O compilador recusa o módulo.', feedback: 'O código é válido; o erro é de lógica.' },
      ],
      dicas: [
        'Escreva as duas primeiras chamadas.',
        'O que muda de uma chamada para a próxima?',
        'Toda chamada recursiva precisa se aproximar do caso base.',
      ],
      explicacao: '<p>Sem diminuir <code>exp</code>, cada chamada é igual à anterior. Corrigindo para <code>base * power(base, exp - 1)</code>, a sequência é power(2, 3), power(2, 2), power(2, 1), power(2, 0), e o resultado é 2 × 2 × 2 × 1 = 8.</p>',
      verificacao: 'iex> defmodule PowerFixed do def power(_base, 0), do: 1; def power(base, exp), do: base * power(base, exp - 1) end\n\niex> PowerFixed.power(2, 3)\n8',
    },
    {
      id: 'ex00-a08-e05',
      tipo: 'lacunas',
      conceito: 'Recursão de cauda',
      dificuldade: 3,
      enunciado: '<p>Acompanhe o acumulador de <code>TailSum.sum([2, 4, 6])</code>. A primeira chamada privada é <code>sum([2, 4, 6], 0)</code>.</p>',
      formato: 'html',
      modelo: '<p>Depois do 2, o acumulador vale {{0}}. Depois do 4, vale {{1}}. Quando a lista fica vazia, a função devolve {{2}}.</p>',
      lacunas: [
        { aceitas: ['2'] },
        { aceitas: ['6'] },
        { aceitas: ['12'] },
      ],
      dicas: [
        'Cada chamada passa acc + head para a próxima.',
        'sum([4, 6], 2), depois sum([6], 6)...',
        'O caso base devolve o acumulador.',
      ],
      explicacao: '<p>sum([2, 4, 6], 0) → sum([4, 6], 2) → sum([6], 6) → sum([], 12) → 12. Nenhuma soma fica pendente: cada chamada já leva o total até ali.</p>',
      verificacao: 'iex> TailSum.sum([2, 4, 6])\n12',
    },
    {
      id: 'ex00-a08-d1',
      tipo: 'lacunas',
      conceito: 'Escrever uma recursão',
      dificuldade: 4,
      enunciado: '<p>Complete a função <code>size</code>, que conta os elementos de uma lista. <code>MyList.size([7, 8, 9])</code> deve dar 3.</p>',
      formato: 'codigo',
      lang: 'elixir',
      modelo: 'defmodule MyList do\n  def size([]), do: {{0}}\n  def size([_head | tail]), do: {{1}} + size({{2}})\nend',
      lacunas: [
        { aceitas: ['0'], exato: true },
        { aceitas: ['1'], exato: true },
        { aceitas: ['tail'], exato: true },
      ],
      dicas: [
        'Quantos elementos tem a lista vazia?',
        'Cada cabeça conta como um elemento; o valor dela não importa, por isso o nome começa com sublinhado.',
        'O resto da contagem é o tamanho da cauda.',
      ],
      explicacao: '<p>A lista vazia tem tamanho 0; uma lista com cabeça tem 1 a mais que a cauda. O sublinhado em <code>_head</code> avisa que o valor não é usado. O Elixir já traz essa função pronta: <code>length([7, 8, 9])</code>.</p>',
      verificacao: 'iex> defmodule MyList do def size([]), do: 0; def size([_head | tail]), do: 1 + size(tail) end\n\niex> MyList.size([7, 8, 9])\n3\niex> length([7, 8, 9])\n3',
    },
  ], 'pt');
})(globalThis.AC);
