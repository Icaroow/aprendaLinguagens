/* Elixir, Módulo 00, aula 1 — O que é programar */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, saida } = AC.h.para('pt');

  AC.util.registrarAula({
    id: 'ex00-a01',
    modulo: 'ex00',
    numero: 1,
    titulo: 'O que é programar',
    minutos: 25,
    referencias: [
      '<cite>Programming Elixir ≥ 1.6</cite>, Dave Thomas, cap. 1, seção <cite>Programming Should Be About Transforming Data</cite>',
      '<cite>Elixir in Action</cite>, 2ª ed., Saša Jurić, cap. 1 (<cite>First steps</cite>)',
      '<cite>Elixir: do zero à concorrência</cite>, Tiago Davi, cap. 1 (seções 1.1 e 1.3)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Explicar, com suas palavras, o que é um programa e o que uma pessoa faz quando programa.</li>
          <li>Descrever em linhas gerais como um computador executa um programa: processador, memória, entrada e saída.</li>
          <li>Entender por que existem linguagens de programação e o caminho do código em Elixir até a execução.</li>
          <li>Reconhecer a ideia que guia esta trilha: um programa é uma sequência de transformações de dados.</li>
        </ul>`,

      preRequisitos: `
        <p>Nenhum. Esta é a primeira aula da trilha, e ela não supõe que você já tenha programado.</p>
        <p>Se quiser ver por dentro como o processador executa instruções, as aulas
        <a href="#aula-m01-a01">1</a> e <a href="#aula-m01-a03">3 do Módulo 1 de C</a> tratam disso com calma,
        com um simulador de CPU. Não é obrigatório para seguir aqui.</p>`,

      introducao: `
        <p>Pense numa fábrica de sucos. Laranjas entram por uma ponta da esteira. Uma máquina lava, outra corta,
        outra espreme, outra coa, e na outra ponta sai suco engarrafado. Nenhuma máquina sabe fazer suco sozinha:
        cada uma faz uma única transformação simples, e o resultado aparece porque alguém decidiu a ordem das
        máquinas.</p>
        <p>Um programa funciona do mesmo jeito. Dados entram, passam por uma sequência de transformações simples e
        um resultado sai. Programar é decidir quais transformações fazer, em que ordem, e descrevê-las com tanta
        precisão que uma máquina consiga executá-las sem perguntar nada a ninguém.</p>
        <p>Guarde essa imagem da esteira. Ela vai voltar muitas vezes, porque é exatamente assim que se pensa em
        Elixir.</p>`,

      teoria: `
        <p>Um <strong>${t('programa', 'programa')}</strong> é um conjunto de instruções precisas que um computador
        executa. Por trás de todo programa existe um ${t('algoritmo', 'algoritmo')}: a sequência de passos que
        resolve o problema, independente da linguagem em que for escrita. A próxima aula é toda sobre
        algoritmos.</p>
        <p><strong>${t('programacao', 'Programação')}</strong> é o trabalho inteiro: entender o problema, planejar
        a solução, escrevê-la numa linguagem, testar e corrigir. Escrever código é só uma parte, e costuma não ser a
        mais difícil.</p>
        <p>Quase todo programa segue o modelo de três partes: ${t('entrada', 'entrada')} (os dados que chegam),
        ${t('processamento', 'processamento')} (as transformações) e ${t('saida', 'saída')} (o resultado
        entregue). Um caixa eletrônico recebe o cartão e o valor, confere o saldo e entrega o dinheiro. Um
        tradutor recebe um texto, transforma e devolve outro texto.</p>
        <p>Quem executa as instruções é o hardware. A ${t('cpu', 'CPU')} (o processador) faz operações muito
        simples, como somar dois números ou comparar dois valores, bilhões de vezes por segundo. A
        ${t('ram', 'memória RAM')} guarda o programa em execução e os dados que ele usa. O
        ${t('armazenamento', 'armazenamento')} (SSD ou disco) guarda os arquivos de forma permanente.</p>
        <p>Uma <strong>linguagem de programação</strong> é uma notação com regras exatas de escrita, a
        ${t('sintaxe', 'sintaxe')}, e de significado, a ${t('semantica', 'semântica')}. Ela existe porque o
        processador só entende sequências de bits, e ninguém consegue escrever programas grandes desse jeito. A
        linguagem deixa você escrever <code>2 + 3</code>, e uma ferramenta traduz isso para o que a máquina
        executa.</p>`,

      tecnica: `
        <p>O texto que você escreve numa linguagem se chama ${t('codigo-fonte', 'código-fonte')}. Há três
        caminhos comuns entre ele e a execução:</p>
        <ul>
          <li><strong>Compilação para código de máquina.</strong> Um ${t('compilador', 'compilador')} traduz tudo
          de uma vez para as instruções do processador. É o caso do C.</li>
          <li><strong>Interpretação.</strong> Um ${t('interpretador', 'interpretador')} lê o código e o executa
          enquanto lê.</li>
          <li><strong>Compilação para uma ${t('maquina-virtual', 'máquina virtual')}.</strong> O compilador traduz
          para um código intermediário, o ${t('bytecode', 'bytecode')}, que um programa chamado máquina virtual
          executa. É o caso do Elixir.</li>
        </ul>
        <p>O Elixir é compilado para o bytecode da ${t('beam', 'BEAM')}, a máquina virtual criada para a linguagem
        Erlang. A BEAM roda em cima do sistema operacional e usa a CPU como qualquer outro programa, mas acrescenta
        recursos próprios, como milhares de processos leves rodando ao mesmo tempo. Você vai estudar a BEAM a fundo
        no Módulo 10.</p>
        <p>Para experimentar, o Elixir traz o ${t('iex', 'IEx')}, um terminal interativo: você digita uma
        expressão, aperta Enter e ele mostra o resultado. Nas aulas, as sessões do IEx aparecem assim, com o
        <code>iex&gt;</code> na frente do que foi digitado e o resultado logo abaixo:</p>
        ${codigo(`
          iex> 2 + 3
          5
          iex> String.upcase("elixir")
          "ELIXIR"
          iex> "  Ana  " |> String.trim() |> String.upcase()
          "ANA"`, { lang: 'iex', titulo: 'Uma sessão do IEx' })}
        <p>A terceira linha é a fábrica de sucos em código. O texto <code>"  Ana  "</code> entra na esteira; o
        <code>|&gt;</code>, chamado <em>pipe</em>, leva o resultado de cada etapa para a etapa seguinte;
        <code>String.trim()</code> tira os espaços das pontas; <code>String.upcase()</code> passa tudo para
        maiúsculas. Lê-se da esquerda para a direita, na ordem em que as coisas acontecem.</p>
        <p>Programas de verdade ficam em arquivos. Um arquivo <code>.exs</code> é um script: o Elixir o compila na
        memória e o executa na hora.</p>
        ${codigo(`IO.puts("Hello, world!")`, { lang: 'elixir', titulo: 'hello.exs' })}
        ${codigo(`elixir hello.exs`, { lang: 'texto', titulo: 'No terminal' })}
        ${saida(`Hello, world!`)}
        ${nota('nota', `<p>O código das aulas de Elixir é o mesmo em português e em inglês: nomes de funções,
        variáveis e textos seguem a convenção internacional, em inglês, que é como você vai encontrá-los na
        documentação e nos projetos reais. As explicações ao redor é que mudam de idioma.</p>`, 'Sobre o código desta trilha')}`,

      exemplos: `
        <p><strong>Média de duas notas.</strong> Entrada: 7 e 9. Processamento: somar e dividir por 2. Saída:
        a média.</p>
        ${codigo(`
          iex> (7 + 9) / 2
          8.0
          iex> div(7 + 9, 2)
          8`, { lang: 'iex' })}
        <p>Repare no <code>8.0</code>. Em Elixir, o operador <code>/</code> sempre devolve um número com casas
        decimais, mesmo quando a divisão é exata. Quando você quer a divisão inteira, usa a função
        <code>div</code>. Esse tipo de detalhe é o que torna a precisão tão importante: o computador faz exatamente
        o que a linguagem define, não o que parece óbvio.</p>

        <p><strong>Transformar texto.</strong> Textos também são dados, e há funções prontas para transformá-los.</p>
        ${codigo(`
          iex> String.length("programming")
          11
          iex> String.reverse("Elixir")
          "rixilE"`, { lang: 'iex' })}

        <p><strong>Somar uma lista.</strong> Uma lista guarda vários valores em ordem, entre colchetes.</p>
        ${codigo(`
          iex> Enum.sum([3, 5, 2])
          10`, { lang: 'iex' })}
        <p>Parece um passo só, mas o computador não "vê" a lista inteira de uma vez: ele percorre os elementos um a
        um, acumulando a soma. Como exatamente isso acontece, sem mudar nenhum valor no caminho, é o assunto da
        aula 8.</p>`,

      interno: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 236" role="img" aria-labelledby="x01d-t x01d-d">
            <title id="x01d-t">Do código Elixir à execução</title>
            <desc id="x01d-d">O arquivo de código-fonte passa pelo compilador do Elixir, que produz bytecode. A BEAM, máquina virtual, executa o bytecode; ela roda sobre o sistema operacional, que usa a CPU e a memória.</desc>
            <defs><marker id="x01d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa" x="20" y="24" width="130" height="56" rx="6"/>
            <rect class="d-caixa d-destaque" x="185" y="24" width="130" height="56" rx="6"/>
            <rect class="d-caixa" x="350" y="24" width="120" height="56" rx="6"/>
            <rect class="d-caixa d-destaque" x="505" y="24" width="115" height="56" rx="6"/>
            <text class="d-texto" x="85" y="49" text-anchor="middle">código-fonte</text>
            <text class="d-texto-2" x="85" y="68" text-anchor="middle">.ex ou .exs</text>
            <text class="d-texto" x="250" y="49" text-anchor="middle">compilador</text>
            <text class="d-texto-2" x="250" y="68" text-anchor="middle">do Elixir</text>
            <text class="d-texto" x="410" y="49" text-anchor="middle">bytecode</text>
            <text class="d-texto-2" x="410" y="68" text-anchor="middle">arquivos .beam</text>
            <text class="d-texto" x="562" y="49" text-anchor="middle">BEAM</text>
            <text class="d-texto-2" x="562" y="68" text-anchor="middle">máquina virtual</text>
            <path class="d-seta" d="M150 52H183" marker-end="url(#x01d-p)"/>
            <path class="d-seta" d="M315 52H348" marker-end="url(#x01d-p)"/>
            <path class="d-seta" d="M470 52H503" marker-end="url(#x01d-p)"/>
            <rect class="d-caixa" x="20" y="122" width="600" height="40" rx="6"/>
            <text class="d-texto" x="320" y="147" text-anchor="middle">sistema operacional</text>
            <rect class="d-caixa" x="20" y="176" width="292" height="40" rx="6"/>
            <rect class="d-caixa" x="328" y="176" width="292" height="40" rx="6"/>
            <text class="d-texto" x="166" y="201" text-anchor="middle">CPU</text>
            <text class="d-texto" x="474" y="201" text-anchor="middle">memória RAM</text>
            <path class="d-seta" d="M562 80V120" marker-end="url(#x01d-p)"/>
          </svg>
          <figcaption>A BEAM é um programa como outro qualquer para o sistema operacional. Dentro dela, o bytecode do Elixir é executado.</figcaption>
        </figure>
        <p>Quando você roda <code>elixir hello.exs</code>, acontece mais ou menos isto:</p>
        <ol>
          <li>O sistema operacional inicia a BEAM, que é um programa carregado na memória como qualquer outro.</li>
          <li>O compilador do Elixir, que roda dentro da própria BEAM, lê o arquivo e o traduz para bytecode.</li>
          <li>A BEAM executa o bytecode. Cada instrução dele vira, no fim das contas, instruções da CPU.</li>
          <li><code>IO.puts</code> pede ao sistema operacional que escreva o texto no terminal.</li>
          <li>O script termina e a BEAM é encerrada.</li>
        </ol>
        <p>Em C, o compilador gera direto as instruções do processador, e o executável roda sem máquina virtual.
        Em Elixir, existe a camada da BEAM no meio. Ela custa um pouco de desempenho em contas pesadas, mas dá em
        troca recursos que seriam muito difíceis de construir à mão, como isolar falhas e rodar milhares de tarefas
        ao mesmo tempo.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Mensagens.</strong> Um aplicativo de conversa recebe o texto digitado, valida, encaminha e
          entrega. O WhatsApp foi construído sobre Erlang, que roda na mesma BEAM do Elixir, e o Discord usa Elixir
          em partes centrais do seu serviço.</li>
          <li><strong>Páginas web.</strong> Um site recebe um pedido do navegador, busca dados, monta a página e a
          devolve. O Phoenix, framework web do Elixir, é estudado no Módulo 15.</li>
          <li><strong>Processamento de dados.</strong> Ler milhares de registros, filtrar os que interessam,
          transformá-los e gerar um relatório: entrada, processamento e saída em grande escala.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Achar que o computador entende a intenção.</strong> Ele executa o que está escrito. Se o
          código diz <code>/</code>, o resultado é <code>8.0</code>, mesmo que você esperasse <code>8</code>.</li>
          <li><strong>Confundir a linguagem com o programa.</strong> Elixir é a linguagem; o programa é o que você
          escreve com ela.</li>
          <li><strong>Achar que programar é decorar comandos.</strong> Comandos se consultam na documentação. O que
          se treina é pensar a solução.</li>
          <li><strong>Confundir o IEx com um programa salvo.</strong> O que você digita no IEx some ao fechá-lo.
          Para guardar, o código vai para um arquivo.</li>
        </ul>`,

      boasPraticas: `
        <ul>
          <li>Antes de escrever código, descreva em português a entrada, o processamento e a saída.</li>
          <li>Teste com exemplos pequenos cujo resultado você já sabe, como a média de 7 e 9.</li>
          <li>Use o IEx para experimentar uma ideia de cada vez antes de colocá-la num arquivo.</li>
          <li>Leia o resultado com atenção, inclusive o formato: <code>8</code> e <code>8.0</code> são valores
          diferentes.</li>
        </ul>`,

      guiados: ['ex00-a01-e01', 'ex00-a01-e02', 'ex00-a01-e03'],
      independentes: ['ex00-a01-e04', 'ex00-a01-e05'],

      desafio: {
        exercicio: 'ex00-a01-d1',
        texto: '<p>Leia uma esteira de transformações e preveja o que sai na outra ponta.</p>',
      },

      revisao: `
        <ul>
          <li>Um programa é um conjunto de instruções precisas; por trás dele há um algoritmo.</li>
          <li>Quase todo programa tem entrada, processamento e saída.</li>
          <li>O Elixir é compilado para bytecode, que a máquina virtual BEAM executa.</li>
          <li>O pipe <code>|&gt;</code> encadeia transformações na ordem em que acontecem.</li>
          <li>Em Elixir, <code>/</code> sempre devolve um número com casas decimais; <code>div</code> faz a divisão inteira.</li>
        </ul>
        <p>Antes de abrir cada resposta, tente responder de cabeça. Lembrar ativamente fixa muito mais do que reler.</p>
        <details class="recordar"><summary>Quais são as três partes de quase todo programa?</summary>
          <div><p>Entrada, processamento e saída.</p></div></details>
        <details class="recordar"><summary>O que a BEAM executa?</summary>
          <div><p>Bytecode: o código intermediário que o compilador do Elixir (ou do Erlang) produz.</p></div></details>
        <details class="recordar"><summary>Por que <code>(7 + 9) / 2</code> dá <code>8.0</code> em Elixir?</summary>
          <div><p>Porque o operador <code>/</code> sempre devolve um float. Para a divisão inteira, usa-se
          <code>div(16, 2)</code>.</p></div></details>
        <p>A avaliação do Módulo 00 tem três questões sobre esta aula.</p>`,
    },
  }, [
    {
      id: 'ex00-a01-e01',
      tipo: 'multipla',
      conceito: 'Programa e programação',
      dificuldade: 1,
      enunciado: '<p>Qual descrição corresponde melhor ao trabalho de programar?</p>',
      opcoes: [
        { texto: 'Entender um problema, planejar a solução, escrevê-la numa linguagem, testar e corrigir.', correta: true },
        { texto: 'Decorar os comandos de uma linguagem.', feedback: 'Comandos se consultam. O centro do trabalho é pensar a solução e verificar se ela funciona.' },
        { texto: 'Digitar código o mais rápido possível.', feedback: 'Velocidade de digitação quase não importa. Entender o problema e testar importam muito.' },
        { texto: 'Instalar programas no computador.', feedback: 'Instalar é usar software pronto. Programar é criar as instruções.' },
      ],
      dicas: [
        'Pense em tudo o que acontece antes e depois de escrever o código.',
        'Programar inclui descobrir se o programa faz o que deveria.',
        'Procure a alternativa que descreve um ciclo com várias etapas.',
      ],
      explicacao: '<p>Programar é o ciclo inteiro: entender, planejar, escrever, testar e corrigir. Escrever código é uma das etapas.</p>',
    },
    {
      id: 'ex00-a01-e02',
      tipo: 'lacunas',
      conceito: 'Entrada, processamento e saída',
      dificuldade: 1,
      enunciado: '<p>Complete com entrada, processamento ou saída.</p>',
      formato: 'html',
      modelo: '<p>Num aplicativo de tradução, o texto que você digita é a {{0}}. Trocar as palavras de um idioma para o outro é o {{1}}. O texto traduzido que aparece na tela é a {{2}}.</p>',
      lacunas: [
        { aceitas: ['entrada'], opcoes: ['entrada', 'processamento', 'saída'] },
        { aceitas: ['processamento'], opcoes: ['entrada', 'processamento', 'saída'] },
        { aceitas: ['saída'], opcoes: ['entrada', 'processamento', 'saída'] },
      ],
      dicas: [
        'Para cada parte, pergunte: isso chega ao programa, acontece dentro dele ou sai dele?',
        'A transformação acontece dentro do programa.',
        'Cada palavra é usada uma única vez.',
      ],
      explicacao: '<p>O texto digitado é a entrada; a tradução é o processamento; o texto traduzido é a saída.</p>',
    },
    {
      id: 'ex00-a01-e03',
      tipo: 'multipla',
      conceito: 'Divisão em Elixir',
      dificuldade: 2,
      enunciado: `<p>O que o IEx mostra depois desta linha?</p>${AC.h.codigo('iex> (7 + 9) / 2', { lang: 'iex' })}`,
      opcoes: [
        { texto: '<code>8.0</code>', correta: true },
        { texto: '<code>8</code>', feedback: 'Seria o resultado de div(7 + 9, 2). O operador / sempre devolve um número com casas decimais.' },
        { texto: '<code>"8"</code>', feedback: 'As aspas indicariam um texto. O resultado de uma conta é um número.' },
        { texto: 'Um erro, porque 16 dividido por 2 é exato.', feedback: 'Não há erro: a divisão é válida e o resultado é um float.' },
      ],
      dicas: [
        'Releia o exemplo da média em Exemplos comentados.',
        'Em Elixir, existe uma diferença entre / e div.',
        'O operador / sempre devolve um float, mesmo quando a divisão é exata.',
      ],
      explicacao: '<p><code>/</code> sempre devolve um float em Elixir, então o resultado é <code>8.0</code>. Para a divisão inteira, use <code>div(16, 2)</code>, que dá <code>8</code>.</p>',
      verificacao: 'iex> (7 + 9) / 2\n8.0',
    },
    {
      id: 'ex00-a01-e04',
      tipo: 'ordenar',
      conceito: 'Do código à execução',
      dificuldade: 2,
      enunciado: '<p>Ordene o caminho de um programa Elixir, do texto escrito até a execução.</p>',
      itens: [
        'Escrever o código-fonte num arquivo',
        'O compilador do Elixir traduz o código para bytecode',
        'A BEAM carrega o bytecode na memória',
        'A BEAM executa o bytecode, usando a CPU',
      ],
      dicas: [
        'Tudo começa com o texto que você escreve.',
        'A máquina virtual só executa algo que já foi traduzido.',
        'Carregar vem antes de executar.',
      ],
      explicacao: '<p>Escrever, compilar para bytecode, carregar e executar. O bytecode é o intermediário entre o seu código e a CPU.</p>',
    },
    {
      id: 'ex00-a01-e05',
      tipo: 'vf',
      conceito: 'Elixir, BEAM e IEx',
      dificuldade: 3,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'A BEAM é uma máquina virtual.', valor: true, explicacao: 'Ela executa o bytecode produzido pelos compiladores do Elixir e do Erlang.' },
        { texto: 'O Elixir é compilado direto para as instruções do processador, como o C.', valor: false, explicacao: 'Ele é compilado para o bytecode da BEAM.' },
        { texto: 'No IEx, dá para avaliar uma expressão por vez e ver o resultado na hora.', valor: true, explicacao: 'É para isso que ele serve.' },
        { texto: 'Em Elixir, <code>/</code> entre dois inteiros devolve um inteiro quando a divisão é exata.', valor: false, explicacao: 'Devolve sempre um float; a divisão inteira é div.' },
      ],
      dicas: [
        'Releia a Explicação técnica, sobre os três caminhos até a execução.',
        'Qual é o papel de um bytecode?',
        'Duas afirmações são verdadeiras.',
      ],
      explicacao: '<p>Verdadeiro, falso, verdadeiro, falso.</p>',
    },
    {
      id: 'ex00-a01-d1',
      tipo: 'multipla',
      conceito: 'Pipe e transformações',
      dificuldade: 4,
      enunciado: `<p>O que esta linha produz?</p>${AC.h.codigo('iex> "  elixir  " |> String.trim() |> String.capitalize()', { lang: 'iex' })}<p><code>String.capitalize</code> deixa a primeira letra maiúscula e as outras minúsculas.</p>`,
      opcoes: [
        { texto: '<code>"Elixir"</code>', correta: true },
        { texto: '<code>"  Elixir  "</code>', feedback: 'O primeiro passo da esteira tira os espaços das pontas.' },
        { texto: '<code>"ELIXIR"</code>', feedback: 'Isso seria String.upcase. capitalize só muda a primeira letra.' },
        { texto: '<code>"  elixir  "</code>', feedback: 'Os dois passos transformam o texto; o resultado não é o original.' },
      ],
      dicas: [
        'O pipe leva o resultado de cada passo para o passo seguinte.',
        'Faça um passo de cada vez: primeiro o trim, depois o capitalize.',
        'Depois do trim, o texto é "elixir", sem espaços.',
      ],
      explicacao: '<p><code>String.trim</code> transforma <code>"  elixir  "</code> em <code>"elixir"</code>; <code>String.capitalize</code> transforma em <code>"Elixir"</code>. Ler o pipe da esquerda para a direita é ler a ordem em que as coisas acontecem.</p>',
      verificacao: 'iex> "  elixir  " |> String.trim() |> String.capitalize()\n"Elixir"',
    },
  ], 'pt');
})(globalThis.AC);
