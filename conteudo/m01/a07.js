/* Módulo 1, aula 7 — Do código-fonte à execução */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, saida } = AC.h;

  AC.util.registrarAula({
    id: 'm01-a07',
    modulo: 'm01',
    numero: 7,
    titulo: 'Do código-fonte à execução',
    minutos: 30,
    backes: 'Capítulo 1, seção sobre etapas de compilação',
    secoes: {
      objetivo: `
        <p>Você vai acompanhar a viagem completa de um programa C: das quatro etapas que o compilador executa
        até o momento em que o sistema operacional coloca o programa na memória e a CPU começa a executá-lo.
        Também vai saber em que etapa cada tipo de erro aparece.</p>`,

      conceito: `
        <p>Quando você digita <code>gcc ola.c -o ola</code>, parece uma etapa só. Na verdade são quatro:</p>
        <ol>
          <li><strong>Pré-processamento.</strong> O ${t('preprocessador', 'pré-processador')} trata as linhas que
          começam com <code>#</code>. <code>#include &lt;stdio.h&gt;</code>, por exemplo, é substituída pelo
          conteúdo do arquivo <code>stdio.h</code>. Resultado: um arquivo <code>.i</code>, ainda em C.</li>
          <li><strong>Compilação.</strong> O compilador propriamente dito traduz esse C para assembly. Resultado:
          um arquivo <code>.s</code>.</li>
          <li><strong>Montagem.</strong> O ${t('montador', 'montador')} traduz o assembly para código de máquina.
          Resultado: um ${t('objeto', 'arquivo objeto')} <code>.o</code>.</li>
          <li><strong>Ligação (ou linkedição).</strong> O ${t('ligador', 'ligador')} junta o seu arquivo objeto
          com o código das funções que você usou e não escreveu, como <code>printf</code>, que vem da
          ${t('biblioteca-padrao', 'biblioteca padrão')}. Resultado: o executável.</li>
        </ol>
        <p>Depois vem a execução: o sistema operacional lê o executável do armazenamento, cria um processo,
        reserva memória para ele, copia as instruções para a RAM e manda a CPU começar. Um pequeno código de
        inicialização, que o ligador incluiu no executável, prepara o ambiente e chama a função
        <code>main</code>. Quando <code>main</code> termina, o valor que ela devolve vira o
        ${t('codigo-saida', 'código de saída')} do programa, entregue ao sistema operacional.</p>`,

      funcionamento: `
        <p>Você pode pedir ao GCC que guarde os arquivos intermediários:</p>
        ${codigo(`
          gcc -save-temps ola.c -o ola
          ls
          # ola  ola.c  ola.i  ola.o  ola.s`, { lang: 'texto', titulo: 'No terminal (Linux ou macOS)' })}
        <p>Abrindo cada um, você veria: em <code>ola.i</code>, centenas de linhas vindas de
        <code>stdio.h</code> antes do seu código; em <code>ola.s</code>, assembly; e <code>ola.o</code> já é
        binário, ilegível num editor de texto. O Módulo 12 explora esses arquivos em detalhe, e a plataforma terá
        um visualizador de compilação para isso.</p>

        <p>O código de saída fica disponível no terminal logo depois da execução:</p>
        ${codigo(`
          ./ola
          echo $?
          # 0`, { lang: 'texto', titulo: 'Vendo o código de saída (Linux ou macOS)' })}
        <p>Por convenção, 0 significa sucesso, e qualquer outro número indica algum tipo de falha. Scripts e
        outros programas usam esse número para saber se deu tudo certo.</p>`,

      exemplosSimples: `
        <p>O que acontece, em ordem, quando você digita <code>./ola</code> e aperta Enter:</p>
        <ol>
          <li>O terminal pede ao sistema operacional para executar o arquivo <code>ola</code>.</li>
          <li>O sistema operacional cria um processo e reserva memória para ele.</li>
          <li>As instruções do executável são copiadas do armazenamento para a RAM.</li>
          <li>A CPU começa o ciclo de busca, decodificação e execução no ponto de entrada do programa.</li>
          <li>O código de inicialização chama <code>main</code>.</li>
          <li><code>printf</code> pede ao sistema operacional para escrever o texto no terminal.</li>
          <li><code>main</code> devolve 0; o processo termina e o SO recupera a memória.</li>
        </ol>`,

      exemplosPraticos: `
        <p>Cada etapa tem seus erros típicos. Saber em que etapa o erro aconteceu já diz muito sobre a causa.</p>
        <div class="tabela-rolavel"><table>
          <caption>Erros típicos por etapa</caption>
          <thead><tr><th scope="col">Etapa</th><th scope="col">Exemplo de mensagem</th><th scope="col">Causa provável</th></tr></thead>
          <tbody>
            <tr><th scope="row">Pré-processamento</th><td><code>fatal error: stdoi.h: No such file or directory</code></td><td>Nome do cabeçalho digitado errado</td></tr>
            <tr><th scope="row">Compilação</th><td><code>error: expected ';' before 'return'</code></td><td>Erro de sintaxe, como um ponto e vírgula esquecido</td></tr>
            <tr><th scope="row">Ligação</th><td><code>undefined reference to 'soma'</code></td><td>Uma função foi declarada e usada, mas nunca definida</td></tr>
            <tr><th scope="row">Execução</th><td><code>Floating point exception</code></td><td>Divisão inteira por zero, entre outras operações inválidas</td></tr>
          </tbody>
        </table></div>
        <p>Repare no último caso: o programa compilou e ligou sem nenhum problema. O erro só existe quando um
        valor específico aparece durante a execução. Esses são os erros que só testes encontram.</p>
        ${saida(`
          Floating point exception (core dumped)`, 'O que o terminal do Linux mostra numa divisão inteira por zero')}
        ${nota('dica', `<p>Apesar do nome, "Floating point exception" aparece também em divisões de números
        inteiros. É um nome histórico do sinal que o Linux envia ao processo.</p>`)}`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 236" role="img" aria-labelledby="a07d-t a07d-d">
            <title id="a07d-t">Do código-fonte ao processo em execução</title>
            <desc id="a07d-d">ola.c passa pelo pré-processador e vira ola.i; o compilador gera ola.s; o montador gera ola.o; o ligador junta a biblioteca padrão e gera o executável ola; o sistema operacional o carrega na RAM e ele vira um processo.</desc>
            <defs><marker id="a07d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <rect class="d-caixa" x="20" y="24" width="84" height="48" rx="6"/>
            <rect class="d-caixa d-destaque" x="130" y="24" width="140" height="48" rx="6"/>
            <rect class="d-caixa" x="296" y="24" width="84" height="48" rx="6"/>
            <rect class="d-caixa d-destaque" x="406" y="24" width="112" height="48" rx="6"/>
            <rect class="d-caixa" x="544" y="24" width="76" height="48" rx="6"/>
            <text class="d-texto" x="62" y="53" text-anchor="middle">ola.c</text>
            <text class="d-texto" x="200" y="53" text-anchor="middle">pré-processador</text>
            <text class="d-texto" x="338" y="53" text-anchor="middle">ola.i</text>
            <text class="d-texto" x="462" y="53" text-anchor="middle">compilador</text>
            <text class="d-texto" x="582" y="53" text-anchor="middle">ola.s</text>
            <path class="d-seta" d="M104 48H128" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M270 48H294" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M380 48H404" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M518 48H542" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M582 72V104H70V134" marker-end="url(#a07d-p)"/>
            <rect class="d-caixa d-destaque" x="20" y="136" width="100" height="56" rx="6"/>
            <rect class="d-caixa" x="146" y="136" width="76" height="56" rx="6"/>
            <rect class="d-caixa d-destaque" x="248" y="136" width="118" height="56" rx="6"/>
            <rect class="d-caixa" x="392" y="136" width="96" height="56" rx="6"/>
            <rect class="d-caixa" x="514" y="136" width="106" height="56" rx="6"/>
            <text class="d-texto" x="70" y="169" text-anchor="middle">montador</text>
            <text class="d-texto" x="184" y="169" text-anchor="middle">ola.o</text>
            <text class="d-texto" x="307" y="160" text-anchor="middle">ligador</text>
            <text class="d-texto-2" x="307" y="179" text-anchor="middle">+ biblioteca</text>
            <text class="d-texto" x="440" y="160" text-anchor="middle">ola</text>
            <text class="d-texto-2" x="440" y="179" text-anchor="middle">executável</text>
            <text class="d-texto" x="567" y="160" text-anchor="middle">processo</text>
            <text class="d-texto-2" x="567" y="179" text-anchor="middle">na RAM</text>
            <path class="d-seta" d="M120 164H144" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M222 164H246" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M366 164H390" marker-end="url(#a07d-p)"/>
            <path class="d-seta" d="M488 164H512" marker-end="url(#a07d-p)"/>
            <text class="d-texto-2" x="20" y="222">Caixas destacadas são ferramentas; as demais são arquivos ou o programa em execução.</text>
          </svg>
          <figcaption>O comando gcc executa as quatro ferramentas em sequência. O sistema operacional cuida do último passo.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Achar que compilar é um passo único.</strong> São quatro etapas; o GCC só as esconde.</li>
          <li><strong>Tratar <code>undefined reference</code> como erro de sintaxe.</strong> É um erro de ligação:
          a sintaxe está certa, mas falta o código de alguma função.</li>
          <li><strong>Achar que <code>#include</code> é executado pela CPU.</strong> Ele é resolvido pelo
          pré-processador, antes mesmo da compilação.</li>
          <li><strong>Achar que <code>return 0;</code> mostra o número 0 na tela.</strong> Ele entrega o 0 ao sistema
          operacional, de forma silenciosa.</li>
          <li><strong>Achar que você escreveu o <code>printf</code>.</strong> Ele vem pronto na biblioteca padrão e
          entra no executável na etapa de ligação.</li>
        </ul>`,

      exercicios: ['m01-a07-e01', 'm01-a07-e02', 'm01-a07-e03', 'm01-a07-e04'],

      desafio: {
        exercicio: 'm01-a07-d1',
        texto: '<p>Diagnostique em que etapa um problema aconteceu, como você fará muitas vezes daqui para frente.</p>',
      },

      resumo: `
        <ul>
          <li>Compilar em C envolve pré-processamento (.i), compilação (.s), montagem (.o) e ligação (executável).</li>
          <li>O ligador junta seu código com funções prontas, como printf.</li>
          <li>Para executar, o SO cria um processo, copia o programa para a RAM e a CPU começa; a inicialização chama main.</li>
          <li>O valor devolvido por main é o código de saída; 0 indica sucesso.</li>
          <li>Cada etapa tem erros típicos; identificar a etapa ajuda a achar a causa.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a07-e01',
      tipo: 'ordenar',
      conceito: 'Etapas da compilação e execução',
      dificuldade: 2,
      enunciado: '<p>Ordene o que acontece desde o código-fonte até o programa rodando.</p>',
      itens: [
        'Pré-processamento',
        'Compilação',
        'Montagem',
        'Ligação',
        'O sistema operacional carrega o programa na RAM',
        'A CPU executa as instruções',
      ],
      dicas: [
        'As linhas com # são resolvidas primeiro.',
        'O assembly é produzido antes do código de máquina.',
        'Juntar as partes é a última coisa antes de existir um executável.',
      ],
      explicacao: '<p>Pré-processamento, compilação, montagem, ligação, carregamento e execução.</p>',
    },
    {
      id: 'm01-a07-e02',
      tipo: 'multipla',
      conceito: 'Erros de ligação',
      dificuldade: 2,
      enunciado: '<p>A mensagem <code>undefined reference to \'soma\'</code> aparece em qual etapa?</p>',
      opcoes: [
        { texto: 'Ligação.', correta: true },
        { texto: 'Pré-processamento.', feedback: 'O pré-processador só trata as linhas com #.' },
        { texto: 'Compilação.', feedback: 'A compilação aceitou a chamada, porque a função estava declarada. Faltou o código dela, e quem percebe é o ligador.' },
        { texto: 'Execução.', feedback: 'Com esse erro nem existe executável para rodar.' },
      ],
      dicas: [
        '"Referência indefinida" quer dizer que algo foi citado mas não encontrado.',
        'Qual etapa procura o código das funções para juntar tudo?',
        'É a etapa que produz o executável.',
      ],
      explicacao: '<p>O ligador procura o código de cada função usada. Se a função foi declarada mas nunca definida, ele não encontra nada para juntar e acusa <code>undefined reference</code>.</p>',
    },
    {
      id: 'm01-a07-e03',
      tipo: 'lacunas',
      conceito: 'Arquivos intermediários',
      dificuldade: 2,
      enunciado: '<p>Complete com o arquivo produzido em cada etapa.</p>',
      formato: 'html',
      modelo: '<p>O pré-processador gera {{0}}. O compilador gera {{1}}. O montador gera {{2}}.</p>',
      lacunas: [
        { aceitas: ['ola.i'], opcoes: ['ola.c', 'ola.i', 'ola.s', 'ola.o'] },
        { aceitas: ['ola.s'], opcoes: ['ola.c', 'ola.i', 'ola.s', 'ola.o'] },
        { aceitas: ['ola.o'], opcoes: ['ola.c', 'ola.i', 'ola.s', 'ola.o'] },
      ],
      dicas: [
        'O .c é a entrada, não a saída de nenhuma etapa.',
        'O compilador produz assembly.',
        'O arquivo objeto tem extensão .o.',
      ],
      explicacao: '<p>ola.i (C pré-processado), ola.s (assembly) e ola.o (objeto, código de máquina).</p>',
    },
    {
      id: 'm01-a07-e04',
      tipo: 'vf',
      conceito: 'Execução e código de saída',
      dificuldade: 2,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'O código de saída 0 costuma indicar ao sistema operacional que o programa terminou com sucesso.', valor: true, explicacao: 'É a convenção.' },
        { texto: 'A função printf é escrita por você em todo programa que a usa.', valor: false, explicacao: 'Ela vem da biblioteca padrão.' },
        { texto: 'Para executar um programa, o sistema operacional copia suas instruções do armazenamento para a RAM.', valor: true, explicacao: 'A CPU executa a partir da RAM.' },
        { texto: '#include é processado pela CPU durante a execução.', valor: false, explicacao: 'É resolvido pelo pré-processador, antes da compilação.' },
      ],
      dicas: [
        'Releia a seção sobre o código de saída.',
        'De onde vem o código de printf?',
        'Duas afirmações são falsas.',
      ],
      explicacao: '<p>Verdadeira, falsa, verdadeira, falsa.</p>',
    },
    {
      id: 'm01-a07-d1',
      tipo: 'multipla',
      conceito: 'Diagnóstico de erros',
      dificuldade: 4,
      enunciado: '<p>Um programa compila e liga sem nenhuma mensagem. Ao executar, mostra <code>Floating point exception</code> e termina. Onde está o problema e de que tipo ele é?</p>',
      opcoes: [
        { texto: 'Na execução: é um erro em tempo de execução, como uma divisão inteira por zero.', correta: true },
        { texto: 'Na ligação: faltou a biblioteca de matemática.', feedback: 'Se fosse na ligação, nem existiria executável.' },
        { texto: 'No pré-processamento: um cabeçalho está errado.', feedback: 'Erros de pré-processamento impedem a compilação.' },
        { texto: 'Na compilação: há um erro de sintaxe.', feedback: 'Com erro de sintaxe o compilador não teria gerado o programa.' },
      ],
      dicas: [
        'Se o executável foi gerado, quais etapas certamente funcionaram?',
        'O erro apareceu só depois que o programa começou a rodar.',
        'Apesar do nome, essa mensagem aparece em divisões inteiras por zero.',
      ],
      explicacao: '<p>Compilação e ligação funcionaram, porque o executável existe. O erro acontece durante a execução, quando um valor problemático aparece: uma divisão inteira por zero, por exemplo. São os erros que só testes revelam.</p>',
    },
  ]);
})(globalThis.AC);
