/* Elixir, Módulo 00, aula 7 — Programação funcional: imutabilidade e funções puras */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, passos } = AC.h.para('pt');

  AC.util.registrarAula({
    id: 'ex00-a07',
    modulo: 'ex00',
    numero: 7,
    titulo: 'Programação funcional: imutabilidade e funções puras',
    minutos: 35,
    referencias: [
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, cap. 3 (<cite>Immutability</cite>) e cap. 5 (<cite>Anonymous Functions</cite>)',
      '<cite>Designing Elixir Systems with OTP</cite>, James Edward Gray II e Bruce A. Tate, cap. 4 (<cite>Build a Functional Core</cite>)',
      '<cite>Elixir: do zero à concorrência</cite>, Tiago Davi, cap. 1 (seção 1.1, <cite>O paradigma funcional</cite>)',
      '<cite>Elixir Succinctly</cite>, Emanuele DelBono, cap. 1 (<cite>The Language</cite>)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Explicar o que é programação funcional e de onde ela vem.</li>
          <li>Definir imutabilidade, função pura e efeito colateral, e reconhecer cada um em código.</li>
          <li>Usar funções como valores: guardar, passar como argumento e aplicar a coleções.</li>
          <li>Compor transformações com o operador pipe e separar o núcleo puro das bordas com efeitos.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a04">Aula 4</a> (vinculação), <a href="#aula-ex00-a05">aula 5</a>
        (<code>Enum</code> e funções anônimas) e <a href="#aula-ex00-a06">aula 6</a> (estado compartilhado).</p>`,

      introducao: `
        <p>Uma calculadora é confiável de um jeito muito particular: 2 + 3 dá 5 hoje, amanhã e daqui a dez anos, em
        qualquer calculadora, seja qual for a conta que você fez antes. Ela não lembra de nada nem depende de nada além
        dos números que você digita.</p>
        <p>Agora pense em "sortear um número", "ler a hora" ou "enviar uma mensagem". Cada vez que você faz, o
        resultado é outro, ou algo muda no mundo. Essas operações são necessárias, mas são mais difíceis de testar e
        de entender.</p>
        <p>A programação funcional é a ideia de escrever a maior parte do programa como a calculadora, e deixar as
        operações do segundo tipo nas bordas, poucas e bem identificadas. O Elixir foi desenhado para isso.</p>`,

      teoria: `
        <p>A ${t('programacao-funcional', 'programação funcional')} constrói programas a partir de funções que
        recebem valores e devolvem valores, como as funções da matemática. Suas raízes estão no cálculo lambda, de
        Alonzo Church, nos anos 1930. A primeira linguagem a seguir a ideia foi o Lisp, de John McCarthy, em 1958.
        Depois vieram ML, Haskell e o Erlang, criado na Ericsson em 1986 para centrais telefônicas que não podiam
        parar. O Elixir, criado por José Valim e lançado em 2012, roda na mesma máquina do Erlang.</p>
        <p>Quatro ideias sustentam o paradigma:</p>
        <ul>
          <li><strong>${t('imutabilidade', 'Imutabilidade')}:</strong> depois de criado, um valor nunca muda. Para
          "mudar", cria-se um valor novo.</li>
          <li><strong>${t('funcao-pura', 'Função pura')}:</strong> com as mesmas entradas, devolve sempre o mesmo
          resultado, e não produz ${t('efeito-colateral', 'efeito colateral')}: não escreve na tela, não grava
          arquivos, não altera nada fora dela, nem lê nada que possa mudar, como o relógio.</li>
          <li><strong>${t('transparencia-referencial', 'Transparência referencial')}:</strong> por consequência, uma
          chamada de função pura pode ser trocada pelo seu resultado sem mudar o programa. Se
          <code>double(4)</code> é 8, onde estiver escrito <code>double(4)</code> pode-se ler 8.</li>
          <li><strong>Funções como valores:</strong> uma função pode ser guardada num nome, passada como argumento ou
          devolvida por outra função. Uma ${t('funcao-de-ordem-superior', 'função de ordem superior')} é a que recebe
          ou devolve funções, como o <code>Enum.map</code>.</li>
        </ul>
        <p>Nenhum programa útil é feito só de funções puras: em algum momento ele precisa ler a entrada e mostrar a
        saída. A proposta funcional é isolar esses efeitos numa camada fina, nas bordas, e manter o resto puro.</p>`,

      tecnica: `
        <p><strong>Imutabilidade.</strong> As funções do Elixir nunca alteram o que recebem; devolvem algo novo.</p>
        ${codigo(`
          iex> list = [1, 2, 3]
          [1, 2, 3]
          iex> List.delete(list, 2)
          [1, 3]
          iex> list
          [1, 2, 3]
          iex> name = "ana"
          "ana"
          iex> String.upcase(name)
          "ANA"
          iex> name
          "ana"`, { lang: 'iex' })}
        <p><strong>Funções como valores.</strong> Uma função anônima pode ser vinculada a um nome. Para chamá-la,
        usa-se um ponto antes dos parênteses:</p>
        ${codigo(`
          iex> double = fn x -> x * 2 end
          #Function<42.3316493/1 in :erl_eval.expr/6>
          iex> double.(4)
          8
          iex> Enum.map([1, 2, 3], double)
          [2, 4, 6]`, { lang: 'iex' })}
        <p>O IEx mostra a função como <code>#Function&lt;...&gt;</code>: ela é um valor como outro qualquer, e por isso
        pode ser passada para o <code>Enum.map</code>.</p>
        <p><strong>Funções puras com nome</strong> ficam em módulos. Esta calcula um desconto em centavos:</p>
        ${codigo(`
          defmodule Pricing do
            def apply_discount(price_in_cents, percent) do
              price_in_cents - div(price_in_cents * percent, 100)
            end
          end`, { lang: 'elixir' })}
        ${codigo(`
          iex> Pricing.apply_discount(20000, 10)
          18000
          iex> Pricing.apply_discount(20000, 10)
          18000`, { lang: 'iex' })}
        <p>Mesmas entradas, mesmo resultado, nada alterado. Já estas operações têm efeitos ou dependem do mundo
        exterior, e não são puras:</p>
        ${codigo(`
          IO.puts("Order confirmed")
          DateTime.utc_now()
          :rand.uniform(6)`, { lang: 'elixir' })}
        <p>A primeira escreve na tela; a segunda devolve uma hora diferente a cada chamada; a terceira, um número
        sorteado entre 1 e 6.</p>
        <p><strong>Composição com o ${t('operador-pipe', 'operador pipe')}.</strong> <code>x |&gt; f(a)</code> é o
        mesmo que <code>f(x, a)</code>: o valor da esquerda entra como primeiro argumento da função da direita. Sem o
        pipe, as chamadas ficam aninhadas e se leem de dentro para fora:</p>
        ${codigo(`
          iex> String.split(String.downcase(String.trim("  Ana Maria  ")), " ")
          ["ana", "maria"]
          iex> "  Ana Maria  " |> String.trim() |> String.downcase() |> String.split(" ")
          ["ana", "maria"]`, { lang: 'iex' })}
        <p>As duas linhas fazem a mesma coisa. A segunda se lê na ordem em que as etapas acontecem.</p>`,

      exemplos: `
        <p><strong>Núcleo funcional e casca imperativa.</strong> Uma saudação que depende da hora. A versão abaixo é
        pura, porque recebe a hora como argumento:</p>
        ${codigo(`
          defmodule Greeting do
            def for_hour(name, hour) do
              if hour < 12, do: "Good morning, #{name}", else: "Good afternoon, #{name}"
            end
          end`, { lang: 'elixir' })}
        ${codigo(`
          iex> Greeting.for_hour("Ana", 9)
          "Good morning, Ana"
          iex> Greeting.for_hour("Ana", 15)
          "Good afternoon, Ana"`, { lang: 'iex' })}
        <p>Ler a hora de verdade fica na borda do programa, num único lugar:
        <code>Greeting.for_hour("Ana", DateTime.utc_now().hour)</code>. O núcleo pode ser testado com qualquer hora,
        sem esperar o relógio chegar lá. Essa organização, chamada de núcleo funcional e casca imperativa, é o tema
        do capítulo 4 de <cite>Designing Elixir Systems with OTP</cite> e a base da arquitetura da Elixir Academy.</p>

        <p><strong>Funções de ordem superior.</strong> <code>Enum.map</code>, <code>Enum.filter</code> e
        <code>Enum.reduce</code> recebem funções. Isso separa o "como percorrer" (que o <code>Enum</code> já sabe)
        do "o que fazer com cada elemento" (que você escreve):</p>
        ${codigo(`
          iex> Enum.filter(["Ana", "Bruno", "Eva"], fn name -> String.length(name) <= 3 end)
          ["Ana", "Eva"]`, { lang: 'iex' })}`,

      interno: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 230" role="img" aria-labelledby="x07d-t x07d-d">
            <title id="x07d-t">Função pura e função com efeitos</title>
            <desc id="x07d-d">Acima, uma função pura: só os argumentos entram e só o resultado sai. Abaixo, uma função com efeitos: além dos argumentos e do resultado, ela troca informação com o mundo exterior, como a tela, o relógio, arquivos e a rede.</desc>
            <defs><marker id="x07d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <text class="d-texto d-forte" x="20" y="24">função pura</text>
            <rect class="d-caixa" x="20" y="40" width="130" height="44" rx="6"/>
            <text class="d-texto" x="85" y="67" text-anchor="middle">argumentos</text>
            <rect class="d-caixa d-destaque" x="255" y="40" width="130" height="44" rx="6"/>
            <text class="d-texto" x="320" y="67" text-anchor="middle">função</text>
            <rect class="d-caixa" x="490" y="40" width="130" height="44" rx="6"/>
            <text class="d-texto" x="555" y="67" text-anchor="middle">resultado</text>
            <path class="d-seta" d="M150 62H253" marker-end="url(#x07d-p)"/>
            <path class="d-seta" d="M385 62H488" marker-end="url(#x07d-p)"/>
            <text class="d-texto d-forte" x="20" y="124">função com efeitos</text>
            <rect class="d-caixa" x="20" y="140" width="130" height="44" rx="6"/>
            <text class="d-texto" x="85" y="167" text-anchor="middle">argumentos</text>
            <rect class="d-caixa d-destaque" x="255" y="140" width="130" height="44" rx="6"/>
            <text class="d-texto" x="320" y="167" text-anchor="middle">função</text>
            <rect class="d-caixa" x="490" y="140" width="130" height="44" rx="6"/>
            <text class="d-texto" x="555" y="167" text-anchor="middle">resultado</text>
            <path class="d-seta" d="M150 162H253" marker-end="url(#x07d-p)"/>
            <path class="d-seta" d="M385 162H488" marker-end="url(#x07d-p)"/>
            <path class="d-seta" d="M320 184V212" marker-end="url(#x07d-p)" marker-start="url(#x07d-p)"/>
            <text class="d-texto-2" x="335" y="222">mundo exterior: tela, relógio, arquivos, rede</text>
          </svg>
          <figcaption>Tudo o que uma função pura faz cabe na sua entrada e na sua saída. Uma função com efeitos tem um canal a mais, que os testes precisam simular.</figcaption>
        </figure>
        <p>O pipe não é mágica: o compilador reescreve cada etapa como uma chamada comum, levando o valor da esquerda
        para o primeiro argumento. Acompanhe a avaliação, etapa por etapa:</p>
        ${passos('"  Ana Maria  " |> String.trim() |> String.downcase() |> String.split(" ")', [
          { codigo: '"  Ana Maria  " |> String.trim() |> String.downcase() |> String.split(" ")', html: '<p>O valor inicial entra na esteira.</p>' },
          { codigo: '"Ana Maria" |> String.downcase() |> String.split(" ")', html: '<p><code>String.trim("  Ana Maria  ")</code> devolveu um texto novo, sem os espaços das pontas. O original não mudou.</p>' },
          { codigo: '"ana maria" |> String.split(" ")', html: '<p><code>String.downcase("Ana Maria")</code> devolveu outro texto novo.</p>' },
          { codigo: '["ana", "maria"]', html: '<p><code>String.split("ana maria", " ")</code> devolveu uma lista. Cada etapa só dependeu do valor que recebeu: por isso o resultado é sempre o mesmo.</p>' },
        ])}
        <p><strong>Criar valores novos não significa copiar tudo.</strong> Acrescentar um elemento no começo de uma
        lista, com <code>[novo | lista]</code>, reaproveita a lista antiga inteira, sem copiá-la:</p>
        ${codigo(`
          iex> list = [2, 3]
          [2, 3]
          iex> [1 | list]
          [1, 2, 3]`, { lang: 'iex' })}
        <p>A lista nova é um elemento a mais apontando para a antiga. Como a antiga nunca muda, esse
        compartilhamento é seguro. A BEAM usa a mesma ideia em mapas e outras estruturas, e o Módulo 05 mostra o
        custo de cada operação.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Planilhas.</strong> Uma fórmula de planilha é uma função pura das células que ela lê: é por isso
          que a planilha pode recalcular tudo a qualquer momento.</li>
          <li><strong>Testes.</strong> Funções puras se testam só com entradas e saídas esperadas, sem banco de dados,
          rede ou relógio.</li>
          <li><strong>Cache.</strong> O resultado de uma função pura pode ser guardado e reaproveitado com segurança
          (memoização).</li>
          <li><strong>Concorrência.</strong> Dados imutáveis podem ser lidos por milhares de processos ao mesmo tempo,
          sem travas. É o que permite ao Erlang e ao Elixir atender milhões de conexões em sistemas de mensagens.</li>
          <li><strong>Interfaces web.</strong> O React descreve cada tela como função dos dados, e o Phoenix
          LiveView, do Módulo 15, segue uma ideia parecida.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Achar que o funcional proíbe efeitos.</strong> Ele os isola nas bordas; não os elimina.</li>
          <li><strong>Chamar de pura uma função que lê a hora ou uma configuração global.</strong> Se o resultado pode
          mudar com as mesmas entradas, ela não é pura.</li>
          <li><strong>Esperar que uma função altere o argumento.</strong> <code>String.upcase(name)</code> não muda
          <code>name</code>; é preciso usar o resultado.</li>
          <li><strong>Esquecer o ponto ao chamar uma função anônima.</strong> <code>double(4)</code> procura uma
          função com nome <code>double</code>, que não existe:</li>
        </ul>
        ${codigo(`
          iex> double = fn x -> x * 2 end
          #Function<42.3316493/1 in :erl_eval.expr/6>
          iex> double(4)
          ** (CompileError) undefined function double/1 (there is no such import)`, { lang: 'iex' })}
        <p>A mensagem exata varia um pouco entre versões do Elixir, mas sempre fala em <code>undefined function
        double/1</code>. A forma certa é <code>double.(4)</code>.</p>
        <ul>
          <li><strong>Pipelines enormes.</strong> Dez etapas numa linha ficam difíceis de ler; dê nomes a funções
          intermediárias.</li>
        </ul>`,

      boasPraticas: `
        <ul>
          <li>Núcleo funcional, casca imperativa: cálculos e regras em funções puras; leitura, escrita e hora nas
          bordas.</li>
          <li>Passe como argumento aquilo que muda, como a hora ou um número sorteado, em vez de buscá-lo dentro da
          função.</li>
          <li>Funções pequenas, com nomes que digam o que calculam.</li>
          <li>Comece um pipeline com os dados, não com uma chamada de função.</li>
          <li>Prefira funções com nome a funções anônimas longas: ficam testáveis e documentáveis.</li>
        </ul>`,

      guiados: ['ex00-a07-e01', 'ex00-a07-e02', 'ex00-a07-e03'],
      independentes: ['ex00-a07-e04', 'ex00-a07-e05'],

      desafio: {
        exercicio: 'ex00-a07-d1',
        texto: '<p>Encontre a impureza escondida numa função e escolha a refatoração que a torna testável.</p>',
      },

      revisao: `
        <ul>
          <li>Imutabilidade: valores nunca mudam; mudar é criar um valor novo.</li>
          <li>Função pura: mesmas entradas, mesmo resultado, sem efeitos colaterais.</li>
          <li>Transparência referencial: a chamada pura pode ser trocada pelo resultado.</li>
          <li>Funções são valores; funções de ordem superior recebem ou devolvem funções.</li>
          <li><code>x |&gt; f(a)</code> é <code>f(x, a)</code>; núcleo puro, efeitos nas bordas.</li>
        </ul>
        <details class="recordar"><summary>Quais são as duas condições para uma função ser pura?</summary>
          <div><p>Devolver sempre o mesmo resultado para as mesmas entradas e não ter efeitos colaterais.</p></div></details>
        <details class="recordar"><summary>Como se chama uma função anônima guardada em <code>double</code>?</summary>
          <div><p>Com um ponto: <code>double.(4)</code>.</p></div></details>
        <details class="recordar"><summary>O que <code>[1 | list]</code> faz com a lista antiga?</summary>
          <div><p>Nada: reaproveita-a inteira, sem copiar, como o resto da lista nova.</p></div></details>
        <p>A avaliação do Módulo 00 tem três questões sobre esta aula.</p>`,
    },
  }, [
    {
      id: 'ex00-a07-e01',
      tipo: 'vf',
      conceito: 'Funções puras',
      dificuldade: 1,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'Uma função pura devolve sempre o mesmo resultado para as mesmas entradas.', valor: true, explicacao: 'É uma das duas condições.' },
        { texto: 'Uma função que escreve na tela pode ser pura, desde que devolva sempre o mesmo valor.', valor: false, explicacao: 'Escrever na tela é um efeito colateral.' },
        { texto: 'Em Elixir, uma função pode ser passada como argumento para outra.', valor: true, explicacao: 'Funções são valores, como em Enum.map(lista, double).' },
        { texto: 'Programação funcional proíbe qualquer efeito colateral no programa.', valor: false, explicacao: 'Ela isola os efeitos nas bordas.' },
      ],
      dicas: [
        'Uma função pura tem duas condições: resultado previsível e nenhum efeito.',
        'Escrever na tela muda algo fora da função?',
        'Duas afirmações são verdadeiras.',
      ],
      explicacao: '<p>Verdadeiro, falso, verdadeiro, falso.</p>',
    },
    {
      id: 'ex00-a07-e02',
      tipo: 'multipla',
      conceito: 'Reconhecer funções puras',
      dificuldade: 2,
      enunciado: '<p>Qual destas funções é pura?</p>',
      opcoes: [
        { texto: 'Uma que recebe dois preços em centavos e devolve a soma.', correta: true },
        { texto: 'Uma que devolve a data de hoje.', feedback: 'O resultado muda a cada dia, com as mesmas entradas (nenhuma).' },
        { texto: 'Uma que grava um pedido num arquivo.', feedback: 'Gravar num arquivo é um efeito colateral.' },
        { texto: 'Uma que devolve um número sorteado entre 1 e 6.', feedback: 'O resultado muda a cada chamada.' },
      ],
      dicas: [
        'Chame cada função duas vezes, com as mesmas entradas: o resultado é igual?',
        'Ela mexe em algo fora de si mesma?',
        'Só uma passa nos dois testes.',
      ],
      explicacao: '<p>Somar dois valores depende só das entradas e não altera nada. Data, sorteio e gravação dependem do mundo exterior ou o alteram.</p>',
    },
    {
      id: 'ex00-a07-e03',
      tipo: 'lacunas',
      conceito: 'Funções como valores',
      dificuldade: 2,
      enunciado: `<p>Depois de <code>double = fn x -&gt; x * 2 end</code>, complete com o que o IEx mostra.</p>`,
      formato: 'html',
      modelo: '<p><code>double.(5)</code> mostra {{0}}. <code>Enum.map([1, 2], double)</code> mostra {{1}}.</p>',
      lacunas: [
        { aceitas: ['10'] },
        { aceitas: ['[2, 4]', '[2,4]'] },
      ],
      dicas: [
        'double dobra o número que recebe.',
        'Enum.map aplica double a cada elemento.',
        'O resultado do map é uma lista.',
      ],
      explicacao: '<p><code>double.(5)</code> é 10. <code>Enum.map([1, 2], double)</code> aplica a função a cada elemento: <code>[2, 4]</code>.</p>',
      verificacao: 'iex> double = fn x -> x * 2 end\n#Function<0.0/1 in :erl_eval.expr/6>\niex> double.(5)\n10\niex> Enum.map([1, 2], double)\n[2, 4]',
    },
    {
      id: 'ex00-a07-e04',
      tipo: 'multipla',
      conceito: 'Imutabilidade',
      dificuldade: 3,
      enunciado: `<p>O que a última linha mostra?</p>
        ${AC.h.codigo(`
          iex> name = "bia"
          iex> String.capitalize(name)
          iex> name`, { lang: 'iex' })}`,
      opcoes: [
        { texto: '<code>"bia"</code>', correta: true },
        { texto: '<code>"Bia"</code>', feedback: 'String.capitalize devolveu "Bia", mas ninguém guardou o resultado. name não muda.' },
        { texto: '<code>nil</code>', feedback: 'name continua vinculado ao texto original.' },
        { texto: 'Um erro, porque name foi alterado.', feedback: 'Nada foi alterado: valores são imutáveis.' },
      ],
      dicas: [
        'String.capitalize altera o texto que recebe?',
        'O resultado da segunda linha foi vinculado a algum nome?',
        'Valores em Elixir nunca mudam.',
      ],
      explicacao: '<p>A segunda linha devolve um texto novo, <code>"Bia"</code>, que é descartado. <code>name</code> continua <code>"bia"</code>.</p>',
      verificacao: 'iex> name = "bia"\n"bia"\niex> String.capitalize(name)\n"Bia"\niex> name\n"bia"',
    },
    {
      id: 'ex00-a07-e05',
      tipo: 'ordenar',
      conceito: 'Composição com o pipe',
      dificuldade: 3,
      enunciado: '<p>Ordene as linhas para que o pipeline transforme o texto <code>"10,9,2"</code> na lista <code>[2, 9, 10]</code>.</p>',
      codigo: true,
      itens: [
        '"10,9,2"',
        '|> String.split(",")',
        '|> Enum.map(fn s -> String.to_integer(s) end)',
        '|> Enum.sort()',
      ],
      dicas: [
        'Um pipeline começa pelos dados.',
        'Para converter cada número, primeiro é preciso separá-los.',
        'Ordenar textos e ordenar números dá resultados diferentes: "10" vem antes de "2" em ordem alfabética.',
      ],
      explicacao: '<p>Separar, converter e só então ordenar. Se a ordenação viesse antes da conversão, os textos ficariam em ordem alfabética, <code>["10", "2", "9"]</code>, e o resultado seria <code>[10, 2, 9]</code>.</p>',
      verificacao: 'iex> "10,9,2" |> String.split(",") |> Enum.map(fn s -> String.to_integer(s) end) |> Enum.sort()\n[2, 9, 10]\niex> "10,9,2" |> String.split(",") |> Enum.sort() |> Enum.map(fn s -> String.to_integer(s) end)\n[10, 2, 9]',
    },
    {
      id: 'ex00-a07-d1',
      tipo: 'multipla',
      conceito: 'Núcleo funcional',
      dificuldade: 5,
      enunciado: `<p>Esta função deveria cobrar frete grátis nos fins de semana:</p>
        ${AC.h.codigo(`
          defmodule Shipping do
            def cost(total_in_cents) do
              weekday = Date.day_of_week(Date.utc_today())
              if weekday >= 6, do: 0, else: div(total_in_cents, 10)
            end
          end`, { lang: 'elixir' })}
        <p>O teste da regra do fim de semana só passa aos sábados e domingos. Qual é a melhor refatoração?</p>`,
      opcoes: [
        { texto: 'Receber o dia da semana como argumento, cost(total_in_cents, weekday), e ler a data de hoje só na borda, onde a função é chamada.', correta: true },
        { texto: 'Rodar os testes só nos fins de semana.', feedback: 'O teste continuaria dependendo do calendário, e os dias de semana ficariam sem teste.' },
        { texto: 'Trocar Date.utc_today() por DateTime.utc_now().', feedback: 'Continua lendo o relógio dentro da função: o problema é o mesmo.' },
        { texto: 'Apagar o teste do fim de semana.', feedback: 'A regra ficaria sem verificação.' },
      ],
      dicas: [
        'Com as mesmas entradas, a função dá sempre o mesmo resultado?',
        'O que ela lê do mundo exterior?',
        'Lembre do Greeting.for_hour.',
      ],
      explicacao: '<p>A função lê a data, por isso não é pura e depende do dia em que o teste roda. Recebendo o dia como argumento, ela vira pura: <code>Shipping.cost(5000, 6)</code> é sempre 0, e <code>Shipping.cost(5000, 2)</code> é sempre 500, em qualquer dia. A data real é lida uma única vez, na borda.</p>',
      verificacao: 'iex> Date.day_of_week(~D[2026-11-28])\n6\niex> if 6 >= 6, do: 0, else: div(5000, 10)\n0\niex> if 2 >= 6, do: 0, else: div(5000, 10)\n500',
    },
  ], 'pt');
})(globalThis.AC);
