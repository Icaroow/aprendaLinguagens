/* Módulo 1, aula 6 — Código-fonte, compiladores e interpretadores */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, saida } = AC.h;

  AC.util.registrarAula({
    id: 'm01-a06',
    modulo: 'm01',
    numero: 6,
    titulo: 'Código-fonte, compiladores e interpretadores',
    minutos: 25,
    backes: 'Capítulo 1, seções sobre compilação',
    secoes: {
      objetivo: `
        <p>Você vai entender o que é código-fonte, como um compilador e um interpretador transformam esse
        código em execução, e que consequências práticas isso tem para quem programa em C.</p>`,

      conceito: `
        <p><strong>${t('codigo-fonte', 'Código-fonte')}</strong> é o texto do programa, escrito em uma linguagem
        de programação e salvo em um arquivo. Em C, esses arquivos terminam em <code>.c</code>. É um arquivo de
        texto comum: você pode abri-lo em qualquer editor.</p>

        <p>Um <strong>${t('compilador', 'compilador')}</strong> é um programa que lê o código-fonte inteiro,
        verifica se ele segue as regras da linguagem e o traduz para código de máquina, gerando um
        ${t('executavel', 'executável')}. Os compiladores de C mais usados são o GCC, o Clang e o MSVC (da
        Microsoft). Depois de compilado, o executável roda sem precisar do compilador nem do código-fonte.</p>

        <p>Um <strong>${t('interpretador', 'interpretador')}</strong> é um programa que lê o código e o executa
        enquanto lê, sem gerar um executável separado. Para rodar o programa, é preciso ter o interpretador.</p>

        ${nota('atencao', `<p>A fronteira não é tão nítida. O interpretador oficial de Python primeiro traduz o
        código para ${t('bytecode', 'bytecode')} e depois interpreta esse bytecode. Java compila para bytecode, que
        uma máquina virtual executa, traduzindo os trechos mais usados para código de máquina durante a
        execução. E "compilada" ou "interpretada" é uma propriedade da ferramenta, não da linguagem: existem
        interpretadores de C, embora quase ninguém os use.</p>`)}`,

      funcionamento: `
        <p>Com C, o fluxo de trabalho é: escrever, compilar, executar.</p>
        ${codigo(`
          gcc ola.c -o ola     # compila ola.c e gera o executável "ola"
          ./ola                # executa (no Windows: ola.exe)`, { lang: 'texto', titulo: 'No terminal' })}
        <p>Isso tem quatro consequências importantes:</p>
        <ol>
          <li><strong>Erros de sintaxe aparecem antes de qualquer execução.</strong> O compilador analisa o arquivo
          inteiro; se encontrar um erro, não gera o executável, e nenhuma linha do programa roda.</li>
          <li><strong>Mudou o código, precisa compilar de novo.</strong> O executável é uma fotografia do
          código-fonte no momento da compilação.</li>
          <li><strong>O executável é de uma plataforma.</strong> Um executável gerado para Linux em x86-64 não roda
          no Windows nem em ARM. O código-fonte, porém, pode ser recompilado em cada plataforma.</li>
          <li><strong>A execução costuma ser rápida.</strong> A tradução já foi feita; a CPU recebe código de
          máquina pronto.</li>
        </ol>
        <p>Com um interpretador, o erro de sintaxe pode só aparecer quando a execução chegar àquela linha (o
        interpretador de Python, na verdade, também lê o arquivo inteiro antes de começar; outros não).</p>`,

      exemplosSimples: `
        <p>Uma comparação com tradução de idiomas:</p>
        <ul>
          <li>O <strong>compilador</strong> é como um tradutor de livros: traduz o livro inteiro de uma vez. Depois
          você lê a tradução quantas vezes quiser, sem o tradutor por perto.</li>
          <li>O <strong>interpretador</strong> é como um intérprete simultâneo: traduz enquanto a pessoa fala. É
          prático, mas o intérprete precisa estar presente toda vez.</li>
        </ul>`,

      exemplosPraticos: `
        <div class="tabela-rolavel"><table>
          <caption>C compilado e Python interpretado, lado a lado</caption>
          <thead><tr><th scope="col">Pergunta</th><th scope="col">C (com GCC)</th><th scope="col">Python (CPython)</th></tr></thead>
          <tbody>
            <tr><th scope="row">O que você entrega a quem vai usar?</th><td>O executável</td><td>O código-fonte (.py)</td></tr>
            <tr><th scope="row">O que a pessoa precisa instalar?</th><td>Nada além do sistema operacional</td><td>O interpretador Python</td></tr>
            <tr><th scope="row">Quando um erro de sintaxe aparece?</th><td>Na compilação, antes de rodar</td><td>Ao iniciar a execução</td></tr>
            <tr><th scope="row">Velocidade típica</th><td>Alta</td><td>Menor, para código equivalente</td></tr>
          </tbody>
        </table></div>
        <p>Um erro típico que o compilador encontra antes de rodar qualquer coisa:</p>
        ${saida(`
          ola.c: In function 'main':
          ola.c:4:28: error: expected ';' before 'return'`, 'Mensagem do GCC')}
        <p>O <code>4:28</code> indica linha 4, coluna 28. Ler mensagens do compilador é uma habilidade que você vai
        treinar muito; nesta plataforma, elas também vêm explicadas em português.</p>`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 230" role="img" aria-labelledby="a06d-t a06d-d">
            <title id="a06d-t">Compilação e interpretação</title>
            <desc id="a06d-d">Acima, compilação: ola.c passa pelo compilador, que gera o executável ola, que então é executado. Abaixo, interpretação: ola.py é lido pelo interpretador, que executa enquanto lê.</desc>
            <defs><marker id="a06d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <text class="d-texto d-forte" x="20" y="24">Compilação (C)</text>
            <rect class="d-caixa" x="20" y="36" width="120" height="54" rx="6"/>
            <rect class="d-caixa d-destaque" x="175" y="36" width="120" height="54" rx="6"/>
            <rect class="d-caixa" x="330" y="36" width="120" height="54" rx="6"/>
            <rect class="d-caixa" x="485" y="36" width="135" height="54" rx="6"/>
            <text class="d-texto" x="80" y="60" text-anchor="middle">ola.c</text>
            <text class="d-texto-2" x="80" y="78" text-anchor="middle">código-fonte</text>
            <text class="d-texto" x="235" y="68" text-anchor="middle">compilador</text>
            <text class="d-texto" x="390" y="60" text-anchor="middle">ola</text>
            <text class="d-texto-2" x="390" y="78" text-anchor="middle">executável</text>
            <text class="d-texto" x="552" y="60" text-anchor="middle">execução</text>
            <text class="d-texto-2" x="552" y="78" text-anchor="middle">quantas vezes quiser</text>
            <path class="d-seta" d="M140 63H173" marker-end="url(#a06d-p)"/>
            <path class="d-seta" d="M295 63H328" marker-end="url(#a06d-p)"/>
            <path class="d-seta" d="M450 63H483" marker-end="url(#a06d-p)"/>
            <text class="d-texto d-forte" x="20" y="142">Interpretação (Python)</text>
            <rect class="d-caixa" x="20" y="154" width="120" height="54" rx="6"/>
            <rect class="d-caixa d-destaque" x="175" y="154" width="275" height="54" rx="6"/>
            <rect class="d-caixa" x="485" y="154" width="135" height="54" rx="6"/>
            <text class="d-texto" x="80" y="178" text-anchor="middle">ola.py</text>
            <text class="d-texto-2" x="80" y="196" text-anchor="middle">código-fonte</text>
            <text class="d-texto" x="312" y="178" text-anchor="middle">interpretador</text>
            <text class="d-texto-2" x="312" y="196" text-anchor="middle">lê e executa a cada vez</text>
            <text class="d-texto" x="552" y="186" text-anchor="middle">execução</text>
            <path class="d-seta" d="M140 181H173" marker-end="url(#a06d-p)"/>
            <path class="d-seta" d="M450 181H483" marker-end="url(#a06d-p)"/>
          </svg>
          <figcaption>Na compilação, a tradução acontece uma vez e gera um arquivo novo. Na interpretação, ela acontece a cada execução.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Editar o .c e rodar o executável antigo.</strong> Sem recompilar, nada muda. Este é, de longe,
          o erro mais comum de quem começa.</li>
          <li><strong>Achar que compilar sem erros significa programa correto.</strong> O compilador só verifica as
          regras da linguagem.</li>
          <li><strong>Esperar que um executável rode em qualquer sistema.</strong> Ele é feito para um sistema
          operacional e uma arquitetura.</li>
          <li><strong>Ignorar a primeira mensagem do compilador.</strong> Um único erro pode gerar várias mensagens
          em cascata. Corrija sempre a primeira e compile de novo.</li>
        </ul>`,

      exercicios: ['m01-a06-e01', 'm01-a06-e02', 'm01-a06-e03', 'm01-a06-e04'],

      desafio: {
        exercicio: 'm01-a06-d1',
        texto: '<p>Preveja o comportamento do compilador numa situação que confunde muita gente.</p>',
      },

      resumo: `
        <ul>
          <li>Código-fonte é o texto do programa; em C, arquivos .c.</li>
          <li>O compilador traduz o programa inteiro e gera um executável; o interpretador executa enquanto lê.</li>
          <li>Em C, um erro de sintaxe impede a geração do executável: nada roda.</li>
          <li>Mudou o código, compile de novo.</li>
          <li>O executável depende do sistema e da arquitetura; o código-fonte pode ser recompilado em outros.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a06-e01',
      tipo: 'multipla',
      conceito: 'Recompilação',
      dificuldade: 1,
      enunciado: '<p>Você corrigiu um erro em <code>ola.c</code>, salvou e rodou <code>./ola</code> de novo, mas o comportamento antigo continua. Qual é a causa mais provável?</p>',
      opcoes: [
        { texto: 'Faltou compilar de novo: o executável ainda é o da versão antiga.', correta: true },
        { texto: 'O sistema operacional bloqueou a mudança.', feedback: 'O SO não interfere no conteúdo do seu programa.' },
        { texto: 'É preciso reiniciar o computador.', feedback: 'Reiniciar não recompila nada.' },
        { texto: 'O processador guardou a versão antiga.', feedback: 'O processador executa o que está no executável, e o executável é antigo.' },
      ],
      dicas: [
        'Onde fica o código que é executado quando você roda ./ola?',
        'O executável é gerado em que momento?',
        'O que precisa acontecer entre salvar o .c e rodar o programa?',
      ],
      explicacao: '<p>O executável é gerado na compilação. Mudanças no .c só chegam a ele quando você compila de novo.</p>',
    },
    {
      id: 'm01-a06-e02',
      tipo: 'vf',
      conceito: 'Compiladores e interpretadores',
      dificuldade: 2,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'O compilador analisa o arquivo inteiro antes de gerar o executável.', valor: true, explicacao: 'Por isso um erro de sintaxe impede qualquer execução.' },
        { texto: 'Se um programa compila sem erros, ele está logicamente correto.', valor: false, explicacao: 'Erros de lógica passam pelo compilador.' },
        { texto: 'Um executável gerado para Linux em x86-64 roda sem mudanças no Windows.', valor: false, explicacao: 'Cada sistema tem seu formato de executável e seus serviços.' },
        { texto: 'Para rodar um programa em Python, normalmente é preciso ter o interpretador Python instalado.', valor: true, explicacao: 'O interpretador participa de toda execução.' },
      ],
      dicas: [
        'Pense no que o compilador consegue e não consegue verificar.',
        'Um executável depende de quê?',
        'Duas afirmações são falsas.',
      ],
      explicacao: '<p>Verdadeira, falsa, falsa, verdadeira.</p>',
    },
    {
      id: 'm01-a06-e03',
      tipo: 'ordenar',
      conceito: 'Fluxo de trabalho em C',
      dificuldade: 1,
      enunciado: '<p>Ordene os passos para executar um programa C pela primeira vez.</p>',
      itens: [
        'Escrever o código-fonte em um editor',
        'Salvar o arquivo como ola.c',
        'Compilar com gcc ola.c -o ola',
        'Executar o programa com ./ola',
        'Ler a saída no terminal',
      ],
      dicas: [
        'O compilador precisa de um arquivo para ler.',
        'Só dá para executar o que já foi gerado.',
        'A saída é a última coisa a aparecer.',
      ],
      explicacao: '<p>Escrever, salvar, compilar, executar e ler a saída. Se a compilação acusar erros, você volta ao primeiro passo.</p>',
    },
    {
      id: 'm01-a06-e04',
      tipo: 'lacunas',
      conceito: 'Compilador e interpretador',
      dificuldade: 1,
      enunciado: '<p>Complete as frases.</p>',
      formato: 'html',
      modelo: '<p>O {{0}} traduz o programa inteiro antes da execução e gera um {{1}}. O {{2}} lê e executa o código durante a execução.</p>',
      lacunas: [
        { aceitas: ['compilador'], opcoes: ['compilador', 'executável', 'interpretador', 'código-fonte', 'sistema operacional'] },
        { aceitas: ['executável'], opcoes: ['compilador', 'executável', 'interpretador', 'código-fonte', 'sistema operacional'] },
        { aceitas: ['interpretador'], opcoes: ['compilador', 'executável', 'interpretador', 'código-fonte', 'sistema operacional'] },
      ],
      dicas: [
        'Qual dos dois gera um arquivo novo?',
        'O arquivo gerado contém código de máquina pronto.',
        'O outro tradutor trabalha junto com a execução.',
      ],
      explicacao: '<p>Compilador, executável e interpretador.</p>',
    },
    {
      id: 'm01-a06-d1',
      tipo: 'multipla',
      conceito: 'Erros de compilação',
      dificuldade: 3,
      enunciado: '<p>Um programa C tem um <code>printf</code> que mostra uma mensagem na linha 3 e um erro de sintaxe na linha 50. O que acontece quando você tenta compilar e depois executar?</p>',
      opcoes: [
        { texto: 'O compilador recusa o programa e não gera o executável; nada é executado, nem a linha 3.', correta: true },
        { texto: 'A mensagem da linha 3 aparece, e o erro surge quando a execução chega à linha 50.', feedback: 'Isso poderia acontecer com alguns interpretadores. Em C, o compilador analisa o arquivo inteiro antes.' },
        { texto: 'O programa roda normalmente, ignorando a linha 50.', feedback: 'O compilador não ignora erros de sintaxe.' },
        { texto: 'O compilador corrige o erro sozinho.', feedback: 'Ele aponta o erro, mas quem corrige é você.' },
      ],
      dicas: [
        'Em C, quando acontece a verificação de sintaxe?',
        'Sem executável, existe algo para executar?',
        'Se você rodar ./ola depois disso, pode até executar uma versão antiga, se ela existir. Mas o programa novo não foi gerado.',
      ],
      explicacao: '<p>O compilador analisa o arquivo inteiro. Com um erro de sintaxe, ele não gera o executável, então nenhuma linha do programa novo roda. Cuidado: se existir um executável de uma compilação anterior, rodá-lo mostra a versão antiga.</p>',
    },
  ]);
})(globalThis.AC);
