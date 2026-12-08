/* Elixir, Módulo 00, aula 2 — Algoritmos, pseudocódigo e fluxogramas */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, passos } = AC.h.para('pt');

  const maiorValor = `
    ALGORITMO maior_valor
      ENTRADA: uma lista de números, com pelo menos um número
      maior ← o primeiro número da lista
      PARA CADA número n no restante da lista FAÇA
        SE n > maior ENTÃO
          maior ← n
        FIM SE
      FIM PARA
      SAÍDA: maior
    FIM`;

  AC.util.registrarAula({
    id: 'ex00-a02',
    modulo: 'ex00',
    numero: 2,
    titulo: 'Algoritmos, pseudocódigo e fluxogramas',
    minutos: 30,
    referencias: [
      'Donald E. Knuth, <cite>The Art of Computer Programming</cite>, vol. 1, seção 1.1 (<cite>Algorithms</cite>): as cinco propriedades de um algoritmo',
      'ISO 5807:1985, <cite>Information processing: documentation symbols and conventions</cite>: os símbolos de fluxograma',
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, cap. 1, seção <cite>Think Different(ly)</cite>',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Definir algoritmo e reconhecer as cinco propriedades que todo algoritmo precisa ter.</li>
          <li>Escrever um algoritmo em pseudocódigo, com entrada, passos e saída bem definidos.</li>
          <li>Ler e desenhar fluxogramas com os símbolos padronizados.</li>
          <li>Executar um algoritmo à mão com um teste de mesa e encontrar erros antes de escrever código.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a01">Aula 1: O que é programar</a>, principalmente o modelo de entrada,
        processamento e saída.</p>`,

      introducao: `
        <p>Você pede a alguém o caminho até a sua casa e recebe: "segue reto, vira na padaria, é perto". Para quem
        conhece o bairro, basta. Para quem nunca esteve lá, não: reto até onde? Qual padaria? Virar para que lado?
        Perto quanto?</p>
        <p>Agora compare: "saia da estação pela saída norte; ande 200 metros pela Rua A; na segunda esquina, vire à
        direita na Rua B; é o número 45, portão azul". Qualquer pessoa chega. A diferença entre as duas versões é a
        diferença entre uma ideia vaga e um algoritmo.</p>
        <p>O computador é o visitante que nunca esteve no bairro e não pode perguntar nada. Esta aula é sobre
        escrever instruções que funcionam para ele.</p>`,

      teoria: `
        <p>Um ${t('algoritmo', 'algoritmo')} é uma sequência finita de passos precisos que resolve um problema. Na
        formulação clássica de Donald Knuth, todo algoritmo tem cinco propriedades:</p>
        <ol>
          <li><strong>Finitude:</strong> termina depois de um número finito de passos.</li>
          <li><strong>Definição:</strong> cada passo é preciso, sem ambiguidade.</li>
          <li><strong>Entrada:</strong> recebe zero ou mais valores de entrada.</li>
          <li><strong>Saída:</strong> produz um ou mais resultados.</li>
          <li><strong>Efetividade:</strong> cada passo é simples o bastante para ser executado de verdade, até com
          lápis e papel.</li>
        </ol>
        <p>Antes de escrever código, é comum descrever o algoritmo de duas formas que não dependem de linguagem
        nenhuma:</p>
        <ul>
          <li>O <strong>${t('pseudocodigo', 'pseudocódigo')}</strong> escreve os passos em texto estruturado, perto da
          linguagem humana, com palavras-chave como SE, ENTÃO, ENQUANTO. Não existe um padrão único; o que importa é
          ser claro e consistente. Nesta trilha, as palavras-chave ficam em maiúsculas e a seta ← significa "guardar
          este valor com este nome".</li>
          <li>O <strong>${t('fluxograma', 'fluxograma')}</strong> desenha os passos como caixas ligadas por setas. Os
          símbolos mais usados foram padronizados pela norma ISO 5807: oval para início e fim, retângulo para um
          processamento, losango para uma decisão e paralelogramo para entrada ou saída de dados.</li>
        </ul>
        <p>Por fim, o <strong>${t('teste-de-mesa', 'teste de mesa')}</strong>: executar o algoritmo à mão, passo a
        passo, anotando numa tabela o valor de cada coisa depois de cada passo. É a forma mais barata de achar um
        erro, porque acontece antes de existir uma linha de código.</p>`,

      tecnica: `
        <p>Um problema clássico: encontrar o maior número de uma lista. Primeiro, defina a entrada e a saída. A
        entrada é uma lista com pelo menos um número; a saída é o maior deles. Depois, os passos:</p>
        ${codigo(maiorValor, { lang: 'pseudo', titulo: 'Pseudocódigo: o maior valor de uma lista' })}
        <p>Repare nas decisões de projeto que esse texto curto já carrega:</p>
        <ul>
          <li>A entrada exige pelo menos um número. Com a lista vazia, não haveria "primeiro número", e o algoritmo
          não teria resposta. Esse é um ${t('caso-limite', 'caso-limite')}: uma entrada na fronteira do que o
          algoritmo aceita, onde os erros costumam se esconder.</li>
          <li>O valor inicial de <code>maior</code> é o primeiro número da lista, e não zero. Se fosse zero, a lista
          <code>[-5, -2]</code> daria zero como resposta, um número que nem está na lista.</li>
          <li>O PARA CADA garante a finitude: a lista tem um tamanho, e cada número é visitado uma vez.</li>
        </ul>
        <p>Em Elixir, esse algoritmo já existe pronto na biblioteca padrão:</p>
        ${codigo(`
          iex> Enum.max([4, 9, 2, 7])
          9`, { lang: 'iex' })}
        <p>Ter a função pronta não torna o algoritmo menos importante. Saber o que acontece por dentro é o que permite
        escolher a função certa, prever o resultado e saber o que ela faz com a lista vazia.</p>
        ${nota('atencao', `<p>Em pseudocódigo, <code>maior ← n</code> troca o valor guardado em <code>maior</code>.
        Em Elixir, os valores não mudam depois de criados; a aula 4 mostra como a linguagem lida com isso, e a aula
        5 escreve este mesmo algoritmo do jeito funcional.</p>`)}`,

      exemplos: `
        <p><strong>Média com validação.</strong> Um algoritmo também precisa dizer o que fazer com entradas
        inválidas.</p>
        ${codigo(`
          ALGORITMO media_de_duas_notas
            ENTRADA: nota1 e nota2, números
            SE nota1 ou nota2 estiver fora do intervalo de 0 a 10 ENTÃO
              SAÍDA: "nota inválida"
            SENÃO
              SAÍDA: (nota1 + nota2) / 2
            FIM SE
          FIM`, { lang: 'pseudo' })}
        <p>As duas saídas possíveis estão escritas. Nenhuma entrada fica sem resposta.</p>

        <p><strong>Par ou ímpar, em fluxograma.</strong> Um número é par quando o resto da divisão por 2 é zero.</p>
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 300" role="img" aria-labelledby="x02d-t x02d-d">
            <title id="x02d-t">Fluxograma: par ou ímpar</title>
            <desc id="x02d-d">Início, ler um número n, decisão: o resto de n por 2 é zero? Se sim, escrever par; se não, escrever ímpar. Os dois caminhos chegam ao fim.</desc>
            <defs><marker id="x02d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa" x="265" y="10" width="110" height="36" rx="18"/>
            <text class="d-texto" x="320" y="33" text-anchor="middle">início</text>
            <path class="d-caixa" d="M250 70H410L390 110H230Z"/>
            <text class="d-texto" x="320" y="95" text-anchor="middle">ler n</text>
            <path class="d-caixa d-destaque" d="M320 132L410 172L320 212L230 172Z"/>
            <text class="d-texto" x="320" y="168" text-anchor="middle">resto de n</text>
            <text class="d-texto" x="320" y="186" text-anchor="middle">por 2 = 0?</text>
            <path class="d-caixa" d="M60 150H200L184 194H44Z"/>
            <text class="d-texto" x="122" y="177" text-anchor="middle">escrever "par"</text>
            <path class="d-caixa" d="M456 150H596L580 194H440Z"/>
            <text class="d-texto" x="518" y="177" text-anchor="middle">escrever "ímpar"</text>
            <rect class="d-caixa" x="265" y="250" width="110" height="36" rx="18"/>
            <text class="d-texto" x="320" y="273" text-anchor="middle">fim</text>
            <path class="d-seta" d="M320 46V68" marker-end="url(#x02d-p)"/>
            <path class="d-seta" d="M320 110V130" marker-end="url(#x02d-p)"/>
            <path class="d-seta" d="M230 172H204" marker-end="url(#x02d-p)"/>
            <path class="d-seta" d="M410 172H438" marker-end="url(#x02d-p)"/>
            <text class="d-texto-2" x="215" y="162" text-anchor="middle">sim</text>
            <text class="d-texto-2" x="425" y="162" text-anchor="middle">não</text>
            <path class="d-seta" d="M122 194V268H263" marker-end="url(#x02d-p)"/>
            <path class="d-seta" d="M518 194V268H377" marker-end="url(#x02d-p)"/>
          </svg>
          <figcaption>Oval para início e fim, paralelogramo para entrada e saída, losango para a decisão. Toda decisão tem duas saídas, e as duas precisam levar a algum lugar.</figcaption>
        </figure>
        <p>O resto da divisão, em Elixir, é a função <code>rem</code>:</p>
        ${codigo(`
          iex> rem(7, 2)
          1
          iex> rem(10, 2)
          0`, { lang: 'iex' })}

        <p><strong>Teste de mesa.</strong> Executando <code>maior_valor</code> à mão com a lista
        <code>[4, 9, 2, 7]</code>:</p>
        <div class="tabela-rolavel"><table>
          <caption>Teste de mesa de maior_valor com [4, 9, 2, 7]</caption>
          <thead><tr><th scope="col">Passo</th><th scope="col">n</th><th scope="col">n &gt; maior?</th><th scope="col">maior depois do passo</th></tr></thead>
          <tbody>
            <tr><td>início</td><td>–</td><td>–</td><td>4</td></tr>
            <tr><td>1ª repetição</td><td>9</td><td>sim</td><td>9</td></tr>
            <tr><td>2ª repetição</td><td>2</td><td>não</td><td>9</td></tr>
            <tr><td>3ª repetição</td><td>7</td><td>não</td><td>9</td></tr>
            <tr><td>fim</td><td>–</td><td>–</td><td>9 (saída)</td></tr>
          </tbody>
        </table></div>`,

      interno: `
        <p>O que um teste de mesa faz é imitar o computador: uma linha de cada vez, sem pular nada e sem supor nada.
        Percorra a execução abaixo e, antes de avançar, tente prever o próximo passo.</p>
        ${passos('Execução de maior_valor com a lista [4, 9, 2, 7]', [
          { lang: 'pseudo', codigo: 'maior ← o primeiro número da lista', html: '<p><code>maior</code> passa a valer 4. Ainda faltam 9, 2 e 7.</p>' },
          { lang: 'pseudo', codigo: 'PARA CADA número n no restante da lista FAÇA', html: '<p>Primeira repetição: <code>n</code> vale 9.</p>' },
          { lang: 'pseudo', codigo: 'SE n > maior ENTÃO', html: '<p>9 &gt; 4? Sim. O passo de dentro do SE é executado.</p>' },
          { lang: 'pseudo', codigo: 'maior ← n', html: '<p><code>maior</code> passa a valer 9.</p>' },
          { lang: 'pseudo', codigo: 'PARA CADA número n no restante da lista FAÇA', html: '<p>Segunda repetição: <code>n</code> vale 2. 2 &gt; 9? Não. <code>maior</code> continua 9.</p>' },
          { lang: 'pseudo', codigo: 'PARA CADA número n no restante da lista FAÇA', html: '<p>Terceira repetição: <code>n</code> vale 7. 7 &gt; 9? Não. <code>maior</code> continua 9.</p>' },
          { lang: 'pseudo', codigo: 'SAÍDA: maior', html: '<p>A lista acabou. O algoritmo termina e entrega 9.</p>' },
        ])}
        <p>Repare que o número de passos depende do tamanho da lista: com 4 números, 3 repetições; com mil números,
        999. Medir como o trabalho cresce com o tamanho da entrada é o começo da análise de algoritmos, que volta no
        Módulo 05.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Rotas.</strong> Aplicativos de mapa usam algoritmos de menor caminho para escolher o trajeto.</li>
          <li><strong>Busca e ordenação.</strong> Toda lista de contatos em ordem alfabética foi ordenada por um
          algoritmo, e toda busca num catálogo usa outro.</li>
          <li><strong>Projeto em equipe.</strong> Pseudocódigo e fluxogramas aparecem em discussões de projeto, em
          documentação e em entrevistas técnicas, justamente por não dependerem de uma linguagem.</li>
          <li><strong>Processos de negócio.</strong> Fluxogramas descrevem o atendimento de um pedido, a aprovação
          de um crédito, o fluxo de um formulário, mesmo quando nada disso vira código.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Algoritmo que não termina.</strong> Uma repetição cuja condição nunca deixa de valer viola a
          finitude.</li>
          <li><strong>Passos ambíguos.</strong> "Some um pouco" ou "até ficar bom" não são executáveis.</li>
          <li><strong>Esquecer os casos-limite.</strong> Lista vazia, número negativo, zero, o primeiro e o último
          elemento.</li>
          <li><strong>Valor inicial errado.</strong> Começar o maior em zero falha para listas só de negativos.</li>
          <li><strong>Decisão com uma saída só no fluxograma.</strong> Todo losango precisa de dois caminhos.</li>
          <li><strong>Pular direto para o código.</strong> Sem saber os passos, o código vira tentativa e erro.</li>
        </ul>`,

      boasPraticas: `
        <ul>
          <li>Comece escrevendo a entrada e a saída. Muitas dúvidas aparecem só aí.</li>
          <li>Um passo, uma ação. Se um passo tem "e" no meio, talvez sejam dois.</li>
          <li>Faça o teste de mesa com um exemplo comum e com pelo menos um caso-limite.</li>
          <li>Use nomes que digam o que o valor representa: <code>maior</code>, não <code>x</code>.</li>
          <li>Só traduza para código depois que o teste de mesa passar.</li>
        </ul>`,

      guiados: ['ex00-a02-e01', 'ex00-a02-e02', 'ex00-a02-e03'],
      independentes: ['ex00-a02-e04', 'ex00-a02-e05'],

      desafio: {
        exercicio: 'ex00-a02-d1',
        texto: '<p>Faça o teste de mesa de um algoritmo que você não escreveu e descubra o que ele calcula.</p>',
      },

      revisao: `
        <ul>
          <li>Um algoritmo é finito, definido, tem entrada, saída e passos efetivos.</li>
          <li>Pseudocódigo e fluxograma descrevem algoritmos sem depender de linguagem.</li>
          <li>Losango é decisão; retângulo, processamento; paralelogramo, entrada ou saída; oval, início e fim.</li>
          <li>O teste de mesa executa o algoritmo à mão e revela erros antes do código.</li>
          <li>Casos-limite, como a lista vazia, são onde os erros costumam aparecer.</li>
        </ul>
        <details class="recordar"><summary>Quais são as cinco propriedades de um algoritmo?</summary>
          <div><p>Finitude, definição, entrada, saída e efetividade.</p></div></details>
        <details class="recordar"><summary>Por que começar o maior valor com zero é um erro?</summary>
          <div><p>Porque, numa lista só de negativos, o zero nunca seria superado e a resposta seria um número que nem
          está na lista.</p></div></details>
        <details class="recordar"><summary>Que símbolo de fluxograma representa uma decisão, e quantas saídas ele tem?</summary>
          <div><p>O losango, com duas saídas: uma para sim e outra para não.</p></div></details>
        <p>A avaliação do Módulo 00 tem três questões sobre esta aula.</p>`,
    },
  }, [
    {
      id: 'ex00-a02-e01',
      tipo: 'vf',
      conceito: 'Propriedades dos algoritmos',
      dificuldade: 1,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'Um algoritmo precisa terminar depois de um número finito de passos.', valor: true, explicacao: 'É a finitude.' },
        { texto: '"Mexa até dar o ponto" é um passo bem definido.', valor: false, explicacao: '"O ponto" depende de julgamento; falta definição.' },
        { texto: 'Pseudocódigo só pode ser escrito com as palavras de um padrão oficial.', valor: false, explicacao: 'Não existe padrão único; o importante é clareza e consistência.' },
        { texto: 'Um algoritmo produz pelo menos um resultado.', valor: true, explicacao: 'É a propriedade da saída.' },
      ],
      dicas: [
        'Relembre as cinco propriedades da Fundamentação teórica.',
        'Um passo bem definido não depende de quem o executa.',
        'Duas afirmações são verdadeiras.',
      ],
      explicacao: '<p>Verdadeiro, falso, falso, verdadeiro.</p>',
    },
    {
      id: 'ex00-a02-e02',
      tipo: 'ordenar',
      conceito: 'Construção de um algoritmo',
      dificuldade: 2,
      enunciado: '<p>Ordene as etapas de construção de um algoritmo, da primeira à última.</p>',
      itens: [
        'Definir a entrada e a saída',
        'Escrever os passos em pseudocódigo',
        'Fazer o teste de mesa com exemplos e casos-limite',
        'Corrigir os passos que falharam no teste',
        'Traduzir para uma linguagem de programação',
      ],
      dicas: [
        'Não dá para escrever passos sem saber o que entra e o que sai.',
        'O teste de mesa precisa de passos escritos para executar.',
        'O código vem por último.',
      ],
      explicacao: '<p>Entrada e saída, pseudocódigo, teste de mesa, correção e, por fim, o código. Na prática, testar e corrigir se repetem até o teste passar.</p>',
    },
    {
      id: 'ex00-a02-e03',
      tipo: 'multipla',
      conceito: 'Símbolos de fluxograma',
      dificuldade: 1,
      enunciado: '<p>Num fluxograma, qual símbolo representa uma decisão, como "n é maior que 10?"</p>',
      opcoes: [
        { texto: 'Losango', correta: true },
        { texto: 'Retângulo', feedback: 'O retângulo é um passo de processamento, sem escolha de caminho.' },
        { texto: 'Oval', feedback: 'A oval marca o início e o fim.' },
        { texto: 'Paralelogramo', feedback: 'O paralelogramo é entrada ou saída de dados.' },
      ],
      dicas: [
        'Uma decisão tem duas saídas.',
        'Volte ao fluxograma de par ou ímpar.',
        'É a forma com quatro pontas.',
      ],
      explicacao: '<p>O losango representa a decisão, com uma saída para sim e outra para não.</p>',
    },
    {
      id: 'ex00-a02-e04',
      tipo: 'lacunas',
      conceito: 'Teste de mesa',
      dificuldade: 3,
      enunciado: '<p>Faça o teste de mesa de <code>maior_valor</code> com a lista <code>[3, 8, 8, 1]</code>.</p>',
      formato: 'html',
      modelo: '<p>No fim, a saída é {{0}}. Dentro das repetições, o passo <code>maior ← n</code> é executado {{1}} vez(es).</p>',
      lacunas: [
        { aceitas: ['8', 'oito'] },
        { aceitas: ['1', 'uma', 'um'] },
      ],
      dicas: [
        'Comece com maior valendo 3 e percorra 8, 8 e 1.',
        'A condição é n > maior, estritamente maior. O que acontece quando n é igual a maior?',
        'Só o primeiro 8 é maior que o valor guardado naquele momento.',
      ],
      explicacao: '<p>maior começa em 3. O primeiro 8 é maior: maior passa a 8 (1 execução). O segundo 8 não é maior que 8. O 1 também não. Saída: 8, com uma única troca.</p>',
      verificacao: 'iex> Enum.max([3, 8, 8, 1])\n8',
    },
    {
      id: 'ex00-a02-e05',
      tipo: 'multipla',
      conceito: 'Depuração de algoritmos',
      dificuldade: 4,
      enunciado: `<p>Este algoritmo deveria encontrar o menor número de uma lista com pelo menos um número.</p>
        ${AC.h.codigo(`
          ALGORITMO menor_valor
            menor ← 0
            PARA CADA número n na lista FAÇA
              SE n < menor ENTÃO
                menor ← n
              FIM SE
            FIM PARA
            SAÍDA: menor
          FIM`, { lang: 'pseudo' })}
        <p>Para qual lista ele dá uma resposta errada, e por quê?</p>`,
      opcoes: [
        { texto: 'Para [5, 3, 9]: ele responde 0, porque nenhum número é menor que o valor inicial 0.', correta: true },
        { texto: 'Para [-4, 2, 7]: ele responde 0.', feedback: 'Faça o teste de mesa: -4 é menor que 0, então menor vira -4, que está certo.' },
        { texto: 'Para nenhuma lista: o algoritmo está correto.', feedback: 'Teste com uma lista só de positivos.' },
        { texto: 'Para [2]: ele não termina.', feedback: 'A lista é finita, então a repetição termina. O problema é outro.' },
      ],
      dicas: [
        'Desconfie do valor inicial de menor.',
        'Faça o teste de mesa com uma lista em que todos os números são positivos.',
        'A correção é começar com o primeiro número da lista, como em maior_valor.',
      ],
      explicacao: '<p>Com [5, 3, 9], nenhum número é menor que 0, e a saída é 0, que nem está na lista. A correção é iniciar <code>menor</code> com o primeiro número da lista.</p>',
    },
    {
      id: 'ex00-a02-d1',
      tipo: 'lacunas',
      conceito: 'Teste de mesa',
      dificuldade: 4,
      enunciado: `<p>Faça o teste de mesa deste algoritmo com a lista <code>[5, -2, 3, -1]</code>.</p>
        ${AC.h.codigo(`
          ALGORITMO misterio
            total ← 0
            PARA CADA número n na lista FAÇA
              SE n > 0 ENTÃO
                total ← total + n
              FIM SE
            FIM PARA
            SAÍDA: total
          FIM`, { lang: 'pseudo' })}`,
      formato: 'html',
      modelo: '<p>A saída é {{0}}. A condição do SE é verdadeira {{1}} vez(es). Em uma frase, o algoritmo calcula a {{2}} dos números positivos.</p>',
      lacunas: [
        { aceitas: ['8', 'oito'] },
        { aceitas: ['2', 'duas', 'dois'] },
        { aceitas: ['soma'], opcoes: ['soma', 'média', 'quantidade', 'maior'] },
      ],
      dicas: [
        'Monte uma tabela com as colunas n, n > 0? e total.',
        'Os negativos não passam pela condição; o total não muda neles.',
        'total recebe 5 e depois 3.',
      ],
      explicacao: '<p>total: 0 → 5 (n = 5) → 5 (n = -2, ignorado) → 8 (n = 3) → 8 (n = -1, ignorado). A condição vale duas vezes, e o algoritmo soma os positivos.</p>',
      verificacao: 'iex> [5, -2, 3, -1] |> Enum.filter(fn n -> n > 0 end) |> Enum.sum()\n8',
    },
  ], 'pt');
})(globalThis.AC);
