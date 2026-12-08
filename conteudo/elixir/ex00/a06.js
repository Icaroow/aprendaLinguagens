/* Elixir, Módulo 00, aula 6 — Paradigmas: imperativo e orientado a objetos */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, saida } = AC.h.para('pt');

  AC.util.registrarAula({
    id: 'ex00-a06',
    modulo: 'ex00',
    numero: 6,
    titulo: 'Paradigmas: imperativo e orientado a objetos',
    minutos: 30,
    referencias: [
      'Robert W. Floyd, <cite>The Paradigms of Programming</cite>, Communications of the ACM, v. 22, n. 8, 1979 (palestra do Prêmio Turing de 1978)',
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, cap. 1, seção <cite>Programming Should Be About Transforming Data</cite>',
      '<cite>Designing Elixir Systems with OTP</cite>, James Edward Gray II e Bruce A. Tate, cap. 1 (<cite>Build Your Project in Layers</cite>)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Explicar o que é um paradigma de programação.</li>
          <li>Descrever o paradigma imperativo: estado, atribuição e comandos em sequência.</li>
          <li>Descrever a orientação a objetos: classes, objetos, métodos e encapsulamento.</li>
          <li>Reconhecer o problema do estado mutável compartilhado e como o Elixir o evita.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a04">Aula 4</a> (atribuição e vinculação) e <a href="#aula-ex00-a05">aula 5</a>
        (laços e <code>Enum</code>).</p>`,

      introducao: `
        <p>Há duas formas de pedir um bolo. Na primeira, você dá a receita passo a passo: "pegue a tigela, ponha
        três ovos, bata, acrescente a farinha...". Na segunda, você descreve o resultado: "quero um bolo de cenoura
        com cobertura de chocolate, para dez pessoas", e quem sabe fazer decide como.</p>
        <p>As duas chegam ao bolo, mas pensam de jeitos diferentes. Na programação, esses jeitos de pensar se chamam
        paradigmas. Cada linguagem favorece um ou mais deles, e saber qual é o do Elixir explica por que o código
        dele parece tão diferente do que você vê em outras linguagens.</p>`,

      teoria: `
        <p>Um ${t('paradigma', 'paradigma de programação')} é um estilo de organizar o pensamento e o código: o que
        é a unidade básica de um programa e como as partes se comunicam. O termo foi trazido para a computação por
        Robert Floyd, na palestra do Prêmio Turing de 1978.</p>
        <p><strong>${t('programacao-imperativa', 'Programação imperativa')}.</strong> O programa é uma sequência de
        comandos que alteram o ${t('estado', 'estado')}: o conjunto de valores guardados na memória num dado
        momento. A ferramenta central é a atribuição, que troca o valor de uma variável. É o estilo mais próximo de
        como a CPU funciona, e o do C. Quando os comandos são agrupados em procedimentos (funções que fazem algo),
        fala-se em programação procedural.</p>
        <p><strong>Programação orientada a objetos (POO).</strong> O programa é um conjunto de
        ${t('objeto-oo', 'objetos')}, cada um juntando dados (o estado) e comportamentos (os métodos) que mexem nesses
        dados. Uma <strong>classe</strong> é o molde de onde os objetos saem. O
        ${t('encapsulamento', 'encapsulamento')} esconde os detalhes internos de um objeto atrás dos seus métodos.
        Há ainda a herança (uma classe reaproveitar outra) e o polimorfismo (objetos diferentes responderem à mesma
        mensagem cada um do seu jeito). A ideia nasceu com o Simula 67, na Noruega, e ganhou forma no Smalltalk, de
        Alan Kay, nos anos 1970; hoje domina em Java, C#, Python e Ruby.</p>
        <p><strong>${t('programacao-declarativa', 'Programação declarativa')}.</strong> Em vez de dizer como fazer,
        diz-se o que se quer: SQL é o exemplo clássico (<code>SELECT nome FROM alunos WHERE nota &gt; 7</code> não diz
        como procurar). A programação funcional, da próxima aula, pertence a essa família.</p>
        <p>Muitas linguagens são <strong>multiparadigma</strong>: Python e JavaScript permitem os três estilos. O
        Elixir é funcional, e não tem classes nem objetos com estado que muda.</p>`,

      tecnica: `
        <p>A mesma ideia, uma conta bancária que recebe um depósito, em POO com Python:</p>
        ${codigo(`
          class BankAccount:
              def __init__(self, owner, balance):
                  self.owner = owner
                  self.balance = balance

              def deposit(self, amount):
                  self.balance = self.balance + amount


          account = BankAccount("Ana", 100)
          account.deposit(50)
          print(account.balance)`, { lang: 'python', titulo: 'Python' })}
        ${saida('150')}
        <p>O objeto <code>account</code> guarda o saldo, e o método <code>deposit</code> o altera: depois da chamada,
        o mesmo objeto tem saldo 150. O estado mora dentro do objeto e muda com o tempo.</p>
        <p>Em Elixir, dados e funções ficam separados. A conta é um valor (um mapa, estudado no Módulo 02), e a
        função recebe uma conta e devolve outra:</p>
        ${codigo(`
          defmodule Account do
            def deposit(account, amount) do
              %{account | balance: account.balance + amount}
            end
          end`, { lang: 'elixir', titulo: 'Elixir' })}
        ${codigo(`
          iex> account = %{owner: "Ana", balance: 100}
          %{balance: 100, owner: "Ana"}
          iex> Account.deposit(account, 50)
          %{balance: 150, owner: "Ana"}
          iex> account
          %{balance: 100, owner: "Ana"}`, { lang: 'iex' })}
        <p><code>%{account | balance: ...}</code> cria um mapa novo, igual ao antigo exceto pelo saldo. O
        <code>account</code> original continua com 100. Se o programa quiser seguir com a conta nova, vincula um
        nome ao resultado: <code>account = Account.deposit(account, 50)</code>.</p>
        ${nota('curiosidade', `<p>O Elixir não tem objetos, mas tem processos: entidades isoladas que guardam um estado
        e conversam trocando mensagens. Há quem diga que isso se parece mais com a ideia original de objetos de Alan
        Kay do que muitas linguagens orientadas a objetos. Processos são o assunto do Módulo 11.</p>`)}`,

      exemplos: `
        <p><strong>Aplicar 10% de desconto a uma lista de preços, em três estilos.</strong> Os preços estão em
        centavos, como manda a aula 4.</p>
        <p>Imperativo: percorrer as posições da lista e sobrescrever cada uma.</p>
        ${codigo(`
          PARA i DE 0 ATÉ tamanho(precos) - 1 FAÇA
            precos[i] ← precos[i] * 9 / 10
          FIM PARA`, { lang: 'pseudo' })}
        <p>Orientado a objetos: cada produto é um objeto com um método <code>aplicar_desconto</code>, que altera o
        próprio preço; um laço chama o método em todos os produtos.</p>
        <p>Funcional: descrever a lista nova a partir da antiga.</p>
        ${codigo(`
          iex> Enum.map([1000, 2500, 400], fn cents -> div(cents * 9, 10) end)
          [900, 2250, 360]`, { lang: 'iex' })}
        <p>Nos dois primeiros, a lista antiga deixa de existir. No terceiro, ela continua disponível, e a nova é
        outro valor.</p>

        <p><strong>O problema do estado compartilhado.</strong> Em Python, listas são mutáveis, e dois nomes podem
        apontar para a mesma lista:</p>
        ${codigo(`
          original = [1, 2, 3]
          copy = original
          copy.append(4)
          print(original)`, { lang: 'python', titulo: 'Python' })}
        ${saida('[1, 2, 3, 4]')}
        <p>Quem mexeu em <code>copy</code> mudou <code>original</code> sem perceber. Em programas grandes, esse tipo
        de efeito à distância é uma das fontes de defeito mais difíceis de achar. Em Elixir, ele não pode
        acontecer:</p>
        ${codigo(`
          iex> original = [1, 2, 3]
          [1, 2, 3]
          iex> copy = original ++ [4]
          [1, 2, 3, 4]
          iex> original
          [1, 2, 3]`, { lang: 'iex' })}`,

      interno: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 250" role="img" aria-labelledby="x06d-t x06d-d">
            <title id="x06d-t">Objeto mutável e valor imutável</title>
            <desc id="x06d-d">À esquerda, orientação a objetos: dois nomes, account e other, apontam para o mesmo objeto, cujo saldo é sobrescrito de 100 para 150; os dois veem a mudança. À direita, Elixir: account aponta para o mapa com saldo 100; o depósito cria um segundo mapa com saldo 150, apontado por new_account; o primeiro continua igual.</desc>
            <defs><marker id="x06d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <text class="d-texto d-forte" x="20" y="26">objeto mutável (Python)</text>
            <rect class="d-caixa d-destaque" x="20" y="60" width="100" height="36" rx="6"/>
            <text class="d-codigo" x="70" y="83" text-anchor="middle">account</text>
            <rect class="d-caixa d-destaque" x="20" y="150" width="100" height="36" rx="6"/>
            <text class="d-codigo" x="70" y="173" text-anchor="middle">other</text>
            <rect class="d-caixa" x="170" y="92" width="120" height="62" rx="6"/>
            <text class="d-codigo" x="230" y="118" text-anchor="middle">balance:</text>
            <text class="d-codigo" x="230" y="140" text-anchor="middle">100 → 150</text>
            <path class="d-seta" d="M120 78L168 108" marker-end="url(#x06d-p)"/>
            <path class="d-seta" d="M120 168L168 140" marker-end="url(#x06d-p)"/>
            <text class="d-texto-2" x="230" y="210" text-anchor="middle">os dois nomes veem o 150</text>
            <line class="d-guia" x1="320" y1="20" x2="320" y2="230"/>
            <text class="d-texto d-forte" x="345" y="26">valor imutável (Elixir)</text>
            <rect class="d-caixa d-destaque" x="345" y="60" width="120" height="36" rx="6"/>
            <text class="d-codigo" x="405" y="83" text-anchor="middle">account</text>
            <rect class="d-caixa d-destaque" x="345" y="150" width="120" height="36" rx="6"/>
            <text class="d-codigo" x="405" y="173" text-anchor="middle">new_account</text>
            <rect class="d-caixa" x="510" y="56" width="110" height="44" rx="6"/>
            <text class="d-codigo" x="565" y="83" text-anchor="middle">balance: 100</text>
            <rect class="d-caixa" x="510" y="146" width="110" height="44" rx="6"/>
            <text class="d-codigo" x="565" y="173" text-anchor="middle">balance: 150</text>
            <path class="d-seta" d="M465 78H508" marker-end="url(#x06d-p)"/>
            <path class="d-seta" d="M465 168H508" marker-end="url(#x06d-p)"/>
            <text class="d-texto-2" x="485" y="215" text-anchor="middle">dois valores; o antigo não muda</text>
          </svg>
          <figcaption>Na POO, mudar o objeto muda o que todos os nomes veem. Em Elixir, uma mudança é sempre um valor novo.</figcaption>
        </figure>
        <p>Criar um valor novo a cada mudança parece caro, mas a BEAM não copia tudo: as partes que não mudaram são
        compartilhadas entre o valor antigo e o novo. Como nada muda, compartilhar é seguro. É o mesmo motivo que
        permite a milhares de processos lerem os mesmos dados ao mesmo tempo sem travas, como você vai ver no Módulo
        11.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Imperativo.</strong> Sistemas operacionais, drivers e firmware, escritos em C, onde o controle
          fino da memória importa.</li>
          <li><strong>Orientado a objetos.</strong> Sistemas corporativos em Java e C#, interfaces gráficas, jogos.</li>
          <li><strong>Declarativo e funcional.</strong> Consultas em SQL, processamento de dados, sistemas
          concorrentes em Elixir e Erlang, interfaces web com React, que trata cada tela como uma função dos
          dados.</li>
          <li><strong>Multiparadigma no dia a dia.</strong> Em Python, é comum ver classes convivendo com
          <code>map</code>, <code>filter</code> e compreensões de lista.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Achar que paradigma é sintaxe.</strong> Dá para escrever código imperativo em quase qualquer
          linguagem; paradigma é o modo de pensar.</li>
          <li><strong>Achar que POO é sinônimo de classes.</strong> JavaScript, por exemplo, faz orientação a
          objetos com protótipos.</li>
          <li><strong>Procurar o "melhor" paradigma.</strong> Cada um se encaixa melhor em certos problemas.</li>
          <li><strong>Levar o hábito de alterar valores para o Elixir.</strong> É a origem do erro do
          <code>Enum.each</code> da aula 5.</li>
          <li><strong>Achar que o funcional não tem estado.</strong> Tem: o estado só não fica escondido nem muda
          por baixo dos panos; ele é passado e devolvido de forma explícita.</li>
        </ul>`,

      boasPraticas: `
        <ul>
          <li>Em Elixir, pense primeiro nos dados e depois nas funções que os transformam.</li>
          <li>Prefira funções que recebem tudo de que precisam e devolvem um resultado, em vez de depender de algo
          guardado em outro lugar.</li>
          <li>Em linguagens orientadas a objetos, prefira objetos que não mudam (objetos de valor) quando
          possível.</li>
          <li>Quando dois trechos do programa precisarem dos mesmos dados, desconfie de qualquer coisa que um deles
          possa alterar.</li>
        </ul>`,

      guiados: ['ex00-a06-e01', 'ex00-a06-e02', 'ex00-a06-e03'],
      independentes: ['ex00-a06-e04', 'ex00-a06-e05'],

      desafio: {
        exercicio: 'ex00-a06-d1',
        texto: '<p>Analise um defeito real de estado compartilhado e escolha a correção que o elimina de vez.</p>',
      },

      revisao: `
        <ul>
          <li>Paradigma é um estilo de organizar o pensamento e o código.</li>
          <li>Imperativo: comandos que alteram o estado com atribuições.</li>
          <li>Orientado a objetos: objetos juntam estado e métodos; classes são moldes; encapsulamento esconde detalhes.</li>
          <li>Declarativo: diz o que se quer, não como. O funcional faz parte dessa família.</li>
          <li>Estado mutável compartilhado causa efeitos à distância; o Elixir os evita porque nada muda.</li>
        </ul>
        <details class="recordar"><summary>O que é estado, num programa imperativo?</summary>
          <div><p>O conjunto de valores guardados na memória num dado momento, que os comandos vão alterando.</p></div></details>
        <details class="recordar"><summary>Depois de <code>Account.deposit(account, 50)</code>, por que <code>account</code> ainda tem saldo 100?</summary>
          <div><p>Porque a função devolve um mapa novo; o original não muda.</p></div></details>
        <details class="recordar"><summary>O que é encapsulamento?</summary>
          <div><p>Esconder os detalhes internos de um objeto atrás dos seus métodos.</p></div></details>
        <p>A avaliação do Módulo 00 tem três questões sobre esta aula.</p>`,
    },
  }, [
    {
      id: 'ex00-a06-e01',
      tipo: 'multipla',
      conceito: 'Paradigmas',
      dificuldade: 1,
      enunciado: '<p>O que é um paradigma de programação?</p>',
      opcoes: [
        { texto: 'Um estilo de organizar o pensamento e o código, como o imperativo, o orientado a objetos ou o funcional.', correta: true },
        { texto: 'Uma linguagem de programação.', feedback: 'Uma linguagem pode favorecer um ou vários paradigmas, mas não é um.' },
        { texto: 'Um conjunto de regras de escrita de uma linguagem.', feedback: 'Isso é a sintaxe.' },
        { texto: 'Um programa que traduz código.', feedback: 'Isso é um compilador ou interpretador.' },
      ],
      dicas: [
        'Pense em "jeito de pensar", não em ferramenta.',
        'Python permite vários deles.',
        'Imperativo, orientado a objetos e funcional são exemplos.',
      ],
      explicacao: '<p>Paradigma é o modo de organizar um programa: qual é a unidade básica e como as partes se comunicam.</p>',
    },
    {
      id: 'ex00-a06-e02',
      tipo: 'lacunas',
      conceito: 'Reconhecer paradigmas',
      dificuldade: 2,
      enunciado: '<p>Indique o paradigma de cada descrição.</p>',
      formato: 'html',
      modelo: `<p>Um laço muda o valor de um contador a cada volta: {{0}}.</p>
        <p>Um carro guarda sua velocidade, e o método acelerar a aumenta: {{1}}.</p>
        <p>Uma lista nova é criada aplicando uma função a cada elemento, sem alterar a original: {{2}}.</p>`,
      lacunas: [
        { aceitas: ['imperativo'], opcoes: ['imperativo', 'orientado a objetos', 'funcional'] },
        { aceitas: ['orientado a objetos'], opcoes: ['imperativo', 'orientado a objetos', 'funcional'] },
        { aceitas: ['funcional'], opcoes: ['imperativo', 'orientado a objetos', 'funcional'] },
      ],
      dicas: [
        'Mudar um valor com atribuição é a marca do imperativo.',
        'Dados e métodos juntos num mesmo objeto indicam POO.',
        'Transformar sem alterar é funcional.',
      ],
      explicacao: '<p>Imperativo, orientado a objetos e funcional.</p>',
    },
    {
      id: 'ex00-a06-e03',
      tipo: 'vf',
      conceito: 'Orientação a objetos',
      dificuldade: 2,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'Uma classe é um molde a partir do qual se criam objetos.', valor: true, explicacao: 'Cada objeto é uma instância da classe.' },
        { texto: 'Encapsulamento é esconder os detalhes internos de um objeto atrás dos seus métodos.', valor: true, explicacao: 'Quem usa o objeto conhece só os métodos.' },
        { texto: 'O Elixir tem classes, como o Java.', valor: false, explicacao: 'O Elixir tem módulos com funções e dados separados.' },
        { texto: 'Python permite programar em mais de um paradigma.', valor: true, explicacao: 'É uma linguagem multiparadigma.' },
      ],
      dicas: [
        'Releia a Fundamentação teórica.',
        'No Elixir, a conta era um mapa e o depósito, uma função de um módulo.',
        'Só uma afirmação é falsa.',
      ],
      explicacao: '<p>Verdadeiro, verdadeiro, falso, verdadeiro.</p>',
    },
    {
      id: 'ex00-a06-e04',
      tipo: 'multipla',
      conceito: 'Estado mutável compartilhado',
      dificuldade: 3,
      enunciado: `<p>O que este programa Python escreve?</p>
        ${AC.h.codigo(`
          prices = [10, 20]
          cart = prices
          cart.append(30)
          print(prices)`, { lang: 'python' })}`,
      opcoes: [
        { texto: '<code>[10, 20, 30]</code>', correta: true },
        { texto: '<code>[10, 20]</code>', feedback: 'cart e prices são dois nomes para a mesma lista. Alterar uma altera "a outra".' },
        { texto: '<code>[30]</code>', feedback: 'append acrescenta no fim; não apaga o que havia.' },
        { texto: 'Um erro, porque cart não é uma lista.', feedback: 'cart aponta para a mesma lista que prices.' },
      ],
      dicas: [
        'cart = prices não copia a lista.',
        'Quantas listas existem na memória?',
        'Compare com o exemplo de original e copy.',
      ],
      explicacao: '<p>Há uma só lista, com dois nomes. <code>cart.append(30)</code> a altera, e <code>prices</code> vê a mudança: <code>[10, 20, 30]</code>.</p>',
    },
    {
      id: 'ex00-a06-e05',
      tipo: 'multipla',
      conceito: 'Imutabilidade',
      dificuldade: 4,
      enunciado: `<p>Com o módulo <code>Account</code> da aula já definido, o que a última linha mostra?</p>
        ${AC.h.codigo(`
          iex> acc = %{owner: "Bia", balance: 40}
          iex> Account.deposit(acc, 10)
          iex> Account.deposit(acc, 5)`, { lang: 'iex' })}`,
      opcoes: [
        { texto: '<code>%{balance: 45, owner: "Bia"}</code>', correta: true },
        { texto: '<code>%{balance: 55, owner: "Bia"}</code>', feedback: 'O primeiro depósito devolveu um mapa novo, que ninguém guardou. acc continua com saldo 40.' },
        { texto: '<code>%{balance: 40, owner: "Bia"}</code>', feedback: 'deposit devolve um mapa novo com o saldo somado; o que não muda é acc.' },
        { texto: 'Um erro, porque acc já foi usado.', feedback: 'Um valor pode ser usado quantas vezes for preciso.' },
      ],
      dicas: [
        'O resultado da segunda linha foi vinculado a algum nome?',
        'acc continua apontando para o mapa com saldo 40.',
        '40 + 5.',
      ],
      explicacao: '<p>O resultado do primeiro depósito não foi guardado, e <code>acc</code> não muda. O segundo depósito parte de 40: saldo 45. Para encadear, seria preciso <code>acc = Account.deposit(acc, 10)</code>.</p>',
      verificacao: 'iex> acc = %{owner: "Bia", balance: 40}\n%{balance: 40, owner: "Bia"}\niex> Account.deposit(acc, 10)\n%{balance: 50, owner: "Bia"}\niex> Account.deposit(acc, 5)\n%{balance: 45, owner: "Bia"}',
    },
    {
      id: 'ex00-a06-d1',
      tipo: 'multipla',
      conceito: 'Análise de estado compartilhado',
      dificuldade: 4,
      enunciado: `<p>Numa loja online em Java, a tela do carrinho e a tela de recibo recebem o mesmo objeto <code>Pedido</code>. Um desconto de cupom, aplicado pela tela do carrinho, altera o total do objeto. Às vezes o cliente recarrega o carrinho, o cupom é aplicado de novo, e o recibo mostra o desconto dobrado.</p>
        <p>Qual mudança elimina essa classe de defeito, e não só este caso?</p>`,
      opcoes: [
        { texto: 'Fazer o desconto devolver um pedido novo, sem alterar o original; cada tela decide qual valor usar.', correta: true },
        { texto: 'Pôr um aviso no código para ninguém aplicar o cupom duas vezes.', feedback: 'Avisos não impedem nada. O defeito volta na próxima mudança.' },
        { texto: 'Guardar uma flag "cupom já aplicado" dentro do objeto.', feedback: 'Corrige este caso, mas o objeto continua mutável e compartilhado: outro método pode causar o mesmo problema.' },
        { texto: 'Recarregar o recibo sempre que o carrinho mudar.', feedback: 'O recibo continuaria vendo o total já alterado.' },
      ],
      dicas: [
        'A causa é um mesmo objeto, alterável, usado por duas partes do programa.',
        'Qual das opções remove a possibilidade de alteração?',
        'Pense no Account.deposit do Elixir.',
      ],
      explicacao: '<p>O defeito nasce de estado mutável compartilhado. Quando aplicar um desconto produz um valor novo, aplicar duas vezes sobre o original dá o mesmo resultado, e nenhuma tela altera o que a outra vê. É o comportamento padrão do Elixir.</p>',
    },
  ], 'pt');
})(globalThis.AC);
