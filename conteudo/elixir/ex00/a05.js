/* Elixir, Módulo 00, aula 5 — Estruturas de controle */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, passos } = AC.h.para('pt');

  AC.util.registrarAula({
    id: 'ex00-a05',
    modulo: 'ex00',
    numero: 5,
    titulo: 'Estruturas de controle',
    minutos: 35,
    referencias: [
      'Corrado Böhm e Giuseppe Jacopini, <cite>Flow diagrams, Turing machines and languages with only two formation rules</cite>, Communications of the ACM, v. 9, n. 5, 1966',
      'Edsger W. Dijkstra, <cite>Go To Statement Considered Harmful</cite>, Communications of the ACM, v. 11, n. 3, 1968',
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, cap. 10 (<cite>Processing Collections—Enum and Stream</cite>) e cap. 12 (<cite>Control Flow</cite>)',
      '<cite>Elixir in Action</cite>, 2ª ed., Saša Jurić, cap. 3 (<cite>Control flow</cite>)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Reconhecer as três estruturas de controle: sequência, decisão e repetição.</li>
          <li>Escrever decisões em pseudocódigo e em Elixir, com <code>if</code> e <code>cond</code>.</li>
          <li>Entender por que o Elixir não tem laços que mudam variáveis, e como ele repete sem eles.</li>
          <li>Usar <code>Enum.map</code>, <code>Enum.filter</code> e <code>Enum.reduce</code> para transformar
          coleções.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a02">Aula 2</a> (algoritmos e fluxogramas), <a href="#aula-ex00-a03">aula 3</a>
        (condições lógicas) e <a href="#aula-ex00-a04">aula 4</a> (valores não mudam).</p>`,

      introducao: `
        <p>Lavar a louça depois do jantar tem as três coisas que qualquer programa tem. Há uma
        <strong>sequência</strong>: molhar, ensaboar, enxaguar, pôr no escorredor. Há <strong>decisões</strong>: se
        a panela está engordurada, deixar de molho. E há <strong>repetição</strong>: fazer isso para cada prato
        da pia.</p>
        <p>Uma descoberta da década de 1960 é que essas três bastam: qualquer algoritmo pode ser escrito só com
        sequência, decisão e repetição. Esta aula apresenta as três e mostra uma surpresa do Elixir: ele repete sem
        nunca mudar o valor de nada.</p>`,

      teoria: `
        <p>As ${t('estrutura-de-controle', 'estruturas de controle')} decidem a ordem em que os passos de um
        algoritmo acontecem:</p>
        <ul>
          <li><strong>Sequência:</strong> um passo depois do outro, na ordem escrita.</li>
          <li><strong>Decisão</strong> (ou seleção): um caminho ou outro, conforme uma condição. Pode ter duas
          alternativas (se, senão) ou várias.</li>
          <li><strong>Repetição</strong> (ou ${t('laco', 'laço')}): os mesmos passos de novo, enquanto uma condição
          valer ou para cada elemento de uma coleção.</li>
        </ul>
        <p>Em 1966, Corrado Böhm e Giuseppe Jacopini provaram que essas três são suficientes para expressar
        qualquer algoritmo. Em 1968, Edsger Dijkstra publicou a carta <cite>Go To Statement Considered
        Harmful</cite>, contra o uso de saltos livres no código. As duas ideias juntas deram origem à
        <strong>programação estruturada</strong>, em que o fluxo do programa é feito só de blocos com uma entrada e
        uma saída.</p>
        <p>A repetição clássica das linguagens imperativas depende de uma variável que muda: um contador que sobe
        a cada volta, um total que vai acumulando. Em Elixir, os valores não mudam. A repetição é feita de outro
        jeito: <strong>transformando coleções inteiras</strong> com funções prontas, ou com
        <strong>recursão</strong>, o assunto da aula 8. O que faz o papel do total que acumula é um
        ${t('acumulador', 'acumulador')}: um valor que cada etapa recebe e, a partir dele, devolve um novo.</p>`,

      tecnica: `
        <p><strong>Decisão com duas alternativas.</strong> Em pseudocódigo:</p>
        ${codigo(`
          SE idade >= 18 ENTÃO
            SAÍDA: "adulto"
          SENÃO
            SAÍDA: "menor"
          FIM SE`, { lang: 'pseudo' })}
        <p>Em Elixir, o <code>if</code> é uma expressão: ele devolve o valor do caminho escolhido.</p>
        ${codigo(`
          iex> age = 20
          20
          iex> if age >= 18, do: "adult", else: "minor"
          "adult"`, { lang: 'iex' })}
        <p><strong>Decisão com várias alternativas.</strong> O <code>cond</code> testa as condições de cima para
        baixo e usa a primeira verdadeira. O último caso, <code>true</code>, pega tudo o que sobrou.</p>
        ${codigo(`
          iex> grade = 7.5
          7.5
          iex> cond do
          ...>   grade >= 9 -> "A"
          ...>   grade >= 7 -> "B"
          ...>   grade >= 5 -> "C"
          ...>   true -> "D"
          ...> end
          "B"`, { lang: 'iex' })}
        <p>As linhas com <code>...&gt;</code> são a continuação de uma expressão que ocupa várias linhas.</p>
        <p><strong>Repetição.</strong> Em pseudocódigo, um laço que soma os números de uma lista muda o valor de
        <code>total</code> a cada volta:</p>
        ${codigo(`
          total ← 0
          PARA CADA número n na lista FAÇA
            total ← total + n
          FIM PARA
          SAÍDA: total`, { lang: 'pseudo' })}
        <p>Em Elixir, a repetição sobre coleções usa o módulo <code>Enum</code>. Cada função recebe a coleção e uma
        ${t('funcao-anonima', 'função anônima')}, escrita <code>fn parâmetros -&gt; corpo end</code>, que diz o que
        fazer com cada elemento:</p>
        ${codigo(`
          iex> Enum.map([1, 2, 3], fn x -> x * 10 end)
          [10, 20, 30]
          iex> Enum.filter([1, 2, 3, 4, 5, 6], fn x -> rem(x, 2) == 0 end)
          [2, 4, 6]
          iex> Enum.reduce([1, 2, 3, 4], 0, fn x, acc -> acc + x end)
          10`, { lang: 'iex' })}
        <ul>
          <li><code>map</code> transforma cada elemento e devolve uma lista nova, do mesmo tamanho.</li>
          <li><code>filter</code> mantém só os elementos para os quais a função devolve <code>true</code>.</li>
          <li><code>reduce</code> percorre a lista levando um acumulador: começa em 0, e a cada elemento a função
          recebe o elemento e o acumulador atual e devolve o próximo acumulador. É o laço de soma sem nenhuma
          variável mudando.</li>
        </ul>
        <p>Quando o objetivo é um efeito, como escrever na tela, e não um valor, usa-se <code>Enum.each</code>:</p>
        ${codigo(`
          iex> Enum.each(["Ana", "Bia"], fn name -> IO.puts("Hello, #{name}") end)
          Hello, Ana
          Hello, Bia
          :ok`, { lang: 'iex' })}`,

      exemplos: `
        <p><strong>Soma dos pares de 1 a 6.</strong> O imperativo diria: "total começa em 0; para cada número de 1
        a 6, se for par, some ao total". O funcional diz: "dos números de 1 a 6, fique com os pares e some".</p>
        ${codigo(`
          iex> 1..6 |> Enum.filter(fn n -> rem(n, 2) == 0 end) |> Enum.sum()
          12`, { lang: 'iex' })}
        <p><code>1..6</code> é um intervalo (<em>range</em>): os inteiros de 1 a 6. O pipe da aula 1 encadeia as
        etapas: os pares são 2, 4 e 6, e a soma é 12.</p>

        <p><strong>O maior valor, do jeito funcional.</strong> O algoritmo <code>maior_valor</code> da aula 2 trocava
        o valor de <code>maior</code> a cada número maior. Com <code>reduce</code>, o acumulador faz esse papel.
        Sem o valor inicial, o <code>reduce</code> começa pelo primeiro elemento, exatamente como o pseudocódigo:</p>
        ${codigo(`
          iex> [4, 9, 2, 7] |> Enum.reduce(fn n, largest -> if n > largest, do: n, else: largest end)
          9`, { lang: 'iex' })}
        <p>A cada passo, a função devolve o maior entre o número atual e o maior até agora. Nenhum valor é
        alterado: cada chamada recebe um acumulador e devolve outro.</p>

        <p><strong>Contagem regressiva.</strong> Escrever 3, 2, 1:</p>
        ${codigo(`
          iex> Enum.each(Enum.reverse(1..3), fn n -> IO.puts(n) end)
          3
          2
          1
          :ok`, { lang: 'iex' })}`,

      interno: `
        <p>Um laço ENQUANTO, desenhado como fluxograma, é uma decisão com uma seta que volta para trás:</p>
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 260" role="img" aria-labelledby="x05d-t x05d-d">
            <title id="x05d-t">Fluxograma de uma repetição</title>
            <desc id="x05d-d">Início, contador recebe 1, decisão: contador é menor ou igual a 3? Se sim, escrever o contador, somar 1 ao contador e voltar à decisão. Se não, fim.</desc>
            <defs><marker id="x05d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa" x="20" y="100" width="90" height="36" rx="18"/>
            <text class="d-texto" x="65" y="123" text-anchor="middle">início</text>
            <rect class="d-caixa" x="140" y="96" width="120" height="44" rx="6"/>
            <text class="d-codigo" x="200" y="123" text-anchor="middle">c ← 1</text>
            <path class="d-caixa d-destaque" d="M370 70L450 118L370 166L290 118Z"/>
            <text class="d-codigo" x="370" y="123" text-anchor="middle">c ≤ 3?</text>
            <path class="d-caixa" d="M300 200H460L444 240H284Z"/>
            <text class="d-texto" x="372" y="225" text-anchor="middle">escrever c</text>
            <rect class="d-caixa" x="490" y="200" width="130" height="40" rx="6"/>
            <text class="d-codigo" x="555" y="225" text-anchor="middle">c ← c + 1</text>
            <rect class="d-caixa" x="530" y="100" width="90" height="36" rx="18"/>
            <text class="d-texto" x="575" y="123" text-anchor="middle">fim</text>
            <path class="d-seta" d="M110 118H138" marker-end="url(#x05d-p)"/>
            <path class="d-seta" d="M260 118H288" marker-end="url(#x05d-p)"/>
            <path class="d-seta" d="M450 118H528" marker-end="url(#x05d-p)"/>
            <text class="d-texto-2" x="488" y="108" text-anchor="middle">não</text>
            <path class="d-seta" d="M370 166V198" marker-end="url(#x05d-p)"/>
            <text class="d-texto-2" x="388" y="186">sim</text>
            <path class="d-seta" d="M460 220H488" marker-end="url(#x05d-p)"/>
            <path class="d-seta" d="M555 200V180H420V40H370V68" marker-end="url(#x05d-p)"/>
          </svg>
          <figcaption>A seta que sobe é o laço: depois de somar 1, o fluxo volta à decisão. Se a condição nunca ficar falsa, o laço não termina.</figcaption>
        </figure>
        <p>Esse desenho depende de <code>c</code> mudar de valor. O <code>Enum.reduce</code> chega ao mesmo
        resultado sem isso: o acumulador de cada etapa é um valor novo, passado para a próxima. Acompanhe a soma de
        <code>[1, 2, 3, 4]</code>:</p>
        ${passos('Enum.reduce([1, 2, 3, 4], 0, fn x, acc -> acc + x end)', [
          { codigo: 'Enum.reduce([1, 2, 3, 4], 0, fn x, acc -> acc + x end)', html: '<p>O acumulador inicial é 0. A função será chamada uma vez para cada elemento.</p>' },
          { codigo: '0 + 1', html: '<p>Primeiro elemento: <code>x</code> é 1 e <code>acc</code> é 0. A função devolve 1, que será o acumulador da próxima chamada.</p>' },
          { codigo: '1 + 2', html: '<p><code>x</code> é 2 e <code>acc</code> é 1. Resultado: 3.</p>' },
          { codigo: '3 + 3', html: '<p><code>x</code> é 3 e <code>acc</code> é 3. Resultado: 6.</p>' },
          { codigo: '6 + 4', html: '<p><code>x</code> é 4 e <code>acc</code> é 6. Resultado: 10.</p>' },
          { codigo: '10', html: '<p>A lista acabou, e o último acumulador é o resultado. Cada chamada recebeu um valor e devolveu outro; nada foi alterado no caminho.</p>' },
        ])}
        <p>Por dentro, o <code>Enum.reduce</code> é escrito com recursão: uma função que trata o primeiro elemento e
        chama a si mesma para o resto. A aula 8 mostra como isso funciona.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Validação.</strong> Decisões em cadeia: se o campo está vazio, um erro; se o formato está
          errado, outro; senão, segue.</li>
          <li><strong>Relatórios.</strong> De todos os pedidos do mês, fique com os pagos (<code>filter</code>), pegue
          o valor de cada um (<code>map</code>) e some (<code>reduce</code>). Bancos de dados fazem o mesmo com
          <code>WHERE</code>, colunas e <code>SUM</code>.</li>
          <li><strong>Processamento em larga escala.</strong> O modelo MapReduce, usado para processar grandes volumes
          de dados em muitos computadores, leva o nome de duas dessas operações.</li>
          <li><strong>Menus e fluxos de atendimento.</strong> "Digite 1 para saldo, 2 para extrato" é um
          <code>cond</code> ou um <code>case</code>.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Laço infinito.</strong> Num ENQUANTO, esquecer de avançar o contador faz a condição nunca ficar
          falsa.</li>
          <li><strong>Erro de um a mais ou a menos.</strong> Usar <code>&lt;</code> no lugar de <code>&lt;=</code> e
          perder o último elemento, ou começar do 0 quando era do 1.</li>
          <li><strong>Esquecer o caso que sobra.</strong> Um <code>cond</code> sem o <code>true</code> final dá erro
          quando nenhuma condição vale.</li>
          <li><strong>Tentar acumular mudando uma variável dentro do <code>Enum.each</code>.</strong> É o erro mais
          comum de quem vem de outras linguagens:</li>
        </ul>
        ${codigo(`
          iex> total = 0
          0
          iex> Enum.each([1, 2, 3], fn x -> total = total + x end)
          :ok
          iex> total
          0`, { lang: 'iex' })}
        <p>O <code>total</code> de dentro da função é um nome novo, que só existe ali; o de fora continua 0. O
        próprio compilador avisa que o <code>total</code> de dentro nunca é usado. Para acumular, use
        <code>Enum.reduce</code> ou <code>Enum.sum</code>.</p>`,

      boasPraticas: `
        <ul>
          <li>Prefira <code>cond</code> a vários <code>if</code> aninhados quando houver mais de duas alternativas.</li>
          <li>Faça todos os caminhos de uma decisão devolverem o mesmo tipo de valor.</li>
          <li>Escolha a função de <code>Enum</code> pelo que ela diz: <code>map</code> transforma,
          <code>filter</code> seleciona, <code>reduce</code> resume. Quem lê entende a intenção sem seguir o
          laço.</li>
          <li>Use <code>Enum.each</code> só para efeitos, como escrever na tela; para calcular algo, use as outras.</li>
          <li>Teste os limites: lista vazia, um elemento, o primeiro e o último.</li>
        </ul>`,

      guiados: ['ex00-a05-e01', 'ex00-a05-e02', 'ex00-a05-e03'],
      independentes: ['ex00-a05-e04', 'ex00-a05-e05'],

      desafio: {
        exercicio: 'ex00-a05-d1',
        texto: '<p>Siga uma esteira com filtro, transformação e soma, e calcule o que sai no fim.</p>',
      },

      revisao: `
        <ul>
          <li>Sequência, decisão e repetição bastam para escrever qualquer algoritmo.</li>
          <li>Em Elixir, <code>if</code> e <code>cond</code> são expressões e devolvem um valor.</li>
          <li>A repetição usa <code>Enum</code> (ou recursão), nunca uma variável que muda.</li>
          <li><code>map</code> transforma, <code>filter</code> seleciona, <code>reduce</code> resume com um acumulador.</li>
          <li>Mudar um nome dentro de <code>Enum.each</code> não altera o nome de fora.</li>
        </ul>
        <details class="recordar"><summary>Quais são as três estruturas de controle?</summary>
          <div><p>Sequência, decisão (seleção) e repetição.</p></div></details>
        <details class="recordar"><summary>O que o <code>reduce</code> usa no lugar de uma variável que vai somando?</summary>
          <div><p>Um acumulador: cada chamada da função recebe o acumulador atual e devolve o próximo.</p></div></details>
        <details class="recordar"><summary>Por que o <code>total</code> continua 0 depois do <code>Enum.each</code>?</summary>
          <div><p>Porque o <code>total</code> de dentro da função é outro nome, vinculado só ali. O de fora nunca muda.</p></div></details>
        <p>A avaliação do Módulo 00 tem três questões sobre esta aula.</p>`,
    },
  }, [
    {
      id: 'ex00-a05-e01',
      tipo: 'multipla',
      conceito: 'Estruturas de controle',
      dificuldade: 1,
      enunciado: '<p>"Pedir a senha de novo enquanto ela estiver errada." Qual estrutura de controle essa frase descreve?</p>',
      opcoes: [
        { texto: 'Repetição', correta: true },
        { texto: 'Sequência', feedback: 'A sequência executa cada passo uma vez. Aqui o pedido pode acontecer várias vezes.' },
        { texto: 'Decisão', feedback: 'Há uma condição, mas ela controla quantas vezes os passos se repetem.' },
        { texto: 'Nenhuma: é só uma entrada de dados.', feedback: 'A palavra "enquanto" indica outra coisa.' },
      ],
      dicas: [
        'Repare na palavra "enquanto".',
        'Quantas vezes a senha pode ser pedida?',
        'Passos que acontecem de novo e de novo formam um...',
      ],
      explicacao: '<p>É uma repetição: os mesmos passos acontecem de novo enquanto a condição (senha errada) valer.</p>',
    },
    {
      id: 'ex00-a05-e02',
      tipo: 'lacunas',
      conceito: 'map e filter',
      dificuldade: 1,
      enunciado: '<p>Complete com o que o IEx mostra.</p>',
      formato: 'html',
      modelo: `<p><code>Enum.map([1, 2, 3], fn x -&gt; x * 2 end)</code> mostra {{0}}.</p>
        <p><code>Enum.filter([5, 8, 11, 14], fn x -&gt; x &gt; 10 end)</code> mostra {{1}}.</p>`,
      lacunas: [
        { aceitas: ['[2, 4, 6]', '[2,4,6]'] },
        { aceitas: ['[11, 14]', '[11,14]'] },
      ],
      dicas: [
        'map aplica a função a cada elemento e devolve uma lista do mesmo tamanho.',
        'filter mantém só os elementos para os quais a condição é verdadeira.',
        'Escreva a resposta como uma lista, entre colchetes.',
      ],
      explicacao: '<p><code>map</code> dobra cada número: <code>[2, 4, 6]</code>. <code>filter</code> fica com os maiores que 10: <code>[11, 14]</code>.</p>',
      verificacao: 'iex> Enum.map([1, 2, 3], fn x -> x * 2 end)\n[2, 4, 6]\niex> Enum.filter([5, 8, 11, 14], fn x -> x > 10 end)\n[11, 14]',
    },
    {
      id: 'ex00-a05-e03',
      tipo: 'multipla',
      conceito: 'if como expressão',
      dificuldade: 2,
      enunciado: `<p>O que esta linha devolve?</p>${AC.h.codigo('iex> if 3 > 5, do: :yes, else: :no', { lang: 'iex' })}`,
      opcoes: [
        { texto: '<code>:no</code>', correta: true },
        { texto: '<code>:yes</code>', feedback: '3 > 5 é falso, então o caminho escolhido é o do else.' },
        { texto: '<code>false</code>', feedback: 'false é o valor da condição, mas o if devolve o valor do caminho escolhido.' },
        { texto: 'Nada: o if só executa, não devolve valor.', feedback: 'Em Elixir, o if é uma expressão e sempre devolve um valor.' },
      ],
      dicas: [
        'Avalie primeiro a condição.',
        'Condição falsa leva ao else.',
        'O if devolve o valor do caminho escolhido.',
      ],
      explicacao: '<p><code>3 &gt; 5</code> é falso, então o <code>if</code> devolve o valor do <code>else</code>: o átomo <code>:no</code>.</p>',
      verificacao: 'iex> if 3 > 5, do: :yes, else: :no\n:no',
    },
    {
      id: 'ex00-a05-e04',
      tipo: 'lacunas',
      conceito: 'Acumulador do reduce',
      dificuldade: 3,
      enunciado: `<p>Acompanhe o acumulador nesta redução.</p>${AC.h.codigo('iex> Enum.reduce([5, 1, 4], 0, fn x, acc -> acc + x end)', { lang: 'iex' })}`,
      formato: 'html',
      modelo: '<p>Depois do 5, o acumulador vale {{0}}. Depois do 1, vale {{1}}. O resultado final é {{2}}.</p>',
      lacunas: [
        { aceitas: ['5'] },
        { aceitas: ['6'] },
        { aceitas: ['10'] },
      ],
      dicas: [
        'O acumulador começa em 0.',
        'A cada elemento, o novo acumulador é acc + x.',
        '0 + 5, depois 5 + 1, depois 6 + 4.',
      ],
      explicacao: '<p>0 + 5 = 5; 5 + 1 = 6; 6 + 4 = 10. O último acumulador é o resultado.</p>',
      verificacao: 'iex> Enum.reduce([5, 1, 4], 0, fn x, acc -> acc + x end)\n10\niex> Enum.scan([5, 1, 4], fn x, acc -> acc + x end)\n[5, 6, 10]',
    },
    {
      id: 'ex00-a05-e05',
      tipo: 'multipla',
      conceito: 'Depuração de repetições',
      dificuldade: 4,
      enunciado: `<p>Alguém quer somar uma lista e escreve:</p>
        ${AC.h.codigo(`
          iex> total = 0
          0
          iex> Enum.each([1, 2, 3], fn x -> total = total + x end)
          :ok
          iex> total
          0`, { lang: 'iex' })}
        <p>Por que <code>total</code> continua 0?</p>`,
      opcoes: [
        { texto: 'O total de dentro da função é um nome novo, que só existe ali; o total de fora nunca foi alterado. Para somar, use Enum.reduce ou Enum.sum.', correta: true },
        { texto: 'Porque Enum.each não executou a função.', feedback: 'Executou três vezes. O problema é para onde vai o resultado.' },
        { texto: 'Porque faltou escrever total = total + x fora da função.', feedback: 'Fora da função não existe um x. A forma certa é acumular com reduce.' },
        { texto: 'Porque listas não podem ser somadas em Elixir.', feedback: 'Podem: Enum.sum([1, 2, 3]) dá 6.' },
      ],
      dicas: [
        'Releia a aula 4: valores não mudam, nomes são revinculados.',
        'Uma vinculação dentro de uma função vale só dentro dela.',
        'Que função de Enum leva um acumulador de uma etapa para a outra?',
      ],
      explicacao: '<p>Cada chamada da função cria um <code>total</code> próprio e o descarta ao terminar. Para acumular, o valor precisa ser devolvido e passado adiante: é o que o <code>Enum.reduce([1, 2, 3], 0, fn x, acc -&gt; acc + x end)</code> faz.</p>',
      verificacao: 'iex> Enum.reduce([1, 2, 3], 0, fn x, acc -> acc + x end)\n6\niex> Enum.sum([1, 2, 3])\n6',
    },
    {
      id: 'ex00-a05-d1',
      tipo: 'lacunas',
      conceito: 'Filtrar, transformar e resumir',
      dificuldade: 5,
      enunciado: `<p>Calcule à mão o resultado desta esteira.</p>
        ${AC.h.codigo(`
          1..10
          |> Enum.filter(fn n -> rem(n, 3) == 0 end)
          |> Enum.map(fn n -> n * n end)
          |> Enum.sum()`, { lang: 'elixir' })}`,
      formato: 'html',
      modelo: '<p>O <code>filter</code> deixa passar {{0}} números. O resultado final é {{1}}.</p>',
      lacunas: [
        { aceitas: ['3', 'três', 'tres'] },
        { aceitas: ['126'] },
      ],
      dicas: [
        'Primeiro, quais números de 1 a 10 têm resto 0 na divisão por 3?',
        'Depois, eleve cada um deles ao quadrado.',
        'Os quadrados são 9, 36 e 81.',
      ],
      explicacao: '<p>Os múltiplos de 3 entre 1 e 10 são 3, 6 e 9. Os quadrados são 9, 36 e 81, que somam 126.</p>',
      verificacao: 'iex> 1..10 |> Enum.filter(fn n -> rem(n, 3) == 0 end) |> Enum.map(fn n -> n * n end) |> Enum.sum()\n126',
    },
  ], 'pt');
})(globalThis.AC);
