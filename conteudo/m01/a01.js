/* Módulo 1, aula 1 — Computação, programação e programas */
(function (AC) {
  'use strict';
  const { termo: t, nota } = AC.h;

  AC.util.registrarAula({
    id: 'm01-a01',
    modulo: 'm01',
    numero: 1,
    titulo: 'Computação, programação e programas',
    minutos: 20,
    backes: null,
    secoes: {
      objetivo: `
        <p>Ao final desta aula você vai conseguir explicar, com suas palavras, o que é computação, o que é um
        programa e o que faz uma pessoa que programa. Vai entender também por que um computador precisa de
        instruções tão detalhadas, e por que isso é a raiz de quase toda a dificuldade (e da graça) de programar.</p>`,

      conceito: `
        <p><strong>${t('computacao', 'Computação')}</strong> é processar informação seguindo regras precisas.
        Uma calculadora computa quando transforma "7 + 9" em "16". Um GPS computa quando transforma a sua
        posição e o seu destino em uma rota. Em todos os casos há três partes: dados que chegam
        (${t('entrada', 'entrada')}), transformações feitas sobre eles (${t('processamento', 'processamento')})
        e um resultado (${t('saida', 'saída')}).</p>

        <p>Um <strong>${t('algoritmo', 'algoritmo')}</strong> é uma sequência finita de passos precisos que
        resolve um problema. "Some as duas notas e divida por 2" é um algoritmo para calcular a média de duas
        notas. Algoritmos existem antes dos computadores: receitas, manuais de montagem e o método de fazer
        contas de dividir no papel são algoritmos.</p>

        <p>Um <strong>${t('programa', 'programa')}</strong> é um algoritmo escrito em uma linguagem que o
        computador consegue executar. O algoritmo é a ideia; o programa é essa ideia escrita, com todos os
        detalhes, em uma linguagem como C.</p>

        <p><strong>${t('programacao', 'Programação')}</strong> é o trabalho completo: entender o problema,
        planejar a solução, escrevê-la como programa, testar e corrigir. Escrever código é só uma parte, e
        nem sempre a mais difícil.</p>`,

      funcionamento: `
        <p>Um computador não entende intenções. Ele executa instruções muito simples (somar dois números,
        comparar dois valores, copiar um dado de um lugar para outro) e faz isso bilhões de vezes por segundo.
        Toda a "inteligência" de um programa está na forma como essas instruções simples foram combinadas por
        quem programou.</p>

        <p>Por isso a precisão importa tanto. Se você pede a uma pessoa "faça um café", ela preenche as lacunas
        sozinha: sabe onde fica o pó, quanta água usar, que não deve encher a xícara até transbordar. Um
        computador não preenche lacunas. Cada detalhe que você não escrever simplesmente não acontece, ou
        acontece de um jeito que você não esperava.</p>

        <p>Programar, então, é traduzir um objetivo vago ("calcular a média da turma") em passos sem
        ambiguidade: de onde vêm as notas, quantas são, o que fazer se uma estiver faltando, com quantas casas
        decimais mostrar o resultado. As linguagens de programação ajudam nessa tradução, mas quem decide os
        passos é você.</p>

        ${nota('dica', `<p>Quando um programa seu fizer algo estranho, a pergunta útil quase nunca é "por que o
        computador fez isso?", e sim "o que exatamente eu mandei ele fazer?". O computador executou o que estava
        escrito.</p>`)}`,

      exemplosSimples: `
        <p><strong>Média de duas notas.</strong> Entrada: as notas 7 e 9. Processamento: somar (16) e dividir por
        2. Saída: a média, 8.</p>

        <p><strong>Uma receita como algoritmo.</strong> "Bata 3 ovos, misture 2 xícaras de farinha, asse por 40
        minutos a 180 °C" é quase um algoritmo: os passos são finitos e têm ordem. Mas "asse até dourar" não
        é preciso o bastante para uma máquina, porque "dourado" depende de quem olha. Para um computador seria
        preciso trocar por algo mensurável, como um tempo ou uma temperatura.</p>`,

      exemplosPraticos: `
        <p>Quase todo sistema que você usa segue o modelo entrada, processamento e saída:</p>
        <div class="tabela-rolavel"><table>
          <caption>Entrada, processamento e saída em sistemas do dia a dia</caption>
          <thead><tr><th scope="col">Sistema</th><th scope="col">Entrada</th><th scope="col">Processamento</th><th scope="col">Saída</th></tr></thead>
          <tbody>
            <tr><th scope="row">Caixa eletrônico</th><td>Cartão, senha, valor do saque</td><td>Conferir a senha, verificar o saldo, descontar o valor</td><td>Notas, comprovante, novo saldo</td></tr>
            <tr><th scope="row">Aplicativo de mapas</th><td>Posição atual e destino</td><td>Procurar o caminho mais curto entre os dois pontos</td><td>Rota desenhada e instruções de voz</td></tr>
            <tr><th scope="row">Termostato do ar-condicionado</th><td>Temperatura medida e temperatura desejada</td><td>Comparar as duas</td><td>Ligar ou desligar o compressor</td></tr>
          </tbody>
        </table></div>
        <p>Repare que o processamento sempre é uma lista de decisões e cálculos que alguém teve de escrever
        antes. O caixa eletrônico não "sabe" que não pode entregar mais dinheiro do que o saldo: alguém escreveu
        essa regra.</p>`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 190" role="img" aria-labelledby="a01d-t a01d-d">
            <title id="a01d-t">Entrada, processamento e saída</title>
            <desc id="a01d-d">Três caixas ligadas por setas. Entrada: as notas 7 e 9. Processamento: somar e dividir por 2. Saída: a média 8.</desc>
            <defs><marker id="a01d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa" x="20" y="30" width="170" height="64" rx="6"/>
            <rect class="d-caixa d-destaque" x="235" y="30" width="170" height="64" rx="6"/>
            <rect class="d-caixa" x="450" y="30" width="170" height="64" rx="6"/>
            <text class="d-texto d-forte" x="105" y="67" text-anchor="middle">Entrada</text>
            <text class="d-texto d-forte" x="320" y="67" text-anchor="middle">Processamento</text>
            <text class="d-texto d-forte" x="535" y="67" text-anchor="middle">Saída</text>
            <path class="d-seta" d="M190 62H233" marker-end="url(#a01d-p)"/>
            <path class="d-seta" d="M405 62H448" marker-end="url(#a01d-p)"/>
            <text class="d-texto-2" x="105" y="126" text-anchor="middle">notas 7 e 9</text>
            <text class="d-texto-2" x="320" y="126" text-anchor="middle">(7 + 9) ÷ 2</text>
            <text class="d-texto-2" x="535" y="126" text-anchor="middle">média 8</text>
            <text class="d-texto-2" x="105" y="150" text-anchor="middle">o que o programa recebe</text>
            <text class="d-texto-2" x="320" y="150" text-anchor="middle">os passos do algoritmo</text>
            <text class="d-texto-2" x="535" y="150" text-anchor="middle">o que ele entrega</text>
          </svg>
          <figcaption>O mesmo esquema vale para um programa de três linhas e para um sistema bancário inteiro.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Achar que o computador entende o que você quis dizer.</strong> Ele executa o que está
          escrito, nem mais nem menos.</li>
          <li><strong>Confundir algoritmo com programa.</strong> O algoritmo é a sequência de passos; o programa é
          essa sequência escrita em uma linguagem específica. O mesmo algoritmo pode virar um programa em C, em
          Python ou em qualquer outra linguagem.</li>
          <li><strong>Achar que programar é decorar comandos.</strong> Comandos se consultam. O difícil, e o que
          se treina, é pensar a solução.</li>
          <li><strong>Achar que é preciso matemática avançada para começar.</strong> No início pesam mais a lógica e
          a atenção aos detalhes. A matemática necessária será ensinada no Módulo 3.</li>
        </ul>`,

      exercicios: ['m01-a01-e01', 'm01-a01-e02', 'm01-a01-e03', 'm01-a01-e04'],

      desafio: {
        exercicio: 'm01-a01-d1',
        texto: `<p>Transformar uma instrução vaga em uma instrução precisa é a habilidade número um de quem
        programa. Treine com um caso de cozinha.</p>`,
      },

      resumo: `
        <ul>
          <li>Computação é processar informação seguindo regras: entrada, processamento e saída.</li>
          <li>Algoritmo é uma sequência finita de passos precisos que resolve um problema.</li>
          <li>Programa é um algoritmo escrito em uma linguagem que o computador consegue executar.</li>
          <li>O computador não preenche lacunas: tudo que importa precisa estar escrito.</li>
          <li>Programar inclui entender, planejar, escrever, testar e corrigir.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a01-e01',
      tipo: 'multipla',
      conceito: 'Programa',
      dificuldade: 1,
      enunciado: '<p>Qual alternativa descreve melhor o que é um programa?</p>',
      opcoes: [
        { texto: 'Um algoritmo escrito em uma linguagem que o computador consegue executar.', correta: true },
        { texto: 'Qualquer arquivo salvo no computador.', feedback: 'Uma foto ou um texto também são arquivos, mas são dados, não instruções. Programa é feito de instruções.' },
        { texto: 'O próprio computador.', feedback: 'O computador é o hardware que executa programas. O programa é o conjunto de instruções.' },
        { texto: 'Uma ideia de como resolver um problema, mesmo que nunca seja escrita.', feedback: 'Isso se aproxima de um algoritmo ou de um plano. Para ser programa, a ideia precisa estar escrita em uma linguagem que o computador execute.' },
      ],
      dicas: [
        'Pense na diferença entre a ideia de uma solução e a solução escrita para uma máquina.',
        'Um programa contém instruções. Elimine as alternativas que não falam de instruções.',
        'Procure a alternativa que junta duas coisas: um algoritmo e uma linguagem executável.',
      ],
      explicacao: '<p>Programa é um algoritmo escrito em uma linguagem de programação, pronto para ser executado (às vezes depois de traduzido). Arquivos de dados, o hardware e ideias não escritas não são programas.</p>',
    },
    {
      id: 'm01-a01-e02',
      tipo: 'vf',
      conceito: 'Computação e algoritmos',
      dificuldade: 1,
      enunciado: '<p>Marque verdadeiro ou falso em cada afirmação.</p>',
      afirmacoes: [
        { texto: 'O computador consegue adivinhar a intenção de quem programou quando uma instrução está ambígua.', valor: false, explicacao: 'O computador executa literalmente o que foi escrito.' },
        { texto: 'Um mesmo algoritmo pode ser escrito em linguagens de programação diferentes.', valor: true, explicacao: 'O algoritmo é a ideia; cada linguagem é uma forma de escrevê-la.' },
        { texto: 'Em uma calculadora, os números digitados são a entrada e o resultado na tela é a saída.', valor: true, explicacao: 'É o modelo entrada, processamento e saída.' },
        { texto: 'Programar é principalmente decorar os comandos de uma linguagem.', valor: false, explicacao: 'O principal é pensar a solução; comandos se consultam.' },
      ],
      dicas: [
        'Releia a seção "Como funciona": o que o computador faz com instruções vagas?',
        'Lembre a diferença entre algoritmo (ideia) e programa (ideia escrita em uma linguagem).',
        'Duas afirmações são verdadeiras e duas são falsas.',
      ],
      explicacao: '<p>Falsa, verdadeira, verdadeira, falsa. O computador não adivinha intenções; algoritmos independem da linguagem; a calculadora segue entrada, processamento e saída; e programar é sobretudo pensar a solução.</p>',
    },
    {
      id: 'm01-a01-e03',
      tipo: 'ordenar',
      conceito: 'Etapas da programação',
      dificuldade: 2,
      enunciado: '<p>Coloque em ordem as etapas do trabalho de programar, da primeira à última.</p>',
      itens: [
        'Entender o problema',
        'Planejar a solução (o algoritmo)',
        'Escrever o programa em uma linguagem',
        'Testar com várias entradas diferentes',
        'Corrigir os erros encontrados nos testes',
      ],
      dicas: [
        'Não dá para resolver um problema que você ainda não entendeu.',
        'Escrever código vem depois de saber quais passos o programa deve seguir.',
        'Corrigir depende de saber o que está errado, e é o teste que mostra isso.',
      ],
      explicacao: '<p>Entender, planejar, escrever, testar e corrigir. Na prática, testar e corrigir se repetem várias vezes, mas a ordem lógica é essa: pular o planejamento costuma custar muito tempo depois.</p>',
    },
    {
      id: 'm01-a01-e04',
      tipo: 'lacunas',
      conceito: 'Entrada, processamento e saída',
      dificuldade: 1,
      enunciado: '<p>Complete com entrada, processamento ou saída.</p>',
      formato: 'html',
      modelo: '<p>No caixa eletrônico, o valor que você digita é a {{0}}. Verificar se há saldo suficiente faz parte do {{1}}. As notas entregues são a {{2}}.</p>',
      lacunas: [
        { aceitas: ['entrada'], opcoes: ['entrada', 'processamento', 'saída'] },
        { aceitas: ['processamento'], opcoes: ['entrada', 'processamento', 'saída'] },
        { aceitas: ['saída'], opcoes: ['entrada', 'processamento', 'saída'] },
      ],
      dicas: [
        'Pergunte, para cada parte: isso chega ao sistema, acontece dentro dele ou sai dele?',
        'Conferir o saldo é uma decisão que o sistema toma por dentro.',
        'Cada palavra é usada exatamente uma vez.',
      ],
      explicacao: '<p>O valor digitado é entrada; conferir o saldo é processamento; as notas entregues são saída.</p>',
    },
    {
      id: 'm01-a01-d1',
      tipo: 'multipla',
      conceito: 'Precisão de instruções',
      dificuldade: 3,
      enunciado: '<p>A instrução "mexa a massa até ficar homogênea" funciona para uma pessoa, mas não para uma batedeira programável. Qual reescrita resolve o problema para a máquina?</p>',
      opcoes: [
        { texto: 'Mexa bem a massa.', feedback: '"Bem" continua dependendo de julgamento. A máquina não tem como saber quando parar.' },
        { texto: 'Mexa a massa por 3 minutos na velocidade 2.', correta: true },
        { texto: 'Mexa a massa até parecer pronta.', feedback: '"Parecer pronta" é uma avaliação visual que a batedeira não sabe fazer.' },
        { texto: 'Mexa a massa com cuidado e atenção.', feedback: 'Cuidado e atenção não são medidas. Falta dizer quanto tempo e com que intensidade.' },
      ],
      dicas: [
        'O problema da instrução original é que ela depende de alguém julgar o resultado.',
        'A máquina precisa de uma condição que ela consiga medir ou contar.',
        'Procure a alternativa que diz exatamente quando parar e como mexer.',
      ],
      explicacao: '<p>"Por 3 minutos na velocidade 2" troca um julgamento por medidas que a máquina consegue executar: tempo e intensidade. É o mesmo movimento que você vai fazer o tempo todo ao programar: trocar "até ficar bom" por condições verificáveis.</p>',
    },
  ]);
})(globalThis.AC);
