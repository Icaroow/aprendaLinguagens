/* Elixir, Módulo 00, aula 4 — Variáveis, valores e tipos */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo } = AC.h.para('pt');

  AC.util.registrarAula({
    id: 'ex00-a04',
    modulo: 'ex00',
    numero: 4,
    titulo: 'Variáveis, valores e tipos',
    minutos: 30,
    referencias: [
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, cap. 4 (<cite>Elixir Basics</cite>) e cap. 9 (<cite>An Aside—What Are Types?</cite>)',
      '<cite>Elixir in Action</cite>, 2ª ed., Saša Jurić, cap. 2 (<cite>Building blocks</cite>)',
      '<cite>Elixir: do zero à concorrência</cite>, Tiago Davi, cap. 2 (seção 2.3, <cite>Introdução a tipos</cite>)',
      'Guia oficial do Elixir, <cite>Getting Started</cite>, seção <cite>Basic types</cite>',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Distinguir valor, tipo e nome.</li>
          <li>Entender a diferença entre a atribuição das linguagens imperativas e a vinculação de nomes do Elixir.</li>
          <li>Reconhecer os tipos básicos: inteiro, float, booleano, átomo, texto e lista.</li>
          <li>Explicar o que significa o Elixir ter tipagem dinâmica e forte, e por que isso evita erros silenciosos.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a03">Aula 3</a>, para os valores lógicos, e <a href="#aula-ex00-a01">aula 1</a>,
        para o IEx.</p>`,

      introducao: `
        <p>Há duas imagens comuns para explicar o que é uma variável.</p>
        <p>Na primeira, a variável é uma <strong>caixa com etiqueta</strong>. A caixa "idade" guarda o número 30.
        No aniversário, você abre a caixa, tira o 30 e põe o 31. A caixa é a mesma; o conteúdo mudou. É assim que
        funcionam C, Java e a maior parte das linguagens imperativas.</p>
        <p>Na segunda, o valor é que é o objeto, e o nome é uma <strong>etiqueta colada nele</strong>. O 30 existe;
        você cola nele a etiqueta "idade". No aniversário, surge um 31, e você move a etiqueta para ele. O 30 não
        mudou: continua sendo 30 para quem ainda olha para ele. É assim que funciona o Elixir.</p>
        <p>A diferença parece filosófica, mas tem consequências enormes, que vão aparecer ao longo de toda a trilha.
        Esta aula começa por elas.</p>`,

      teoria: `
        <p>Um <strong>valor</strong> é um dado concreto: <code>30</code>, <code>3.5</code>, <code>"Ana"</code>,
        <code>true</code>. Todo valor tem um ${t('tipo-de-dado', 'tipo')}, que diz que valores são possíveis e que
        operações fazem sentido: dá para somar dois inteiros, mas não dá para dividir um texto por outro.</p>
        <p>Uma ${t('variavel', 'variável')} é um nome que se refere a um valor. Nas linguagens imperativas, ela é um
        lugar na memória cujo conteúdo pode ser trocado: isso é a <strong>atribuição</strong>. Em Elixir, os valores
        nunca mudam depois de criados, e o que existe é a ${t('vinculacao', 'vinculação')}: ligar um nome a um
        valor. Ligar o mesmo nome a outro valor depois é permitido, e se chama revincular.</p>
        <p>Linguagens diferem em duas perguntas sobre tipos:</p>
        <ul>
          <li><strong>Quando os tipos são verificados?</strong> Na tipagem estática, como em C e Java, o tipo de cada
          variável é fixado no código e conferido pelo compilador. Na ${t('tipagem-dinamica', 'tipagem dinâmica')},
          como em Elixir, Python e JavaScript, o tipo pertence ao valor, e o mesmo nome pode se referir a valores de
          tipos diferentes ao longo do programa.</li>
          <li><strong>A linguagem converte tipos sozinha?</strong> Na tipagem forte, como em Elixir e Python, ela se
          recusa: somar um texto com um número é um erro. Na fraca, ela converte sem avisar: em JavaScript,
          <code>"1" + 1</code> dá o texto <code>"11"</code>.</li>
        </ul>
        <p>O Elixir é dinâmico e forte. E, a partir da versão 1.17, de 2024, o compilador passou a usar um sistema
        de tipos que aponta alguns erros já na compilação, sem você precisar declarar tipo nenhum. Esse trabalho
        continua avançando a cada versão.</p>`,

      tecnica: `
        <p>Vincular um nome a um valor usa <code>=</code>. Repare que somar 1 não muda o valor vinculado:</p>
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
        <p>Na quarta linha, <code>age + 1</code> calcula um valor novo, 31, e o nome <code>age</code> passa a se
        referir a ele. O 30 não foi alterado. A prova é esta: quem já tinha o valor antigo continua com ele.</p>
        ${codigo(`
          iex> x = 10
          10
          iex> y = x
          10
          iex> x = 20
          20
          iex> y
          10`, { lang: 'iex' })}
        <p>Os tipos básicos e as funções que perguntam o tipo de um valor:</p>
        <div class="tabela-rolavel"><table>
          <caption>Tipos básicos do Elixir</caption>
          <thead><tr><th scope="col">Tipo</th><th scope="col">Exemplos</th><th scope="col">Para que serve</th></tr></thead>
          <tbody>
            <tr><th scope="row">Inteiro</th><td><code>42</code>, <code>-7</code>, <code>1_000_000</code></td><td>Contagens, quantidades, dinheiro em centavos. Não tem limite de tamanho.</td></tr>
            <tr><th scope="row">${t('ponto-flutuante', 'Float')}</th><td><code>3.5</code>, <code>-0.25</code></td><td>Medidas com casas decimais, como 1.75 metro.</td></tr>
            <tr><th scope="row">Booleano</th><td><code>true</code>, <code>false</code></td><td>Respostas a perguntas de sim ou não.</td></tr>
            <tr><th scope="row">${t('atomo', 'Átomo')}</th><td><code>:ok</code>, <code>:error</code></td><td>Constantes cujo nome é o próprio valor; muito usados para indicar situações.</td></tr>
            <tr><th scope="row">Texto (string)</th><td><code>"Ana"</code></td><td>Texto entre aspas duplas, em UTF-8.</td></tr>
            <tr><th scope="row">Lista</th><td><code>[1, 2, 3]</code></td><td>Vários valores em ordem.</td></tr>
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
        <p>Duas curiosidades nessa sessão. Textos são verificados com <code>is_binary</code>, porque em Elixir um
        texto é uma sequência de bytes (um binário), assunto do Módulo 02. E <code>true</code> é um átomo: os
        booleanos são simplesmente os átomos <code>:true</code> e <code>:false</code>.</p>
        <p><strong>Tipagem forte na prática.</strong> O Elixir não adivinha conversões; você as pede:</p>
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
        <p><code>&lt;&gt;</code> junta dois textos. A última linha usa a interpolação: o que está dentro de
        <code>#{...}</code> é calculado e inserido no texto.</p>`,

      exemplos: `
        <p><strong>Divisão: três operações diferentes.</strong></p>
        ${codigo(`
          iex> 10 / 4
          2.5
          iex> div(10, 4)
          2
          iex> rem(10, 4)
          2`, { lang: 'iex' })}
        <p><code>/</code> sempre dá float; <code>div</code> dá o quociente inteiro; <code>rem</code> dá o resto.
        Escolher a operação certa é escolher o tipo do resultado.</p>

        <p><strong>Floats não são exatos.</strong></p>
        ${codigo(`
          iex> 0.1 + 0.2
          0.30000000000000004
          iex> 0.1 + 0.2 == 0.3
          false`, { lang: 'iex' })}
        <p>Isso não é defeito do Elixir: acontece em quase todas as linguagens, porque os floats são guardados em
        binário, e 0,1 não tem representação exata em binário, assim como 1/3 não tem em decimal. O Módulo 08 de C
        e o Módulo 02 desta trilha explicam o porquê. A consequência prática vem a seguir.</p>

        <p><strong>Dinheiro em centavos.</strong> Valores monetários se guardam como inteiros, em centavos:</p>
        ${codigo(`
          iex> price_in_cents = 1990
          1990
          iex> price_in_cents * 3
          5970`, { lang: 'iex' })}
        <p>R$ 19,90 vezes 3 são R$ 59,70, sem nenhum erro de arredondamento. Na hora de mostrar, divide-se por 100.
        Em projetos reais, também se usa a biblioteca <code>Decimal</code>.</p>`,

      interno: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 220" role="img" aria-labelledby="x04d-t x04d-d">
            <title id="x04d-t">Nomes vinculados a valores</title>
            <desc id="x04d-d">Antes: o nome age aponta para o valor 30. Depois de age = age + 1: um valor novo, 31, foi criado, e o nome age passou a apontar para ele. O valor 30 continua igual, sem nenhum nome apontando para ele.</desc>
            <defs><marker id="x04d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <text class="d-texto d-forte" x="20" y="28">antes</text>
            <rect class="d-caixa d-destaque" x="20" y="60" width="90" height="40" rx="6"/>
            <text class="d-codigo" x="65" y="85" text-anchor="middle">age</text>
            <rect class="d-caixa" x="170" y="60" width="90" height="40" rx="6"/>
            <text class="d-codigo" x="215" y="85" text-anchor="middle">30</text>
            <path class="d-seta" d="M110 80H168" marker-end="url(#x04d-p)"/>
            <line class="d-guia" x1="300" y1="20" x2="300" y2="200"/>
            <text class="d-texto d-forte" x="340" y="28">depois de age = age + 1</text>
            <rect class="d-caixa d-destaque" x="340" y="130" width="90" height="40" rx="6"/>
            <text class="d-codigo" x="385" y="155" text-anchor="middle">age</text>
            <rect class="d-caixa" x="500" y="60" width="90" height="40" rx="6"/>
            <text class="d-codigo" x="545" y="85" text-anchor="middle">30</text>
            <rect class="d-caixa" x="500" y="130" width="90" height="40" rx="6"/>
            <text class="d-codigo" x="545" y="155" text-anchor="middle">31</text>
            <path class="d-seta" d="M430 150H498" marker-end="url(#x04d-p)"/>
            <text class="d-texto-2" x="545" y="122" text-anchor="middle">valor novo</text>
            <text class="d-texto-2" x="545" y="195" text-anchor="middle">o 30 não mudou</text>
          </svg>
          <figcaption>Revincular um nome não altera valores: cria um valor novo e move a etiqueta.</figcaption>
        </figure>
        <p>Quando nenhum nome se refere mais a um valor, como o 30 da direita, a máquina virtual recupera esse
        espaço sozinha, num processo chamado coleta de lixo, estudado no Módulo 10. Você nunca precisa liberar
        memória à mão em Elixir.</p>
        <p>Compare com o C: <code>int age = 30;</code> reserva um espaço na memória para um inteiro, e
        <code>age = age + 1;</code> escreve 31 por cima do 30, no mesmo lugar. Quem tivesse um ponteiro para esse
        lugar veria o valor mudar debaixo dos pés. No Elixir, isso não acontece com nenhum valor, e é por isso que
        partes diferentes do programa podem compartilhar dados sem medo.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Formulários.</strong> Tudo o que chega de um formulário web é texto, mesmo a idade. Converter
          para o tipo certo na entrada evita erros no resto do programa.</li>
          <li><strong>Sistemas financeiros.</strong> Dinheiro em centavos inteiros ou em <code>Decimal</code>,
          nunca em float.</li>
          <li><strong>Situações como átomos.</strong> Funções do Elixir costumam devolver <code>{:ok, valor}</code>
          ou <code>{:error, motivo}</code>; o átomo diz o que aconteceu. É o assunto do Módulo 07.</li>
          <li><strong>Dados compartilhados.</strong> Como nada muda, um mesmo valor pode ser lido por milhares de
          processos ao mesmo tempo sem risco, base da concorrência no Módulo 11.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Confundir <code>"1"</code> com <code>1</code>.</strong> Um é texto, o outro é número.</li>
          <li><strong>Achar que <code>age + 1</code> muda <code>age</code>.</strong> Só calcula um valor novo.</li>
          <li><strong>Usar float para dinheiro.</strong> Os centavos se perdem em arredondamentos.</li>
          <li><strong>Esperar inteiro de <code>/</code>.</strong> Para o quociente inteiro, use <code>div</code>.</li>
          <li><strong>Juntar texto e número com <code>&lt;&gt;</code>.</strong> Converta o número ou use interpolação.</li>
          <li><strong>Nomes que não dizem nada.</strong> <code>x</code>, <code>a1</code> e <code>temp</code> obrigam
          o leitor a adivinhar.</li>
        </ul>`,

      boasPraticas: `
        <ul>
          <li>Nomes em <code>snake_case</code> (letras minúsculas separadas por sublinhado), que é a convenção do
          Elixir: <code>price_in_cents</code>, <code>user_name</code>.</li>
          <li>Converta os dados na borda: logo que chegam de fora (formulário, arquivo), transforme-os nos tipos
          certos; dentro do programa, trabalhe só com eles.</li>
          <li>Dinheiro em centavos ou com <code>Decimal</code>.</li>
          <li>Quando o tipo importa, confira com as funções <code>is_*</code> ou, mais tarde, com casamento de
          padrões.</li>
          <li>Prefira um nome novo a revincular o mesmo nome muitas vezes; o código fica mais fácil de seguir.</li>
        </ul>`,

      guiados: ['ex00-a04-e01', 'ex00-a04-e02', 'ex00-a04-e03'],
      independentes: ['ex00-a04-e04', 'ex00-a04-e05'],

      desafio: {
        exercicio: 'ex00-a04-d1',
        texto: '<p>Acompanhe uma sequência de vinculações e diga para onde cada etiqueta aponta no fim.</p>',
      },

      revisao: `
        <ul>
          <li>Valor é o dado; tipo diz o que ele pode ser e o que se faz com ele; variável é um nome para um valor.</li>
          <li>Em Elixir, valores nunca mudam; revincular um nome o faz apontar para outro valor.</li>
          <li>O Elixir é dinâmico (o tipo é do valor) e forte (não converte tipos sozinho).</li>
          <li><code>/</code> dá float; <code>div</code> e <code>rem</code> dão quociente e resto inteiros.</li>
          <li>Floats não são exatos; dinheiro vai em centavos inteiros.</li>
        </ul>
        <details class="recordar"><summary>Depois de <code>x = 10</code>, <code>y = x</code> e <code>x = 20</code>, quanto vale <code>y</code>?</summary>
          <div><p>10. Revincular <code>x</code> não mexe no valor para o qual <code>y</code> aponta.</p></div></details>
        <details class="recordar"><summary>Qual é a diferença entre tipagem dinâmica e tipagem fraca?</summary>
          <div><p>Dinâmica diz que o tipo pertence ao valor, verificado durante a execução. Fraca diz que a linguagem
          converte tipos sozinha. O Elixir é dinâmico, mas forte.</p></div></details>
        <details class="recordar"><summary>Por que <code>0.1 + 0.2 == 0.3</code> é falso?</summary>
          <div><p>Porque 0,1 e 0,2 não têm representação exata em binário; a soma fica um pouco acima de 0,3.</p></div></details>
        <p>A avaliação do Módulo 00 tem três questões sobre esta aula.</p>`,
    },
  }, [
    {
      id: 'ex00-a04-e01',
      tipo: 'multipla',
      conceito: 'Tipos de dados',
      dificuldade: 1,
      enunciado: '<p>Qual é o tipo do valor <code>"42"</code> em Elixir?</p>',
      opcoes: [
        { texto: 'Texto (string)', correta: true },
        { texto: 'Inteiro', feedback: 'As aspas fazem dele um texto. O inteiro seria 42, sem aspas.' },
        { texto: 'Float', feedback: 'Não há casas decimais nem é um número: é texto.' },
        { texto: 'Átomo', feedback: 'Átomos começam com dois-pontos, como :ok.' },
      ],
      dicas: [
        'Repare nas aspas.',
        'Qualquer coisa entre aspas duplas é...',
        'is_binary("42") devolve true.',
      ],
      explicacao: '<p>Entre aspas duplas, é texto. Para virar número, é preciso converter: <code>String.to_integer("42")</code>.</p>',
      verificacao: 'iex> is_binary("42")\ntrue\niex> String.to_integer("42")\n42',
    },
    {
      id: 'ex00-a04-e02',
      tipo: 'lacunas',
      conceito: 'Divisão inteira e resto',
      dificuldade: 1,
      enunciado: '<p>Complete com o que o IEx mostra.</p>',
      formato: 'html',
      modelo: '<p><code>div(17, 5)</code> mostra {{0}}. <code>rem(17, 5)</code> mostra {{1}}. <code>17 / 5</code> mostra {{2}}.</p>',
      lacunas: [
        { aceitas: ['3'] },
        { aceitas: ['2'] },
        { aceitas: ['3.4'] },
      ],
      dicas: [
        '17 dividido por 5: quantas vezes o 5 cabe inteiro no 17?',
        'O resto é o que sobra depois de tirar 3 vezes o 5.',
        'O / sempre devolve float, escrito com ponto: 3.4.',
      ],
      explicacao: '<p>5 cabe 3 vezes em 17 (quociente 3) e sobram 2 (resto 2). Com <code>/</code>, o resultado é o float <code>3.4</code>.</p>',
      verificacao: 'iex> div(17, 5)\n3\niex> rem(17, 5)\n2\niex> 17 / 5\n3.4',
    },
    {
      id: 'ex00-a04-e03',
      tipo: 'vf',
      conceito: 'Vinculação e tipos',
      dificuldade: 2,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'Depois de <code>x = 1</code>, <code>y = x</code> e <code>x = 2</code>, o valor de <code>y</code> é 1.', valor: true, explicacao: 'y continua apontando para o 1.' },
        { texto: '<code>is_atom(:error)</code> devolve <code>true</code>.', valor: true, explicacao: ':error é um átomo.' },
        { texto: '<code>1 + 1.0</code> dá <code>2.0</code>.', valor: true, explicacao: 'Inteiro com float dá float; os dois são números.' },
        { texto: 'Numa soma, o Elixir converte <code>"5"</code> em 5 automaticamente.', valor: false, explicacao: 'A tipagem é forte: "5" + 1 é um erro.' },
      ],
      dicas: [
        'Revincular um nome não altera outros nomes.',
        'Somar inteiro com float é permitido; somar texto com número, não.',
        'Só uma afirmação é falsa.',
      ],
      explicacao: '<p>Verdadeiro, verdadeiro, verdadeiro, falso.</p>',
      verificacao: 'iex> x = 1\n1\niex> y = x\n1\niex> x = 2\n2\niex> y\n1\niex> is_atom(:error)\ntrue\niex> 1 + 1.0\n2.0',
    },
    {
      id: 'ex00-a04-e04',
      tipo: 'multipla',
      conceito: 'Tipagem forte',
      dificuldade: 3,
      enunciado: `<p>O que acontece nesta linha?</p>${AC.h.codigo('iex> "Total: " <> 10', { lang: 'iex', verificar: false })}`,
      opcoes: [
        { texto: 'Dá erro: <code>&lt;&gt;</code> só junta textos, e 10 é um inteiro. É preciso converter com <code>Integer.to_string(10)</code> ou usar interpolação.', correta: true },
        { texto: 'Mostra <code>"Total: 10"</code>.', feedback: 'Isso aconteceria numa linguagem de tipagem fraca. O Elixir não converte sozinho.' },
        { texto: 'Mostra <code>"Total: "</code> e ignora o 10.', feedback: 'O Elixir não ignora valores; ou faz a operação, ou dá erro.' },
        { texto: 'Mostra <code>10</code>.', feedback: 'O resultado não seria só o número. Pense no tipo de cada lado.' },
      ],
      dicas: [
        'Qual é o tipo de cada lado do <>?',
        'O Elixir tem tipagem forte.',
        'Existe Integer.to_string para transformar um inteiro em texto.',
      ],
      explicacao: '<p><code>&lt;&gt;</code> exige dois textos. As formas corretas são <code>"Total: " &lt;&gt; Integer.to_string(10)</code> ou <code>"Total: #{10}"</code>.</p>',
      verificacao: 'iex> "Total: " <> Integer.to_string(10)\n"Total: 10"\niex> "Total: #{10}"\n"Total: 10"',
    },
    {
      id: 'ex00-a04-e05',
      tipo: 'multipla',
      conceito: 'Floats e dinheiro',
      dificuldade: 4,
      enunciado: `<p>Um carrinho de compras soma preços em reais com floats e confere o total:</p>
        ${AC.h.codigo(`
          iex> 0.1 + 0.2 == 0.3
          false`, { lang: 'iex' })}
        <p>Qual é a melhor correção?</p>`,
      opcoes: [
        { texto: 'Guardar os preços como inteiros, em centavos: 10 + 20 == 30 é verdadeiro.', correta: true },
        { texto: 'Trocar == por ===.', feedback: '=== é ainda mais estrito: também daria false.' },
        { texto: 'Arredondar só na hora de mostrar o total.', feedback: 'Os erros se acumulam nas contas intermediárias; arredondar no fim esconde o problema, mas não o resolve.' },
        { texto: 'Somar na ordem inversa: 0.2 + 0.1.', feedback: 'A ordem não muda a falta de exatidão.' },
      ],
      dicas: [
        'O problema é a representação dos floats, não a comparação.',
        'Inteiros são exatos.',
        'R$ 0,10 são 10 centavos.',
      ],
      explicacao: '<p>Inteiros são exatos. Com preços em centavos, <code>10 + 20 == 30</code> é <code>true</code>. Para exibir, divide-se por 100 no fim.</p>',
      verificacao: 'iex> 10 + 20 == 30\ntrue\niex> 0.2 + 0.1 == 0.3\nfalse',
    },
    {
      id: 'ex00-a04-d1',
      tipo: 'lacunas',
      conceito: 'Vinculação',
      dificuldade: 4,
      enunciado: `<p>Depois desta sessão, quanto valem <code>a</code>, <code>b</code> e <code>c</code>?</p>
        ${AC.h.codigo(`
          iex> a = 5
          iex> b = a * 2
          iex> a = a + 1
          iex> c = a + b`, { lang: 'iex' })}`,
      formato: 'html',
      modelo: '<p><code>a</code> vale {{0}}, <code>b</code> vale {{1}} e <code>c</code> vale {{2}}.</p>',
      lacunas: [
        { aceitas: ['6'] },
        { aceitas: ['10'] },
        { aceitas: ['16'] },
      ],
      dicas: [
        'Anote numa tabela o valor de cada nome depois de cada linha.',
        'b foi calculado quando a valia 5. Revincular a depois não muda b.',
        'Na última linha, a vale 6 e b vale 10.',
      ],
      explicacao: '<p>a = 5; b = 10; a passa a 6; c = 6 + 10 = 16. O <code>b</code> continua 10, porque foi calculado com o valor que <code>a</code> tinha naquele momento.</p>',
      verificacao: 'iex> a = 5\n5\niex> b = a * 2\n10\niex> a = a + 1\n6\niex> c = a + b\n16',
    },
  ], 'pt');
})(globalThis.AC);
