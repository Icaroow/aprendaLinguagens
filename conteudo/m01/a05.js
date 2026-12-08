/* Módulo 1, aula 5 — Linguagens de programação: do alto ao baixo nível */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo } = AC.h;

  AC.util.registrarAula({
    id: 'm01-a05',
    modulo: 'm01',
    numero: 5,
    titulo: 'Linguagens de programação: do alto ao baixo nível',
    minutos: 25,
    backes: 'Capítulo 1, seção 1.1',
    secoes: {
      objetivo: `
        <p>Você vai entender o que é uma linguagem de programação, a diferença entre sintaxe e semântica, o
        que significa uma linguagem ser de alto ou de baixo nível, e onde a linguagem C se encaixa.</p>`,

      conceito: `
        <p>O processador só executa <strong>${t('codigo-maquina', 'código de máquina')}</strong>: instruções
        em binário, específicas de cada arquitetura. Escrever programas assim é possível, mas penoso e muito
        sujeito a erro.</p>

        <p>O <strong>${t('assembly', 'assembly')}</strong> dá nomes legíveis a cada instrução de máquina, como
        <code>mov</code> (mover) e <code>add</code> (somar). Continua sendo uma instrução de cada vez, e
        continua preso a uma arquitetura: o assembly de um PC (x86-64) não é o de um celular (ARM). Por isso
        código de máquina e assembly são chamados de ${t('baixo-nivel', 'linguagens de baixo nível')}.</p>

        <p>As ${t('alto-nivel', 'linguagens de alto nível')}, como C, Python e Java, permitem escrever
        <code>c = a + b;</code> em vez de quatro instruções de máquina, e o mesmo código serve para
        processadores diferentes. Elas precisam ser traduzidas para código de máquina antes (ou durante) a
        execução; esse é o assunto da próxima aula.</p>

        <p>Toda linguagem tem ${t('sintaxe', 'sintaxe')}, as regras de escrita, e
        ${t('semantica', 'semântica')}, o significado do que foi escrito. Um programa pode ter a sintaxe
        perfeita e mesmo assim fazer a coisa errada.</p>

        <p>E a linguagem C? Ela é de alto nível, mas dá acesso direto à memória por meio de endereços
        (ponteiros). Por isso há quem a chame de "nível médio". C foi criada por Dennis Ritchie nos
        laboratórios Bell, no início dos anos 1970, junto com o sistema operacional Unix, que foi reescrito em C
        em 1973.</p>`,

      funcionamento: `
        <p>Veja a mesma operação em três níveis. Em C:</p>
        ${codigo(`c = a + b;`, { titulo: 'C' })}
        <p>Uma tradução típica do GCC para assembly de x86-64, sem otimizações:</p>
        ${codigo(`
          mov  edx, DWORD PTR [rbp-4]    ; copia a da memória para o registrador edx
          mov  eax, DWORD PTR [rbp-8]    ; copia b para o registrador eax
          add  eax, edx                  ; eax = eax + edx
          mov  DWORD PTR [rbp-12], eax   ; guarda o resultado na memória, em c`, { lang: 'asm', titulo: 'Assembly x86-64 (sintaxe Intel)' })}
        <p>E os mesmos comandos como código de máquina, escritos em hexadecimal (cada par de dígitos é um byte):</p>
        ${codigo(`
          8B 55 FC
          8B 45 F8
          01 D0
          89 45 F4`, { lang: 'texto', titulo: 'Código de máquina' })}
        <p>No chip, cada um desses bytes é um padrão de 8 bits. O byte <code>01</code>, por exemplo, é
        <code>00000001</code>. Você vai aprender a converter entre hexadecimal e binário no Módulo 8.</p>
        ${nota('atencao', `<p>A tradução exata varia com o compilador, as opções usadas e a ordem das variáveis na
        memória. O que importa aqui é a proporção: uma linha de C virou quatro instruções de máquina, cada uma
        trabalhando com registradores e endereços.</p>`)}`,

      exemplosSimples: `
        <p><strong>Sintaxe e semântica em português.</strong></p>
        <ul>
          <li>"O gato comeu o peixe": sintaxe correta, sentido claro.</li>
          <li>"Peixe o comeu gato o": sintaxe errada; ninguém sabe o que significa.</li>
          <li>"O peixe comeu o gato": sintaxe correta, mas o sentido mudou completamente.</li>
        </ul>
        <p>Em C acontece o mesmo. Esquecer um <code>;</code> é erro de sintaxe: o compilador recusa o programa.
        Escrever <code>c = a - b;</code> quando você queria somar é um ${t('erro-logica', 'erro de lógica')}: o
        programa compila, roda e dá um resultado errado, sem nenhum aviso.</p>`,

      exemplosPraticos: `
        <div class="tabela-rolavel"><table>
          <caption>Onde algumas linguagens são usadas</caption>
          <thead><tr><th scope="col">Linguagem</th><th scope="col">Nível</th><th scope="col">Usos comuns</th></tr></thead>
          <tbody>
            <tr><th scope="row">C</th><td>Alto, com acesso à memória</td><td>Kernels de sistemas operacionais (o do Linux é escrito majoritariamente em C), firmware, sistemas embarcados, bancos de dados como o SQLite, o interpretador oficial de Python</td></tr>
            <tr><th scope="row">Python</th><td>Alto</td><td>Ciência de dados, automação, ensino, serviços web</td></tr>
            <tr><th scope="row">JavaScript</th><td>Alto</td><td>Páginas web (este site é escrito nela), servidores</td></tr>
            <tr><th scope="row">Assembly</th><td>Baixo</td><td>Inicialização do sistema, trechos que precisam de controle total do processador</td></tr>
          </tbody>
        </table></div>
        <p>Aprender C é aprender como as outras linguagens funcionam por baixo: muitas delas são, literalmente,
        programas escritos em C.</p>`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 268" role="img" aria-labelledby="a05d-t a05d-d">
            <title id="a05d-t">Níveis de abstração das linguagens</title>
            <desc id="a05d-d">Escada de cima para baixo: Python e JavaScript, C, assembly, código de máquina e hardware. Quanto mais alto, mais perto do raciocínio humano; quanto mais baixo, mais perto do circuito.</desc>
            <defs><marker id="a05d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <path class="d-seta" d="M56 238V22" marker-end="url(#a05d-p)" marker-start="url(#a05d-p)"/>
            <text class="d-texto-2" x="70" y="30">mais perto de você</text>
            <text class="d-texto-2" x="70" y="240">mais perto do circuito</text>
            <rect class="d-caixa" x="230" y="12" width="390" height="36" rx="6"/>
            <rect class="d-caixa d-destaque" x="230" y="58" width="390" height="36" rx="6"/>
            <rect class="d-caixa" x="230" y="104" width="390" height="36" rx="6"/>
            <rect class="d-caixa" x="230" y="150" width="390" height="36" rx="6"/>
            <rect class="d-caixa" x="230" y="196" width="390" height="36" rx="6"/>
            <text class="d-texto d-forte" x="246" y="35">Python, JavaScript</text>
            <text class="d-texto-2" x="604" y="35" text-anchor="end">alto nível</text>
            <text class="d-texto d-forte" x="246" y="81">C</text>
            <text class="d-texto-2" x="604" y="81" text-anchor="end">alto nível com acesso à memória</text>
            <text class="d-texto d-forte" x="246" y="127">Assembly</text>
            <text class="d-texto-2" x="604" y="127" text-anchor="end">baixo nível, texto</text>
            <text class="d-texto d-forte" x="246" y="173">Código de máquina</text>
            <text class="d-texto-2" x="604" y="173" text-anchor="end">baixo nível, binário</text>
            <text class="d-texto d-forte" x="246" y="219">Hardware</text>
            <text class="d-texto-2" x="604" y="219" text-anchor="end">o circuito que executa</text>
          </svg>
          <figcaption>C fica numa posição rara: alta o bastante para ser portável e legível, baixa o bastante para mostrar como a memória funciona.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Achar que "alto nível" quer dizer "mais difícil" ou "mais avançado".</strong> Quer dizer
          mais abstrato, mais distante do hardware.</li>
          <li><strong>Achar que C é uma linguagem de baixo nível.</strong> Ela é de alto nível; só não esconde a
          memória de você.</li>
          <li><strong>Achar que assembly é igual em todo computador.</strong> Cada arquitetura tem o seu.</li>
          <li><strong>Achar que o computador entende C diretamente.</strong> C sempre é traduzido para código de
          máquina antes de rodar.</li>
          <li><strong>Achar que "compilou" significa "está certo".</strong> O compilador verifica a sintaxe, não a
          sua intenção.</li>
        </ul>`,

      exercicios: ['m01-a05-e01', 'm01-a05-e02', 'm01-a05-e03', 'm01-a05-e04'],

      desafio: {
        exercicio: 'm01-a05-d1',
        texto: '<p>Reconheça cada nível olhando para um trecho de código.</p>',
      },

      resumo: `
        <ul>
          <li>O processador só executa código de máquina, específico de cada arquitetura.</li>
          <li>Assembly é a forma textual do código de máquina: baixo nível e preso à arquitetura.</li>
          <li>Linguagens de alto nível são mais legíveis e portáveis, e precisam ser traduzidas.</li>
          <li>Sintaxe é a forma; semântica é o significado. Sintaxe correta não garante resultado correto.</li>
          <li>C é de alto nível com acesso direto à memória, criada por Dennis Ritchie nos anos 1970.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a05-e01',
      tipo: 'multipla',
      conceito: 'Código de máquina',
      dificuldade: 1,
      enunciado: '<p>Qual é a única forma de programa que o processador executa diretamente?</p>',
      opcoes: [
        { texto: 'Código de máquina.', correta: true },
        { texto: 'C.', feedback: 'C precisa ser traduzida antes de executar.' },
        { texto: 'Assembly.', feedback: 'Assembly é texto. Precisa ser traduzido por um montador antes de executar.' },
        { texto: 'Python.', feedback: 'Python também precisa de tradução, feita por um interpretador.' },
      ],
      dicas: [
        'Pense em qual delas já está em binário.',
        'Assembly é parecido com código de máquina, mas ainda é texto.',
        'Todas as outras precisam de algum tradutor.',
      ],
      explicacao: '<p>O processador só entende os padrões de bits do código de máquina. Assembly, C e Python precisam ser traduzidos.</p>',
    },
    {
      id: 'm01-a05-e02',
      tipo: 'vf',
      conceito: 'Níveis de linguagem e história de C',
      dificuldade: 2,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'Assembly é específico de cada arquitetura de processador.', valor: true, explicacao: 'O assembly de x86-64 não serve para ARM.' },
        { texto: 'Uma linguagem de alto nível é mais próxima do raciocínio humano do que do hardware.', valor: true, explicacao: 'É o que "alto nível" significa.' },
        { texto: 'C foi desenvolvida junto com o sistema operacional Unix.', valor: true, explicacao: 'Nos laboratórios Bell, no início dos anos 1970.' },
        { texto: 'Um programa com sintaxe correta sempre faz o que quem programou queria.', valor: false, explicacao: 'Erros de lógica passam pelo compilador.' },
      ],
      dicas: [
        'Releia o exemplo do gato e do peixe.',
        'Releia o último parágrafo de "O conceito".',
        'Só uma afirmação é falsa.',
      ],
      explicacao: '<p>Somente a última é falsa: sintaxe correta não garante que o programa faça o que se queria.</p>',
    },
    {
      id: 'm01-a05-e03',
      tipo: 'multipla',
      conceito: 'Sintaxe e semântica',
      dificuldade: 2,
      enunciado: '<p>O trecho <code>media = (n1 + n2) * 2;</code> deveria calcular a média de duas notas. Que tipo de erro há?</p>',
      opcoes: [
        { texto: 'Erro de lógica: o código é válido, mas multiplica por 2 em vez de dividir.', correta: true },
        { texto: 'Erro de sintaxe: o compilador vai recusar o código.', feedback: 'A escrita está correta; o compilador aceita.' },
        { texto: 'Erro de hardware.', feedback: 'O hardware vai executar fielmente o que foi escrito.' },
        { texto: 'Não há erro.', feedback: 'A média de 7 e 9 é 8, e esse código daria 32.' },
      ],
      dicas: [
        'O compilador reclamaria de algo nessa linha?',
        'Calcule à mão o resultado para as notas 7 e 9.',
        'Quando o código é válido mas o resultado está errado, que nome tem o erro?',
      ],
      explicacao: '<p>A sintaxe está correta, então o programa compila e roda. O problema está no significado: para a média, é preciso dividir por 2. É um erro de lógica, o tipo mais traiçoeiro, porque ninguém avisa.</p>',
    },
    {
      id: 'm01-a05-e04',
      tipo: 'ordenar',
      conceito: 'Níveis de abstração',
      dificuldade: 1,
      enunciado: '<p>Ordene do nível mais alto (mais abstrato) para o mais baixo.</p>',
      itens: ['Python', 'C', 'Assembly', 'Código de máquina'],
      dicas: [
        'O mais baixo é o que o processador executa.',
        'Assembly é a forma textual do código de máquina.',
        'Entre Python e C, qual mostra endereços de memória?',
      ],
      explicacao: '<p>Python, C, assembly e código de máquina. C fica abaixo de Python porque expõe a memória diretamente.</p>',
    },
    {
      id: 'm01-a05-d1',
      tipo: 'lacunas',
      conceito: 'Reconhecer os níveis',
      dificuldade: 3,
      enunciado: '<p>Classifique cada linha como C, assembly ou código de máquina.</p>',
      formato: 'html',
      modelo: `<p><code>printf("Oi\\n");</code> é {{0}}.</p>
        <p><code>mov eax, 1</code> é {{1}}.</p>
        <p><code>10111000 00000001 00000000 00000000 00000000</code> é {{2}}.</p>`,
      lacunas: [
        { aceitas: ['C'], opcoes: ['C', 'assembly', 'código de máquina'] },
        { aceitas: ['assembly'], opcoes: ['C', 'assembly', 'código de máquina'] },
        { aceitas: ['código de máquina'], opcoes: ['C', 'assembly', 'código de máquina'] },
      ],
      dicas: [
        'Uma das linhas é só zeros e uns.',
        'Nomes curtos de instrução seguidos de registradores indicam assembly.',
        'Chamar uma função com texto entre aspas é coisa de linguagem de alto nível.',
      ],
      explicacao: '<p>A primeira é C, a segunda é assembly e a terceira é código de máquina. Curiosidade: esses cinco bytes (B8 01 00 00 00, em hexadecimal) são exatamente a tradução de <code>mov eax, 1</code> em x86-64.</p>',
    },
  ]);
})(globalThis.AC);
