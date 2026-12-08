/* Módulo 1, aula 2 — Hardware e software */
(function (AC) {
  'use strict';
  const { termo: t, nota } = AC.h;

  AC.util.registrarAula({
    id: 'm01-a02',
    modulo: 'm01',
    numero: 2,
    titulo: 'Hardware e software',
    minutos: 20,
    backes: null,
    secoes: {
      objetivo: `
        <p>Você vai distinguir hardware de software, reconhecer os principais tipos de dispositivo e entender
        as camadas que existem entre você e o circuito: aplicativos, sistema operacional, firmware e hardware.</p>`,

      conceito: `
        <p><strong>${t('hardware', 'Hardware')}</strong> é tudo o que é físico no computador: processador,
        memória, placa-mãe, disco, teclado, tela, cabos. Dá para tocar.</p>

        <p><strong>${t('software', 'Software')}</strong> são os programas: instruções que dizem ao hardware o
        que fazer. O navegador, o sistema operacional e um jogo são software. Não dá para tocar, mas fica
        gravado no hardware na forma de bits.</p>

        <p>Entre os dois existe o <strong>${t('firmware', 'firmware')}</strong>: software gravado em um chip do
        próprio aparelho. O firmware da placa-mãe (chamado UEFI nos computadores atuais, BIOS nos antigos) é o
        primeiro programa a rodar quando você liga o computador; ele testa o hardware e carrega o sistema
        operacional.</p>

        <p>Os dispositivos ligados ao computador são os ${t('periferico', 'periféricos')}:</p>
        <ul>
          <li><strong>de entrada</strong>: teclado, mouse, microfone, câmera, scanner;</li>
          <li><strong>de saída</strong>: monitor, alto-falante, impressora;</li>
          <li><strong>de entrada e saída</strong>: tela sensível ao toque, pen drive, placa de rede.</li>
        </ul>`,

      funcionamento: `
        <p>Os programas comuns não conversam direto com o hardware. Eles pedem serviços ao sistema
        operacional, que conversa com cada dispositivo por meio de um ${t('driver', 'driver')}: um software
        que sabe controlar aquele modelo específico de teclado, placa de vídeo ou impressora.</p>

        <p>Veja o caminho de uma tecla apertada:</p>
        <ol>
          <li>O teclado (hardware) gera um sinal elétrico que identifica a tecla.</li>
          <li>O driver do teclado, parte do sistema operacional, traduz o sinal em "a letra a foi digitada".</li>
          <li>O sistema operacional entrega essa informação ao programa que está em primeiro plano.</li>
          <li>O programa decide o que fazer (inserir a letra no texto, por exemplo) e pede ao sistema
          operacional para desenhar a tela de novo.</li>
          <li>O driver de vídeo transforma esse pedido em sinais para a placa de vídeo, que acende os pixels.</li>
        </ol>
        <p>Essa divisão em camadas é o que permite que o mesmo editor de texto funcione com milhares de
        modelos diferentes de teclado: o editor só conhece o sistema operacional, e cada driver cuida do seu
        dispositivo.</p>`,

      exemplosSimples: `
        <p>No seu celular:</p>
        <ul>
          <li>Hardware: tela, bateria, câmera, processador, memória, antena.</li>
          <li>Software: Android ou iOS (sistema operacional), aplicativo de mensagens, aplicativo do banco.</li>
          <li>Firmware: o programa de inicialização e o que roda dentro do modem que conversa com a operadora.</li>
        </ul>
        <p>Uma foto salva no celular não é software: é um dado. Software é instrução; dado é aquilo sobre o
        que as instruções trabalham. Os dois, porém, ficam guardados do mesmo jeito: como bits.</p>`,

      exemplosPraticos: `
        <p><strong>Computador lento: hardware ou software?</strong> Muitas vezes é software: programas demais
        rodando ao mesmo tempo, um processo travado consumindo o processador. Às vezes é hardware: memória
        pouca para o que você usa, um disco antigo. Saber a diferença ajuda a não trocar peças à toa.</p>

        <p><strong>Por que um programa de Windows não abre no celular?</strong> Por dois motivos. O programa
        pede serviços ao Windows, e o Android oferece outros serviços. E, em geral, o programa foi traduzido para
        as instruções de outra ${t('arquitetura', 'arquitetura de processador')}: PCs costumam usar x86-64, e
        celulares usam ARM. As instruções de um não são as do outro.</p>

        ${nota('curiosidade', `<p>Os Macs com chip Apple (M1 em diante) usam processadores ARM. Para rodar
        programas antigos feitos para x86-64, a Apple criou o Rosetta 2, que traduz essas instruções para ARM.
        É uma ótima demonstração de que o mesmo programa precisa ser "falado" na língua de cada processador.</p>`)}`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 236" role="img" aria-labelledby="a02d-t a02d-d">
            <title id="a02d-t">Camadas entre você e o circuito</title>
            <desc id="a02d-d">Quatro faixas empilhadas, de cima para baixo: aplicativos, sistema operacional com kernel e drivers, firmware e hardware.</desc>
            <rect class="d-caixa" x="20" y="12" width="600" height="46" rx="6"/>
            <rect class="d-caixa d-destaque" x="20" y="66" width="600" height="46" rx="6"/>
            <rect class="d-caixa" x="20" y="120" width="600" height="46" rx="6"/>
            <rect class="d-caixa" x="20" y="174" width="600" height="46" rx="6"/>
            <text class="d-texto d-forte" x="38" y="40">Aplicativos</text>
            <text class="d-texto-2" x="604" y="40" text-anchor="end">navegador, editor, jogos, este site</text>
            <text class="d-texto d-forte" x="38" y="94">Sistema operacional</text>
            <text class="d-texto-2" x="604" y="94" text-anchor="end">kernel e drivers</text>
            <text class="d-texto d-forte" x="38" y="148">Firmware</text>
            <text class="d-texto-2" x="604" y="148" text-anchor="end">UEFI: inicia o computador</text>
            <text class="d-texto d-forte" x="38" y="202">Hardware</text>
            <text class="d-texto-2" x="604" y="202" text-anchor="end">processador, memória, discos, teclado, tela</text>
          </svg>
          <figcaption>Cada camada usa os serviços da camada de baixo. Os aplicativos pedem ao sistema operacional; ele controla o hardware pelos drivers.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Achar que software é só o que você instala.</strong> O sistema operacional, os drivers e o
          firmware também são software.</li>
          <li><strong>Chamar dados de software.</strong> Fotos, músicas e documentos são dados. Software é o que
          abre, edita e mostra esses dados.</li>
          <li><strong>Achar que driver é uma peça.</strong> Driver é software; a peça é o dispositivo que ele
          controla.</li>
          <li><strong>Supor que todo programa roda em qualquer aparelho.</strong> Ele depende do sistema
          operacional e da arquitetura do processador para os quais foi feito.</li>
        </ul>`,

      exercicios: ['m01-a02-e01', 'm01-a02-e02', 'm01-a02-e03', 'm01-a02-e04'],

      desafio: {
        exercicio: 'm01-a02-d1',
        texto: '<p>Junte o que você aprendeu sobre camadas e arquiteturas para explicar uma situação comum.</p>',
      },

      resumo: `
        <ul>
          <li>Hardware é a parte física; software são as instruções; firmware é software gravado num chip do aparelho.</li>
          <li>Periféricos podem ser de entrada, de saída ou dos dois tipos.</li>
          <li>Aplicativos pedem serviços ao sistema operacional, que controla o hardware por meio de drivers.</li>
          <li>Um programa depende do sistema operacional e da arquitetura do processador para os quais foi feito.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a02-e01',
      tipo: 'multipla',
      conceito: 'Hardware e software',
      dificuldade: 1,
      enunciado: '<p>Qual destes itens é hardware?</p>',
      opcoes: [
        { texto: 'Memória RAM', correta: true },
        { texto: 'Sistema operacional', feedback: 'O sistema operacional é um programa, logo é software.' },
        { texto: 'Navegador de internet', feedback: 'O navegador é um aplicativo: software.' },
        { texto: 'Driver de vídeo', feedback: 'O driver é o software que controla a placa de vídeo. A placa é hardware; o driver, não.' },
      ],
      dicas: [
        'Hardware é o que dá para tocar.',
        'Três alternativas são programas.',
        'Um driver controla uma peça, mas não é a peça.',
      ],
      explicacao: '<p>A memória RAM é um componente físico, portanto hardware. Sistema operacional, navegador e driver são programas.</p>',
    },
    {
      id: 'm01-a02-e02',
      tipo: 'vf',
      conceito: 'Camadas e periféricos',
      dificuldade: 2,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'O firmware é um software gravado em um chip do próprio aparelho.', valor: true, explicacao: 'Como o UEFI da placa-mãe.' },
        { texto: 'Um alto-falante é um dispositivo de entrada.', valor: false, explicacao: 'Ele emite som: é de saída.' },
        { texto: 'Aplicativos comuns acessam o hardware pedindo serviços ao sistema operacional.', valor: true, explicacao: 'O sistema operacional faz a ponte por meio dos drivers.' },
        { texto: 'Uma foto salva no computador é um software.', valor: false, explicacao: 'É um dado. Software é instrução.' },
      ],
      dicas: [
        'Pense no sentido em que a informação flui em cada periférico.',
        'Lembre a diferença entre instrução e dado.',
        'Duas afirmações são verdadeiras.',
      ],
      explicacao: '<p>Verdadeira, falsa, verdadeira, falsa. O alto-falante é de saída e a foto é um dado.</p>',
    },
    {
      id: 'm01-a02-e03',
      tipo: 'lacunas',
      conceito: 'Caminho de uma tecla',
      dificuldade: 2,
      enunciado: '<p>Complete o caminho de uma tecla apertada.</p>',
      formato: 'html',
      modelo: '<p>O {{0}} gera um sinal elétrico. O {{1}} do teclado, parte do sistema operacional, traduz esse sinal em uma letra. O {{2}} em uso decide o que fazer com ela.</p>',
      lacunas: [
        { aceitas: ['teclado'], opcoes: ['teclado', 'driver', 'aplicativo', 'monitor', 'firmware'] },
        { aceitas: ['driver'], opcoes: ['teclado', 'driver', 'aplicativo', 'monitor', 'firmware'] },
        { aceitas: ['aplicativo'], opcoes: ['teclado', 'driver', 'aplicativo', 'monitor', 'firmware'] },
      ],
      dicas: [
        'O caminho começa no hardware e termina no programa que você está usando.',
        'Quem sabe traduzir sinais de um dispositivo específico é um software especializado.',
        'Monitor e firmware não aparecem neste caminho.',
      ],
      explicacao: '<p>Teclado (hardware) → driver (software do sistema operacional) → aplicativo (quem decide o que fazer com a letra).</p>',
    },
    {
      id: 'm01-a02-e04',
      tipo: 'ordenar',
      conceito: 'Camadas do computador',
      dificuldade: 2,
      enunciado: '<p>Ordene as camadas da mais próxima de você até a mais próxima do circuito.</p>',
      itens: ['Aplicativos', 'Sistema operacional', 'Firmware', 'Hardware'],
      dicas: [
        'Você interage diretamente com os aplicativos.',
        'O hardware é a base física de tudo.',
        'O firmware fica gravado no hardware e é o que inicia o sistema operacional.',
      ],
      explicacao: '<p>Aplicativos, sistema operacional, firmware e hardware. Cada camada usa os serviços da que está abaixo.</p>',
    },
    {
      id: 'm01-a02-d1',
      tipo: 'multipla',
      conceito: 'Software, sistema operacional e arquitetura',
      dificuldade: 3,
      enunciado: '<p>Você tem um jogo instalado em um PC com Windows. Copia o arquivo do jogo para um celular Android e tenta abrir. Não funciona. Qual é a explicação mais precisa?</p>',
      opcoes: [
        { texto: 'O celular tem menos memória que o PC.', feedback: 'Pode até ser verdade, mas não explica: mesmo com memória de sobra, o arquivo não abriria.' },
        { texto: 'O jogo pede serviços do Windows e foi traduzido para outra arquitetura de processador, então nem os serviços nem as instruções existem no celular.', correta: true },
        { texto: 'Jogos não funcionam em celulares.', feedback: 'Existem muitos jogos para celular; eles são feitos para o sistema e o processador do celular.' },
        { texto: 'O arquivo foi corrompido na cópia.', feedback: 'Mesmo uma cópia perfeita não funcionaria. O problema é para onde o programa foi feito.' },
      ],
      dicas: [
        'Pense nas duas coisas de que um programa depende.',
        'Uma delas é o sistema operacional a quem ele pede serviços.',
        'A outra é o processador cujas instruções ele usa.',
      ],
      explicacao: '<p>Um programa depende do sistema operacional (cujos serviços chama) e da arquitetura do processador (cujas instruções contém). Windows em x86-64 e Android em ARM diferem nas duas coisas.</p>',
    },
  ]);
})(globalThis.AC);
