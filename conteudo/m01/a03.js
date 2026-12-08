/* Módulo 1, aula 3 — Por dentro do computador: CPU, memória e armazenamento */
(function (AC) {
  'use strict';
  const { termo: t, nota, widget } = AC.h;

  AC.util.registrarAula({
    id: 'm01-a03',
    modulo: 'm01',
    numero: 3,
    titulo: 'Por dentro do computador: CPU, memória e armazenamento',
    minutos: 30,
    backes: null,
    secoes: {
      objetivo: `
        <p>Você vai entender o papel do processador, da memória RAM e do armazenamento, e acompanhar, passo a
        passo, como uma CPU executa um programa. Esta aula é a base de tudo que virá sobre memória e ponteiros
        em C.</p>`,

      conceito: `
        <p>A <strong>${t('cpu', 'CPU')}</strong> (processador) executa instruções. Dentro dela estão os
        ${t('registrador', 'registradores')}, pequenos espaços de armazenamento muito rápidos; a
        ${t('ula', 'ULA')}, que faz contas e comparações; e a unidade de controle, que coordena tudo. O ritmo é
        dado pelo ${t('clock', 'clock')}: um processador de 3 GHz realiza 3 bilhões de ciclos por segundo.
        Processadores atuais têm vários ${t('nucleo', 'núcleos')}, cada um capaz de executar instruções por
        conta própria.</p>

        <p>A <strong>${t('ram', 'memória RAM')}</strong> guarda os programas que estão em execução e os dados
        que eles usam. Ela é rápida, mas ${t('volatil', 'volátil')}: desligou, perdeu. Imagine a RAM como uma
        rua muito longa de caixinhas numeradas. Cada caixinha guarda 1 ${t('byte', 'byte')} e o número dela é
        o seu ${t('endereco', 'endereço')}. Essa ideia de endereço vai voltar com força quando você estudar
        ponteiros.</p>

        <p>O <strong>${t('armazenamento', 'armazenamento')}</strong> (SSD, HD, pen drive) guarda arquivos de
        forma permanente. É bem maior e bem mais lento que a RAM.</p>

        <p>Tudo isso é medido em bits e bytes. Um ${t('bit', 'bit')} vale 0 ou 1; um byte tem 8 bits.
        Quantidades maiores usam prefixos: quilobyte (KB), megabyte (MB), gigabyte (GB), terabyte (TB).</p>

        ${nota('atencao', `<p>Existe uma ambiguidade histórica: 1 KB pode significar 1000 bytes (padrão do
        Sistema Internacional) ou 1024 bytes. Para evitar confusão, criou-se o KiB (kibibyte), que vale
        exatamente 1024 bytes. Você vai entender de onde vem o 1024 no Módulo 8, quando estudar o sistema
        binário.</p>`)}`,

      funcionamento: `
        <p>A CPU repete sem parar um ciclo de três fases, chamado <strong>ciclo de busca, decodificação e
        execução</strong>:</p>
        <ol>
          <li><strong>Buscar</strong>: a CPU lê da memória a instrução que está no endereço guardado no
          ${t('pc', 'contador de programa (PC)')}, copia essa instrução para um registrador interno e avança o
          PC para a próxima.</li>
          <li><strong>Decodificar</strong>: a unidade de controle descobre o que a instrução pede: somar,
          copiar, comparar, desviar.</li>
          <li><strong>Executar</strong>: a operação acontece, e o resultado vai para um registrador ou para a
          memória.</li>
        </ol>
        <p>Repare em um detalhe fundamental: instruções e dados ficam na mesma memória. A CPU só sabe que algo
        é instrução porque o PC apontou para lá. Esse modelo se chama arquitetura de von Neumann e é usado,
        com refinamentos, até hoje.</p>

        <p>As memórias formam uma hierarquia: quanto mais rápida, menor e mais cara.</p>
        <div class="tabela-rolavel"><table>
          <caption>Hierarquia de memória (ordens de grandeza aproximadas)</caption>
          <thead><tr><th scope="col">Onde</th><th scope="col">Tamanho típico</th><th scope="col">Tempo de acesso</th><th scope="col">Perde ao desligar?</th></tr></thead>
          <tbody>
            <tr><th scope="row">Registradores</th><td>Algumas dezenas, de 8 bytes cada</td><td>Menos de 1 nanossegundo</td><td>Sim</td></tr>
            <tr><th scope="row">${t('cache', 'Cache')}</th><td>De KB a dezenas de MB</td><td>De 1 a 10 nanossegundos</td><td>Sim</td></tr>
            <tr><th scope="row">Memória RAM</th><td>De 8 a 64 GB</td><td>Cerca de 100 nanossegundos</td><td>Sim</td></tr>
            <tr><th scope="row">SSD</th><td>De 256 GB a alguns TB</td><td>Dezenas de microssegundos</td><td>Não</td></tr>
            <tr><th scope="row">HD mecânico</th><td>Vários TB</td><td>Alguns milissegundos</td><td>Não</td></tr>
          </tbody>
        </table></div>
        <p>Um nanossegundo é um bilionésimo de segundo. Do registrador ao HD, a diferença de tempo é de
        milhões de vezes. Por isso um programa precisa estar na RAM para ser executado: ler cada instrução do
        disco seria lento demais.</p>`,

      exemplosSimples: `
        <p>Uma analogia de cozinha ajuda a fixar os papéis:</p>
        <ul>
          <li>A <strong>CPU</strong> é quem cozinha: faz as operações, uma de cada vez, muito depressa.</li>
          <li>Os <strong>registradores</strong> são as mãos: seguram o que está sendo usado agora.</li>
          <li>A <strong>RAM</strong> é a bancada: espaço rápido de alcançar, mas limitado e limpo no fim do dia.</li>
          <li>O <strong>armazenamento</strong> é a despensa: cabe muito e nada se perde, mas buscar algo lá demora.</li>
        </ul>
        <p>Toda analogia tem limites. Esta não mostra, por exemplo, que a "receita" (o programa) também fica na
        bancada, junto com os ingredientes (os dados).</p>`,

      exemplosPraticos: `
        <p><strong>Abrir um programa.</strong> O programa está gravado no SSD. Quando você o abre, o sistema
        operacional copia suas instruções para a RAM, e só então a CPU começa a executá-las. É por isso que
        abrir um programa grande demora um pouco, e usá-lo depois é rápido.</p>

        <p><strong>Trabalho perdido.</strong> Você digita um texto por uma hora sem salvar e a energia cai. O
        texto estava só na RAM, que é volátil. "Salvar" significa copiar da RAM para o armazenamento.</p>

        <p><strong>Muitas abas abertas.</strong> Cada aba do navegador ocupa RAM. Quando a RAM acaba, o
        sistema operacional passa a usar uma parte do disco como extensão da memória, e tudo fica mais lento,
        porque o disco é muito mais lento que a RAM.</p>`,

      visualizacao: `
        <p>Este é um computador de brinquedo, simplificado de propósito: 16 endereços de memória, dois
        registradores de dados (A e B), o PC e o IR (registrador de instrução, que guarda a instrução atual).
        As instruções usam nomes em português. Avance fase por fase e observe o que muda a cada passo.</p>
        ${widget('cpu', { programas: 'somar,contagem' })}`,

      errosComuns: `
        <ul>
          <li><strong>Confundir memória com armazenamento.</strong> "Celular com 128 GB de memória" fala do
          armazenamento. A RAM do mesmo celular costuma ter de 4 a 12 GB.</li>
          <li><strong>Achar que a CPU guarda os arquivos.</strong> Ela só guarda, nos registradores, o que está
          usando naquele instante.</li>
          <li><strong>Achar que mais GHz significa sempre mais rápido.</strong> Quantidade de núcleos, tamanho da
          cache e quantas instruções cabem em cada ciclo pesam tanto quanto o clock.</li>
          <li><strong>Achar que a RAM guarda as coisas para sempre.</strong> Ela é volátil; o que precisa
          sobreviver tem de ir para o armazenamento.</li>
        </ul>`,

      exercicios: ['m01-a03-e01', 'm01-a03-e02', 'm01-a03-e03', 'm01-a03-e04'],

      desafio: {
        exercicio: 'm01-a03-d1',
        texto: `<p>Use o simulador da seção Visualização, mas só depois de responder: o objetivo é prever o
        resultado antes de ver. Prever e conferir é exatamente o "teste de mesa" que você vai praticar no
        Módulo 2.</p>`,
      },

      resumo: `
        <ul>
          <li>A CPU executa instruções em ciclos de busca, decodificação e execução.</li>
          <li>O PC guarda o endereço da próxima instrução; registradores guardam os valores em uso.</li>
          <li>A RAM guarda programas em execução e seus dados; cada byte tem um endereço; ela é volátil.</li>
          <li>O armazenamento é permanente, maior e muito mais lento que a RAM.</li>
          <li>Instruções e dados dividem a mesma memória.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a03-e01',
      tipo: 'multipla',
      conceito: 'Volatilidade da RAM',
      dificuldade: 1,
      enunciado: '<p>Você digitava um trabalho sem salvar e a energia caiu. Por que o texto se perdeu?</p>',
      opcoes: [
        { texto: 'O texto estava só na RAM, que perde o conteúdo sem energia.', correta: true },
        { texto: 'O SSD apagou o arquivo ao desligar.', feedback: 'O SSD não é volátil. E o texto nem tinha chegado a ele, porque não foi salvo.' },
        { texto: 'A CPU apaga tudo o que processou.', feedback: 'A CPU não é onde o texto ficava guardado.' },
        { texto: 'O sistema operacional excluiu o texto por segurança.', feedback: 'Nada foi excluído. O texto simplesmente nunca foi para o armazenamento.' },
      ],
      dicas: [
        'Onde fica um documento enquanto você o edita?',
        'Qual memória é volátil?',
        'Salvar é copiar da RAM para onde?',
      ],
      explicacao: '<p>Enquanto você edita, o texto vive na RAM. Sem salvar, ele nunca foi copiado para o armazenamento, e a RAM perde tudo quando a energia acaba.</p>',
    },
    {
      id: 'm01-a03-e02',
      tipo: 'lacunas',
      conceito: 'Ciclo da CPU',
      dificuldade: 1,
      enunciado: '<p>Complete as três fases do ciclo da CPU.</p>',
      formato: 'html',
      modelo: '<p>Primeiro a CPU {{0}} a instrução na memória. Depois a {{1}} para entender o que ela pede. Por fim, a {{2}}.</p>',
      lacunas: [
        { aceitas: ['busca'], opcoes: ['busca', 'decodifica', 'executa', 'armazena', 'compila'] },
        { aceitas: ['decodifica'], opcoes: ['busca', 'decodifica', 'executa', 'armazena', 'compila'] },
        { aceitas: ['executa'], opcoes: ['busca', 'decodifica', 'executa', 'armazena', 'compila'] },
      ],
      dicas: [
        'O nome do ciclo já lista as três fases.',
        'Antes de entender uma instrução, a CPU precisa tê-la em mãos.',
        'Compilar não é trabalho da CPU durante a execução.',
      ],
      explicacao: '<p>Busca, decodifica e executa. Esse ciclo se repete bilhões de vezes por segundo.</p>',
    },
    {
      id: 'm01-a03-e03',
      tipo: 'vf',
      conceito: 'Componentes e unidades',
      dificuldade: 2,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'Um byte é formado por 8 bits.', valor: true, explicacao: 'Essa é a definição usada em praticamente todos os computadores atuais.' },
        { texto: 'O contador de programa (PC) guarda o endereço da próxima instrução a ser buscada.', valor: true, explicacao: 'É assim que a CPU sabe onde está no programa.' },
        { texto: 'O SSD é mais rápido que a memória RAM.', valor: false, explicacao: 'A RAM é centenas de vezes mais rápida.' },
        { texto: 'Os registradores ficam dentro da CPU.', valor: true, explicacao: 'Por isso são os mais rápidos.' },
      ],
      dicas: [
        'Lembre a tabela da hierarquia de memória.',
        'O PC aponta para onde a próxima busca vai acontecer.',
        'Só uma afirmação é falsa.',
      ],
      explicacao: '<p>Apenas a terceira é falsa: a RAM é muito mais rápida que o SSD.</p>',
    },
    {
      id: 'm01-a03-e04',
      tipo: 'ordenar',
      conceito: 'Hierarquia de memória',
      dificuldade: 2,
      enunciado: '<p>Ordene da memória mais rápida para a mais lenta.</p>',
      itens: ['Registradores', 'Memória cache', 'Memória RAM', 'SSD', 'HD mecânico'],
      dicas: [
        'Quanto mais perto da CPU, mais rápido.',
        'A cache existe justamente para evitar idas à RAM.',
        'Entre os dispositivos de armazenamento, o que tem peças móveis é o mais lento.',
      ],
      explicacao: '<p>Registradores, cache, RAM, SSD e HD. A velocidade cai e a capacidade cresce à medida que se afasta da CPU.</p>',
    },
    {
      id: 'm01-a03-d1',
      tipo: 'lacunas',
      conceito: 'Execução de instruções',
      dificuldade: 3,
      enunciado: `<p>No simulador, o programa "Somar dois números" começa assim: os endereços 0 a 5 guardam as
        instruções <code>CARREGA A, [10]</code>, <code>CARREGA B, [11]</code>, <code>SOMA A, B</code>,
        <code>GUARDA A, [12]</code>, <code>MOSTRA A</code> e <code>PARA</code>; o endereço 10 guarda 7 e o 11
        guarda 5. Antes de executar, preveja:</p>`,
      formato: 'html',
      modelo: '<p>Ao final, o endereço 12 guarda o valor {{0}}. Contando com o PARA, a CPU executou {{1}} instruções.</p>',
      lacunas: [
        { aceitas: ['12', 'doze'] },
        { aceitas: ['6', 'seis'] },
      ],
      dicas: [
        'Acompanhe só os valores de A e B, instrução por instrução.',
        'GUARDA A, [12] copia para o endereço 12 o valor que A tem naquele momento.',
        'Conte cada instrução buscada na memória, do endereço 0 até o PARA.',
      ],
      explicacao: '<p>A recebe 7, B recebe 5, A passa a valer 12 e esse valor vai para o endereço 12. São seis instruções: as cinco que trabalham e o PARA. Agora confira no simulador, fase por fase.</p>',
    },
  ]);
})(globalThis.AC);
