/* Módulo 1, aula 4 — Sistemas operacionais */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo } = AC.h;

  // Fatias de tempo do diagrama: qual processo usa a CPU em cada fatia.
  const fatias = ['n', 'm', 'e', 'n', 'm', 'e', 'n', 'e', 'm', 'n', 'e', 'm'];
  const linhaY = { n: 34, m: 84, e: 134 };
  const blocos = fatias
    .map((p, i) => `<rect class="d-bloco" x="${140 + i * 40}" y="${linhaY[p]}" width="36" height="30" rx="3"/>`)
    .join('');

  AC.util.registrarAula({
    id: 'm01-a04',
    modulo: 'm01',
    numero: 4,
    titulo: 'Sistemas operacionais',
    minutos: 25,
    backes: null,
    secoes: {
      objetivo: `
        <p>Você vai entender o que um sistema operacional faz, a diferença entre programa e processo, como
        vários programas parecem rodar ao mesmo tempo e como arquivos são organizados e localizados.</p>`,

      conceito: `
        <p>O <strong>${t('so', 'sistema operacional')}</strong> (SO) é o software que gerencia o hardware e
        oferece serviços aos outros programas. Exemplos: Windows, macOS, Linux (em distribuições como Ubuntu,
        Debian e Fedora), Android e iOS. A parte central do SO, que controla diretamente processador, memória e
        dispositivos, é o ${t('kernel', 'kernel')}.</p>

        <p>Suas tarefas principais:</p>
        <ul>
          <li><strong>Gerenciar processos.</strong> Um ${t('processo', 'processo')} é um programa em execução. O
          arquivo do editor de texto no disco é um programa; o editor aberto na sua tela é um processo.</li>
          <li><strong>Gerenciar a memória.</strong> Cada processo recebe sua área de RAM, e o SO impede que um
          invada a área do outro.</li>
          <li><strong>Gerenciar arquivos.</strong> O ${t('sistema-arquivos', 'sistema de arquivos')} organiza o
          armazenamento em pastas (também chamadas diretórios) e arquivos.</li>
          <li><strong>Gerenciar dispositivos.</strong> Por meio dos drivers, como você viu na aula 2.</li>
          <li><strong>Oferecer uma interface.</strong> Gráfica (janelas, ícones) ou de texto (o terminal).</li>
        </ul>`,

      funcionamento: `
        <p><strong>Multitarefa.</strong> Um núcleo de CPU executa uma instrução de um processo por vez. Mesmo
        assim, você ouve música enquanto navega. O segredo é o ${t('escalonador', 'escalonador')} do SO, que
        dá a cada processo uma fatia de tempo de poucos milissegundos e alterna entre eles tão depressa que
        tudo parece simultâneo. Com vários núcleos, alguns processos rodam de fato ao mesmo tempo, e o
        escalonador distribui o resto.</p>

        <p><strong>Chamadas de sistema.</strong> Programas comuns não têm permissão para mexer direto no
        hardware. Quando um programa em C escreve na tela, ele faz um pedido ao SO, chamado
        ${t('chamada-sistema', 'chamada de sistema')}. É o SO que, de fato, escreve.</p>

        <p><strong>Proteção de memória.</strong> Se um processo tenta acessar memória que não é dele, o SO o
        encerra. Em C você vai encontrar esse erro com o nome de <em>segmentation fault</em> (falha de
        segmentação). Ele parece assustador, mas é o SO fazendo o trabalho dele: proteger os outros
        processos.</p>

        <p><strong>Caminhos de arquivos.</strong> Cada arquivo tem um ${t('caminho', 'caminho')} que diz em
        que pasta ele está:</p>
        ${codigo(`
          Linux e macOS:  /home/ana/projetos/ola.c
          Windows:        C:\\Users\\ana\\projetos\\ola.c`, { lang: 'texto', titulo: 'O mesmo arquivo em sistemas diferentes' })}
        <p>No Linux e no macOS há uma raiz única, <code>/</code>, e as pastas são separadas por barras. No Windows
        cada disco tem uma letra e as pastas são separadas por barras invertidas.</p>`,

      exemplosSimples: `
        <p>Você pode ver os processos do seu computador agora mesmo:</p>
        <ul>
          <li>Windows: Gerenciador de Tarefas (atalho <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>).</li>
          <li>macOS: aplicativo Monitor de Atividade.</li>
          <li>Linux: o comando <code>top</code> no terminal, ou o monitor do sistema da sua distribuição.</li>
        </ul>
        <p>Repare que há muito mais processos do que janelas abertas. Boa parte são serviços do próprio SO, e
        navegadores costumam usar vários processos, um para cada grupo de abas.</p>`,

      exemplosPraticos: `
        <p><strong>Programa travado.</strong> Quando um programa para de responder, encerrá-lo pelo
        Gerenciador de Tarefas funciona porque o SO tem autoridade sobre todos os processos: ele interrompe o
        processo e recupera a memória que estava em uso.</p>

        <p><strong>O mesmo programa aberto duas vezes.</strong> Abrir o editor duas vezes, cada um com um
        documento, normalmente cria dois processos a partir de um único programa. Cada processo tem sua
        própria memória, por isso um documento não interfere no outro.</p>

        ${nota('curiosidade', `<p>O Android usa um kernel Linux. O Linux também roda na maioria dos servidores
        da internet e nos supercomputadores. E ele é escrito, em grande parte, em C.</p>`)}`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 210" role="img" aria-labelledby="a04d-t a04d-d">
            <title id="a04d-t">Um núcleo, três processos</title>
            <desc id="a04d-d">Linha do tempo com três processos: navegador, música e editor. Em cada fatia de tempo só um deles usa a CPU, e o escalonador alterna entre eles.</desc>
            <defs><marker id="a04d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <text class="d-texto d-forte" x="20" y="54">Navegador</text>
            <text class="d-texto d-forte" x="20" y="104">Música</text>
            <text class="d-texto d-forte" x="20" y="154">Editor</text>
            <line class="d-guia" x1="136" y1="49" x2="624" y2="49"/>
            <line class="d-guia" x1="136" y1="99" x2="624" y2="99"/>
            <line class="d-guia" x1="136" y1="149" x2="624" y2="149"/>
            ${blocos}
            <path class="d-seta" d="M140 186H620" marker-end="url(#a04d-p)"/>
            <text class="d-texto-2" x="140" y="204">tempo (cada bloco: alguns milissegundos)</text>
          </svg>
          <figcaption>Em cada fatia de tempo só um processo usa o núcleo. A troca é tão rápida que, para você, os três parecem rodar juntos.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Achar que sistema operacional é a interface gráfica.</strong> A interface é só uma parte;
          muitos servidores Linux nem têm interface gráfica.</li>
          <li><strong>Usar programa e processo como sinônimos.</strong> Programa é o arquivo com instruções;
          processo é esse programa em execução. Um programa pode gerar vários processos.</li>
          <li><strong>Achar que "falha de segmentação" é defeito do computador.</strong> É o SO encerrando um
          processo que tentou acessar memória que não lhe pertence. O erro está no programa.</li>
          <li><strong>Misturar barras de caminhos entre sistemas.</strong> <code>C:\\Users</code> só faz sentido no
          Windows; <code>/home</code>, no Linux.</li>
        </ul>`,

      exercicios: ['m01-a04-e01', 'm01-a04-e02', 'm01-a04-e03', 'm01-a04-e04'],

      desafio: {
        exercicio: 'm01-a04-d1',
        texto: '<p>Aplique a diferença entre programa e processo numa situação concreta.</p>',
      },

      resumo: `
        <ul>
          <li>O SO gerencia processos, memória, arquivos e dispositivos, e oferece uma interface.</li>
          <li>Processo é um programa em execução; um programa pode gerar vários processos.</li>
          <li>O escalonador alterna os processos na CPU, criando a ilusão de simultaneidade.</li>
          <li>Programas pedem serviços ao SO por chamadas de sistema.</li>
          <li>O SO protege a memória de cada processo; em C, violar isso gera uma falha de segmentação.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a04-e01',
      tipo: 'multipla',
      conceito: 'Programa e processo',
      dificuldade: 1,
      enunciado: '<p>Qual é a diferença entre programa e processo?</p>',
      opcoes: [
        { texto: 'Programa é o arquivo com as instruções; processo é esse programa em execução, com sua própria área de memória.', correta: true },
        { texto: 'São sinônimos.', feedback: 'São coisas diferentes: um está parado no disco, o outro está rodando.' },
        { texto: 'Processo é o arquivo; programa é a execução.', feedback: 'É o contrário.' },
        { texto: 'Processo é um conceito que só existe no Linux.', feedback: 'Todo sistema operacional moderno trabalha com processos.' },
      ],
      dicas: [
        'Um deles existe mesmo com o computador desligado.',
        'O outro só existe enquanto está rodando.',
        'Abrir o mesmo programa duas vezes cria quantos processos?',
      ],
      explicacao: '<p>O programa é o arquivo no armazenamento. O processo é esse programa carregado na memória e em execução, com seu próprio estado.</p>',
    },
    {
      id: 'm01-a04-e02',
      tipo: 'vf',
      conceito: 'Funções do sistema operacional',
      dificuldade: 2,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'Com um único núcleo, a impressão de vários programas rodando ao mesmo tempo vem do SO alternando a CPU entre eles muito depressa.', valor: true, explicacao: 'É o trabalho do escalonador.' },
        { texto: 'O Android usa um kernel Linux.', valor: true, explicacao: 'Sim, sobre ele o Google construiu o resto do sistema.' },
        { texto: 'Todo sistema operacional precisa de interface gráfica.', valor: false, explicacao: 'Muitos servidores funcionam só com terminal.' },
        { texto: 'Quando um programa tenta acessar memória que não lhe pertence, o SO pode encerrá-lo.', valor: true, explicacao: 'É a proteção de memória.' },
      ],
      dicas: [
        'Releia a seção sobre multitarefa.',
        'Pense em servidores de internet: alguém precisa ver janelas neles?',
        'Três afirmações são verdadeiras.',
      ],
      explicacao: '<p>Verdadeira, verdadeira, falsa, verdadeira. A interface gráfica é opcional.</p>',
    },
    {
      id: 'm01-a04-e03',
      tipo: 'lacunas',
      conceito: 'Funções do sistema operacional',
      dificuldade: 2,
      enunciado: '<p>Complete as tarefas do sistema operacional.</p>',
      formato: 'html',
      modelo: '<p>O SO divide o tempo da {{0}} entre os processos, separa a {{1}} de cada um, organiza os {{2}} em pastas e controla os dispositivos por meio de {{3}}.</p>',
      lacunas: [
        { aceitas: ['CPU'], opcoes: ['CPU', 'memória', 'arquivos', 'drivers', 'compiladores'] },
        { aceitas: ['memória'], opcoes: ['CPU', 'memória', 'arquivos', 'drivers', 'compiladores'] },
        { aceitas: ['arquivos'], opcoes: ['CPU', 'memória', 'arquivos', 'drivers', 'compiladores'] },
        { aceitas: ['drivers'], opcoes: ['CPU', 'memória', 'arquivos', 'drivers', 'compiladores'] },
      ],
      dicas: [
        'Uma tarefa é sobre tempo, outra sobre espaço.',
        'Pastas organizam o quê?',
        'Compiladores não são uma ferramenta do SO para controlar dispositivos.',
      ],
      explicacao: '<p>CPU, memória, arquivos e drivers: as quatro áreas que o SO gerencia.</p>',
    },
    {
      id: 'm01-a04-e04',
      tipo: 'multipla',
      conceito: 'Caminhos de arquivos',
      dificuldade: 1,
      enunciado: '<p>No caminho <code>/home/ana/projetos/ola.c</code>, o que é <code>ola.c</code>?</p>',
      opcoes: [
        { texto: 'O nome do arquivo.', correta: true },
        { texto: 'A pasta onde o arquivo está.', feedback: 'A pasta é projetos, logo antes.' },
        { texto: 'O nome do usuário.', feedback: 'O usuário aparece em /home/ana.' },
        { texto: 'O disco onde o arquivo está.', feedback: 'No Linux os discos não aparecem como letras no caminho.' },
      ],
      dicas: [
        'O caminho vai do mais geral ao mais específico.',
        'O último pedaço é o que você está procurando.',
        'A extensão .c indica um arquivo de código-fonte em C.',
      ],
      explicacao: '<p>O último componente do caminho é o nome do arquivo: <code>ola.c</code>. Antes dele vêm as pastas: <code>/</code>, <code>home</code>, <code>ana</code> e <code>projetos</code>.</p>',
    },
    {
      id: 'm01-a04-d1',
      tipo: 'multipla',
      conceito: 'Programa e processo',
      dificuldade: 3,
      enunciado: '<p>Um editor abre cada nova janela como um novo processo. Você abre o editor duas vezes, com documentos diferentes. Quantos programas e quantos processos do editor existem?</p>',
      opcoes: [
        { texto: '1 programa e 2 processos.', correta: true },
        { texto: '2 programas e 2 processos.', feedback: 'O arquivo do editor no disco continua sendo um só.' },
        { texto: '2 programas e 1 processo.', feedback: 'Inverteu: o que se multiplica ao abrir de novo é a execução.' },
        { texto: '1 programa e 1 processo.', feedback: 'O enunciado diz que cada janela é um processo novo.' },
      ],
      dicas: [
        'Quantos arquivos do editor existem no disco?',
        'Cada execução separada é um processo.',
        'O enunciado diz que cada janela vira um processo.',
      ],
      explicacao: '<p>Existe um único programa (o arquivo do editor) e duas execuções dele, cada uma com sua memória: dois processos. Alguns aplicativos reaproveitam um único processo para várias janelas, por isso o enunciado especificou o comportamento.</p>',
    },
  ]);
})(globalThis.AC);
