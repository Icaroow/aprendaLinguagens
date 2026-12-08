/* Módulo 1, aula 8 — Seu primeiro programa em C */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, saida } = AC.h;
  const { realcarC } = AC.destaque;

  const linhas = [
    ['#include <stdio.h>', 'Pede ao pré-processador que inclua o cabeçalho da biblioteca de entrada e saída. É ele que declara printf.'],
    ['', 'Linha em branco: só organiza visualmente. O compilador ignora.'],
    ['int main(void) {', 'Começa a função main. int: ela devolve um número inteiro ao sistema. void: ela não recebe nada. A chave abre o corpo.'],
    ['    printf("Olá, mundo!\\n");', 'Chama printf para escrever o texto entre aspas. \\n é a quebra de linha. O ponto e vírgula termina a instrução.'],
    ['    return 0;', 'Encerra main e entrega 0 ao sistema operacional: "terminei com sucesso".'],
    ['}', 'Fecha o corpo de main.'],
  ];
  const anatomia = `
    <div class="tabela-rolavel"><table class="anatomia">
      <caption>O programa linha por linha</caption>
      <thead><tr><th scope="col">Linha</th><th scope="col">Código</th><th scope="col">O que faz</th></tr></thead>
      <tbody>${linhas.map(([cod, txt], i) => `
        <tr><td class="num">${i + 1}</td><td><code>${cod ? realcarC(cod) : ''}</code></td><td>${AC.util.escapar(txt)}</td></tr>`).join('')}
      </tbody>
    </table></div>`;

  AC.util.registrarAula({
    id: 'm01-a08',
    modulo: 'm01',
    numero: 8,
    titulo: 'Seu primeiro programa em C',
    minutos: 30,
    backes: 'Capítulo 1, primeiro programa',
    secoes: {
      objetivo: `
        <p>Você vai ler, linha por linha, o primeiro programa clássico em C, entender o papel de cada parte e
        prever exatamente o que ele mostra na tela. Também vai conhecer um pouco da história e das versões da
        linguagem que vamos usar.</p>`,

      conceito: `
        <p>Este é o programa que, desde 1978, abre quase todo curso de C:</p>
        ${codigo(`
          #include <stdio.h>

          int main(void) {
              printf("Olá, mundo!\\n");
              return 0;
          }`, { titulo: 'ola.c' })}
        <p>Ele tem quatro ingredientes que vão aparecer em todos os seus programas:</p>
        <ul>
          <li><strong>Uma diretiva do pré-processador</strong>, <code>#include &lt;stdio.h&gt;</code>, que traz o
          ${t('cabecalho', 'arquivo de cabeçalho')} com as declarações das funções de entrada e saída.</li>
          <li><strong>A função <code>${t('main', 'main')}</code></strong>, onde a execução começa. Todo programa C
          completo tem exatamente uma.</li>
          <li><strong>Instruções</strong>, cada uma terminada por <code>;</code>.</li>
          <li><strong>Um valor de retorno</strong>, o código de saída que você conheceu na aula anterior.</li>
        </ul>

        <p><strong>Um pouco de história.</strong> C foi criada por Dennis Ritchie no início dos anos 1970. Em 1978,
        Brian Kernighan e Ritchie publicaram o livro <cite>The C Programming Language</cite>, que popularizou o
        "hello, world". Depois a linguagem foi padronizada: ANSI C em 1989 (C89, adotado pela ISO em 1990 como C90),
        e então C99, C11, C17 e C23. Cada ${t('padrao-c', 'padrão')} é um documento que diz exatamente o que um
        programa C significa.</p>

        ${nota('atualizacao', `<p>Esta plataforma segue o C17 e avisa quando o C23 muda algo. Um exemplo já
        aparece aqui: até o C17, escrever <code>int main()</code> com parênteses vazios significava "parâmetros não
        especificados". No C23, passou a significar o mesmo que <code>int main(void)</code>. Escrever
        <code>void</code> funciona igual em todos os padrões, por isso usamos essa forma.</p>`)}`,

      funcionamento: `
        <p><code>${t('printf', 'printf')}</code> escreve na saída padrão, que normalmente é o terminal. O texto entre
        aspas é escrito exatamente como está, com uma exceção: a barra invertida inicia uma
        ${t('sequencia-escape', 'sequência de escape')}, que representa um caractere especial.</p>
        <div class="tabela-rolavel"><table>
          <caption>Sequências de escape mais usadas</caption>
          <thead><tr><th scope="col">Escreva</th><th scope="col">Para obter</th></tr></thead>
          <tbody>
            <tr><td><code>\\n</code></td><td>Quebra de linha</td></tr>
            <tr><td><code>\\t</code></td><td>Tabulação</td></tr>
            <tr><td><code>\\"</code></td><td>Aspas dentro do texto</td></tr>
            <tr><td><code>\\\\</code></td><td>Uma barra invertida</td></tr>
          </tbody>
        </table></div>
        <p>Juntando com a aula anterior: o pré-processador troca o <code>#include</code> pelas declarações de
        <code>stdio.h</code>; o compilador traduz <code>main</code>; o ligador junta o código de
        <code>printf</code>, que está na biblioteca padrão; o sistema operacional carrega o programa; a
        inicialização chama <code>main</code>; <code>printf</code> pede ao sistema para escrever os bytes no
        terminal; <code>return 0</code> encerra tudo com sucesso.</p>

        ${anatomia}`,

      exemplosSimples: `
        <p><strong>Duas linhas de saída.</strong></p>
        ${codigo(`
          #include <stdio.h>

          int main(void) {
              printf("Primeira linha\\n");
              printf("Segunda linha\\n");
              return 0;
          }`)}
        ${saida(`
          Primeira linha
          Segunda linha`)}

        <p><strong>Sem o <code>\\n</code>.</strong> Cada <code>printf</code> continua de onde o anterior parou:</p>
        ${codigo(`
          printf("Olá, ");
          printf("mundo!");
          printf("\\n");`, { titulo: 'Trecho dentro de main' })}
        ${saida(`Olá, mundo!`)}

        <p><strong>Aspas e tabulação.</strong></p>
        ${codigo(`printf("Nome:\\t\\"Ana\\"\\n");`, { titulo: 'Trecho dentro de main' })}
        ${saida(`Nome:   "Ana"`)}
        <p>A largura exata da tabulação depende do terminal; o mais comum é alinhar em múltiplos de 8 colunas.</p>`,

      exemplosPraticos: `
        <p>Um cartão de apresentação no terminal:</p>
        ${codigo(`
          #include <stdio.h>

          int main(void) {
              printf("Nome: Ana Souza\\n");
              printf("Curso: Programação em C\\n");
              printf("Módulo atual: 1\\n");
              return 0;
          }`, { titulo: 'cartao.c' })}
        ${saida(`
          Nome: Ana Souza
          Curso: Programação em C
          Módulo atual: 1`)}
        <p>No seu computador, com o GCC instalado (Módulo 4), você compilaria e executaria assim:</p>
        ${codigo(`
          gcc -std=c17 -Wall -Wextra cartao.c -o cartao
          ./cartao`, { lang: 'texto', titulo: 'No terminal' })}
        <p><code>-std=c17</code> fixa o padrão da linguagem, e <code>-Wall -Wextra</code> ligam os avisos do
        compilador, que apontam trechos suspeitos mesmo quando não são erros. Use sempre.</p>
        ${nota('atencao', `<p>No terminal do Windows, letras acentuadas podem aparecer trocadas (por exemplo,
        "MÃ³dulo"). O programa está certo; o problema é a codificação de caracteres do terminal. Você vai entender
        isso no Módulo 8.</p>`)}`,

      visualizacao: `
        <p>Releia a tabela "O programa linha por linha" em Como funciona, agora com o diagrama da aula 7 em mente:
        cada linha do programa é tratada por uma etapa diferente. A linha 1, pelo pré-processador. As linhas 3 a 6,
        pelo compilador. E <code>printf</code>, que você chamou mas não escreveu, chega na ligação.</p>
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 170" role="img" aria-labelledby="a08d-t a08d-d">
            <title id="a08d-t">Quem cuida de cada parte do programa</title>
            <desc id="a08d-d">A linha #include é tratada pelo pré-processador; a função main é traduzida pelo compilador e pelo montador; o código de printf entra na ligação, vindo da biblioteca padrão.</desc>
            <rect class="d-caixa" x="20" y="16" width="290" height="40" rx="6"/>
            <rect class="d-caixa" x="20" y="66" width="290" height="40" rx="6"/>
            <rect class="d-caixa" x="20" y="116" width="290" height="40" rx="6"/>
            <text class="d-codigo" x="36" y="41">#include &lt;stdio.h&gt;</text>
            <text class="d-codigo" x="36" y="91">int main(void) { ... }</text>
            <text class="d-codigo" x="36" y="141">printf (biblioteca padrão)</text>
            <rect class="d-caixa d-destaque" x="380" y="16" width="240" height="40" rx="6"/>
            <rect class="d-caixa d-destaque" x="380" y="66" width="240" height="40" rx="6"/>
            <rect class="d-caixa d-destaque" x="380" y="116" width="240" height="40" rx="6"/>
            <text class="d-texto" x="500" y="41" text-anchor="middle">pré-processador</text>
            <text class="d-texto" x="500" y="91" text-anchor="middle">compilador e montador</text>
            <text class="d-texto" x="500" y="141" text-anchor="middle">ligador</text>
            <line class="d-seta" x1="310" y1="36" x2="380" y2="36"/>
            <line class="d-seta" x1="310" y1="86" x2="380" y2="86"/>
            <line class="d-seta" x1="310" y1="136" x2="380" y2="136"/>
          </svg>
          <figcaption>Três partes do mesmo programa, três ferramentas diferentes.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Esquecer o <code>;</code>.</strong> O GCC acusa algo como <code>expected ';' before
          'return'</code>, apontando a linha seguinte, porque só percebe a falta ao encontrar o próximo
          comando.</li>
          <li><strong>Escrever <code>Printf</code>.</strong> C diferencia maiúsculas de minúsculas:
          <code>Printf</code> e <code>printf</code> são nomes diferentes.</li>
          <li><strong>Esquecer o <code>#include &lt;stdio.h&gt;</code>.</strong> Sem a declaração, o uso de
          <code>printf</code> é inválido em C moderno; o GCC recente trata isso como erro.</li>
          <li><strong>Copiar código de um editor de textos com aspas curvas (“ ”).</strong> C só aceita aspas retas
          ("). O compilador mostra mensagens como <code>stray '\\342' in program</code>.</li>
          <li><strong>Escrever <code>void main()</code>.</strong> O padrão define <code>main</code> devolvendo
          <code>int</code>. Alguns compiladores aceitam outra forma, mas não conte com isso.</li>
          <li><strong>Esquecer o <code>\\n</code> no final.</strong> A saída fica grudada no próximo texto do
          terminal.</li>
        </ul>`,

      exercicios: ['m01-a08-e01', 'm01-a08-e02', 'm01-a08-e03', 'm01-a08-e04', 'm01-a08-e05'],

      desafio: {
        exercicio: 'm01-a08-d1',
        texto: '<p>Monte um programa completo a partir das peças. É o primeiro passo para escrevê-lo sozinho.</p>',
      },

      resumo: `
        <ul>
          <li><code>#include &lt;stdio.h&gt;</code> traz as declarações de entrada e saída, incluindo printf.</li>
          <li>A execução começa em <code>main</code>; <code>return 0;</code> indica sucesso ao sistema.</li>
          <li>Instruções terminam com <code>;</code>; blocos ficam entre chaves.</li>
          <li><code>printf</code> escreve o texto entre aspas; <code>\\n</code> quebra a linha.</li>
          <li>C diferencia maiúsculas de minúsculas e só aceita aspas retas.</li>
          <li>Usamos C17, com notas sobre o C23; compile com <code>-std=c17 -Wall -Wextra</code>.</li>
        </ul>
        <p>No Módulo 2, você vai aprender a pensar a solução de um problema antes de escrever código, e a testar
        algoritmos no papel.</p>`,
    },
  }, [
    {
      id: 'm01-a08-e01',
      tipo: 'multipla',
      conceito: '#include',
      dificuldade: 1,
      enunciado: '<p>O que <code>#include &lt;stdio.h&gt;</code> faz?</p>',
      opcoes: [
        { texto: 'Pede ao pré-processador que inclua as declarações da biblioteca de entrada e saída, como a de printf.', correta: true },
        { texto: 'Executa o programa.', feedback: 'É resolvido antes mesmo da compilação; não executa nada.' },
        { texto: 'Cria a função main.', feedback: 'main é escrita por você, mais abaixo.' },
        { texto: 'Mostra texto na tela.', feedback: 'Quem mostra texto é printf, que é declarado em stdio.h.' },
      ],
      dicas: [
        'Linhas que começam com # são tratadas por quem?',
        'stdio quer dizer standard input/output: entrada e saída padrão.',
        'O que o compilador precisa saber antes de aceitar uma chamada a printf?',
      ],
      explicacao: '<p>O pré-processador substitui a linha pelo conteúdo de stdio.h, que declara printf e outras funções de entrada e saída.</p>',
    },
    {
      id: 'm01-a08-e02',
      tipo: 'multipla',
      conceito: 'Saída de printf',
      dificuldade: 2,
      enunciado: `<p>Qual é a saída exata deste trecho?</p>
        ${codigo(`
          printf("A");
          printf("B\\n");
          printf("C\\n");`)}`,
      opcoes: [
        { texto: '<pre class="saida-opcao">AB\nC</pre>', correta: true },
        { texto: '<pre class="saida-opcao">A\nB\nC</pre>', feedback: 'O primeiro printf não tem \\n, então B continua na mesma linha de A.' },
        { texto: '<pre class="saida-opcao">ABC</pre>', feedback: 'Há um \\n depois de B, então C vai para a linha de baixo.' },
        { texto: '<pre class="saida-opcao">A B C</pre>', feedback: 'printf não acrescenta espaços por conta própria.' },
      ],
      dicas: [
        'printf não pula linha sozinho.',
        'Procure onde estão os \\n.',
        'Escreva a saída caractere por caractere, como o terminal faria.',
      ],
      explicacao: '<p>"A" é escrito; "B" vem logo depois, seguido de quebra de linha; "C" aparece na linha de baixo, seguido de outra quebra.</p>',
    },
    {
      id: 'm01-a08-e03',
      tipo: 'lacunas',
      conceito: 'Estrutura do programa',
      dificuldade: 2,
      enunciado: '<p>Complete o programa para que ele compile e mostre <code>Oi</code> seguido de quebra de linha.</p>',
      formato: 'codigo',
      modelo: '#include <{{0}}>\n\nint {{1}}(void) {\n    printf("Oi{{2}}");\n    return 0;\n}',
      lacunas: [
        { aceitas: ['stdio.h'], exato: true },
        { aceitas: ['main'], exato: true },
        { aceitas: ['\\n'], exato: true },
      ],
      dicas: [
        'O cabeçalho que declara printf tem um nome que lembra "entrada e saída padrão".',
        'Toda execução de um programa C começa pela mesma função.',
        'A quebra de linha é uma sequência de escape de dois caracteres: barra invertida e uma letra.',
      ],
      explicacao: '<p>stdio.h, main e \\n. Repare que as respostas diferenciam maiúsculas de minúsculas, como o próprio C.</p>',
    },
    {
      id: 'm01-a08-e04',
      tipo: 'vf',
      conceito: 'Regras básicas de C',
      dificuldade: 1,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: 'C diferencia maiúsculas de minúsculas: Printf e printf são nomes diferentes.', valor: true, explicacao: 'Por isso Printf daria erro.' },
        { texto: 'return 0; mostra o número 0 na tela.', valor: false, explicacao: 'Entrega o 0 ao sistema operacional, sem mostrar nada.' },
        { texto: 'Dentro das aspas, \\n representa uma quebra de linha.', valor: true, explicacao: 'É uma sequência de escape.' },
        { texto: 'A execução de um programa C começa pela função main.', valor: true, explicacao: 'Depois do código de inicialização, que a chama.' },
      ],
      dicas: [
        'Releia a tabela linha por linha.',
        'O código de saída é visto pelo sistema, não por quem olha a tela.',
        'Só uma afirmação é falsa.',
      ],
      explicacao: '<p>Somente a segunda é falsa.</p>',
    },
    {
      id: 'm01-a08-e05',
      tipo: 'multipla',
      conceito: 'Identificação de erros',
      dificuldade: 2,
      enunciado: `<p>Ao compilar o programa abaixo, o GCC mostrou <code>error: expected ';' before 'return'</code>. Onde está o erro?</p>
        ${codigo(`
          #include <stdio.h>

          int main(void) {
              printf("Oi\\n")
              return 0;
          }`)}`,
      opcoes: [
        { texto: 'Falta ponto e vírgula no fim da linha do printf, logo antes do return.', correta: true },
        { texto: 'Na linha do return, que está escrita errado.', feedback: 'A linha do return está correta. O compilador a cita porque foi ali que percebeu a falta.' },
        { texto: 'No #include.', feedback: 'O #include está correto.' },
        { texto: 'Nas chaves de main.', feedback: 'As chaves abrem e fecham corretamente.' },
      ],
      dicas: [
        'A mensagem diz que esperava um ; antes de return.',
        'O que vem imediatamente antes de return?',
        'Compare cada instrução: todas terminam do mesmo jeito?',
      ],
      explicacao: '<p>Falta o <code>;</code> depois de <code>printf("Oi\\n")</code>. O compilador só percebe ao chegar em <code>return</code>, por isso cita essa palavra. Quando a mensagem apontar uma linha que parece certa, olhe a linha anterior.</p>',
    },
    {
      id: 'm01-a08-d1',
      tipo: 'ordenar',
      conceito: 'Estrutura do programa',
      dificuldade: 3,
      enunciado: '<p>Coloque as linhas na ordem certa para formar um programa que mostra <code>Olá, C!</code>.</p>',
      codigo: true,
      itens: [
        '#include <stdio.h>',
        'int main(void) {',
        '    printf("Olá, C!\\n");',
        '    return 0;',
        '}',
      ],
      dicas: [
        'As diretivas do pré-processador vêm antes de tudo.',
        'As instruções precisam estar dentro do corpo de main.',
        'O return é a última instrução antes de fechar a chave.',
      ],
      explicacao: '<p>Primeiro o #include, depois a abertura de main, o printf, o return e o fechamento da chave. Essa estrutura vai aparecer em todos os seus programas.</p>',
    },
  ]);
})(globalThis.AC);
