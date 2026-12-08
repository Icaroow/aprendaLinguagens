/* Elixir, Módulo 00, aula 3 — Lógica de programação e pensamento computacional */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo, passos } = AC.h.para('pt');

  AC.util.registrarAula({
    id: 'ex00-a03',
    modulo: 'ex00',
    numero: 3,
    titulo: 'Lógica de programação e pensamento computacional',
    minutos: 30,
    referencias: [
      'Jeannette M. Wing, <cite>Computational Thinking</cite>, Communications of the ACM, v. 49, n. 3, 2006',
      'Guia oficial do Elixir, <cite>Getting Started</cite>, seção <cite>Basic types</cite> (booleanos e operadores)',
      '<cite>Elixir: do zero à concorrência</cite>, Tiago Davi, cap. 2 (seção 2.1, <cite>Tudo é uma expressão</cite>)',
    ],
    secoes: {
      objetivos: `
        <ul>
          <li>Trabalhar com valores lógicos e com os operadores E, OU e NÃO.</li>
          <li>Montar e ler uma tabela-verdade.</li>
          <li>Escrever condições com comparações e entender a ordem em que são avaliadas, incluindo o curto-circuito.</li>
          <li>Usar os quatro pilares do pensamento computacional para atacar um problema novo.</li>
        </ul>`,

      preRequisitos: `
        <p><a href="#aula-ex00-a02">Aula 2: Algoritmos, pseudocódigo e fluxogramas</a>. As decisões dos fluxogramas
        são exatamente as condições lógicas desta aula.</p>`,

      introducao: `
        <p>"Se estiver chovendo e eu tiver guarda-chuva, vou a pé; senão, pego o ônibus." Você toma decisões assim o
        dia todo, sem pensar. O "e" dessa frase tem um sentido preciso: só vale se as duas coisas forem verdade.
        Chovendo sem guarda-chuva, ônibus.</p>
        <p>Agora: "entrada grátis para crianças ou idosos". Esse "ou" diz que basta uma das condições. E se alguém
        perguntar "e quem não é criança nem idoso?", a resposta depende de entender a negação.</p>
        <p>Programas tomam decisões assim o tempo todo, e não podem tropeçar no sentido de "e", "ou" e "não". A
        lógica dá a esses três um significado exato, e esse é o primeiro assunto desta aula.</p>`,

      teoria: `
        <p>Uma <strong>proposição</strong> é uma afirmação que é verdadeira ou falsa: "7 é maior que 5", "a lista
        está vazia". Esses dois resultados possíveis são os ${t('valor-logico', 'valores lógicos')}, também
        chamados de booleanos, em homenagem ao matemático George Boole.</p>
        <p>Proposições se combinam com três operadores:</p>
        <ul>
          <li><strong>E</strong> (conjunção): verdadeiro só quando as duas partes são verdadeiras.</li>
          <li><strong>OU</strong> (disjunção): verdadeiro quando pelo menos uma parte é verdadeira. É o "ou"
          inclusivo: as duas ao mesmo tempo também valem.</li>
          <li><strong>NÃO</strong> (negação): inverte o valor.</li>
        </ul>
        <p>Uma ${t('tabela-verdade', 'tabela-verdade')} lista todas as combinações possíveis e o resultado de cada
        uma. Com duas proposições, são quatro combinações.</p>
        <div class="tabela-rolavel"><table>
          <caption>Tabela-verdade de E, OU e NÃO</caption>
          <thead><tr><th scope="col">a</th><th scope="col">b</th><th scope="col">a and b</th><th scope="col">a or b</th><th scope="col">not a</th></tr></thead>
          <tbody>
            <tr><td><code>true</code></td><td><code>true</code></td><td><code>true</code></td><td><code>true</code></td><td><code>false</code></td></tr>
            <tr><td><code>true</code></td><td><code>false</code></td><td><code>false</code></td><td><code>true</code></td><td><code>false</code></td></tr>
            <tr><td><code>false</code></td><td><code>true</code></td><td><code>false</code></td><td><code>true</code></td><td><code>true</code></td></tr>
            <tr><td><code>false</code></td><td><code>false</code></td><td><code>false</code></td><td><code>false</code></td><td><code>true</code></td></tr>
          </tbody>
        </table></div>
        <p>Duas leis de De Morgan ajudam a negar condições compostas: "não (a e b)" é o mesmo que "(não a) ou (não
        b)"; e "não (a ou b)" é o mesmo que "(não a) e (não b)". Negar um E vira um OU, e vice-versa.</p>
        <p>O ${t('pensamento-computacional', 'pensamento computacional')}, termo popularizado por Jeannette Wing em
        2006, é o jeito de atacar problemas que a programação treina. Costuma ser descrito em quatro pilares:</p>
        <ul>
          <li><strong>${t('decomposicao', 'Decomposição')}:</strong> quebrar um problema grande em partes menores.</li>
          <li><strong>Reconhecimento de padrões:</strong> notar o que se repete, para resolver uma vez e reaproveitar.</li>
          <li><strong>${t('abstracao', 'Abstração')}:</strong> ignorar os detalhes que não importam para a pergunta
          que se quer responder.</li>
          <li><strong>Algoritmo:</strong> escrever a solução como passos precisos.</li>
        </ul>`,

      tecnica: `
        <p>Em Elixir, os valores lógicos são <code>true</code> e <code>false</code>. As comparações devolvem um
        deles: <code>==</code> (igual), <code>!=</code> (diferente), <code>&gt;</code>, <code>&lt;</code>,
        <code>&gt;=</code> e <code>&lt;=</code>. Os operadores lógicos se escrevem <code>and</code>,
        <code>or</code> e <code>not</code>.</p>
        ${codigo(`
          iex> 7 > 5 and 2 > 3
          false
          iex> 7 > 5 or 2 > 3
          true
          iex> not (1 == 1)
          false
          iex> 10 >= 10
          true`, { lang: 'iex' })}
        <p><strong>Precedência.</strong> Assim como a multiplicação vem antes da soma, <code>not</code> vem antes de
        <code>and</code>, que vem antes de <code>or</code>:</p>
        ${codigo(`
          iex> true or false and false
          true
          iex> (true or false) and false
          false`, { lang: 'iex' })}
        <p>A primeira linha é lida como <code>true or (false and false)</code>. Quando houver dúvida, os parênteses
        deixam a intenção explícita para quem lê.</p>
        <p><strong>${t('curto-circuito', 'Curto-circuito')}.</strong> Se o lado esquerdo de um <code>and</code> é
        falso, o resultado já é falso, e o lado direito nem é avaliado. No <code>or</code>, o mesmo acontece quando
        o lado esquerdo é verdadeiro. Isso não é só economia: permite proteger uma conta que daria erro.</p>
        ${codigo(`
          iex> divisor = 0
          0
          iex> 10 / divisor > 1
          ** (ArithmeticError) bad argument in arithmetic expression
          iex> divisor != 0 and 10 / divisor > 1
          false`, { lang: 'iex' })}
        <p>Na terceira linha, <code>divisor != 0</code> é falso, então a divisão por zero nunca acontece.</p>
        <p><strong>Booleanos estritos.</strong> <code>and</code>, <code>or</code> e <code>not</code> exigem
        <code>true</code> ou <code>false</code> do lado esquerdo. Qualquer outro valor é um erro:</p>
        ${codigo(`
          iex> count = 1
          1
          iex> count and true
          ** (BadBooleanError) expected a boolean on left-side of "and", got: 1`, { lang: 'iex' })}
        <p>O Elixir também tem <code>&amp;&amp;</code>, <code>||</code> e <code>!</code>, que aceitam qualquer valor;
        a diferença entre os dois grupos é assunto do Módulo 02.</p>`,

      exemplos: `
        <p><strong>Acesso a uma área restrita.</strong> Entra quem está logado e tem o papel de administrador.</p>
        ${codigo(`
          iex> logged_in = true
          true
          iex> admin = false
          false
          iex> logged_in and admin
          false`, { lang: 'iex' })}

        <p><strong>Entrada grátis.</strong> Crianças com menos de 12 anos ou pessoas com 65 ou mais.</p>
        ${codigo(`
          iex> age = 70
          70
          iex> age < 12 or age >= 65
          true`, { lang: 'iex' })}
        <p>Para escrever "paga inteira", basta negar a condição. Pela lei de De Morgan,
        <code>not (age &lt; 12 or age &gt;= 65)</code> é o mesmo que <code>age &gt;= 12 and age &lt; 65</code>: nem
        criança, nem idoso.</p>

        <p><strong>Pensamento computacional na prática: organizar um torneio de xadrez da escola.</strong></p>
        <ul>
          <li>Decomposição: inscrições, emparelhamento das rodadas, registro dos resultados, classificação final.</li>
          <li>Padrões: toda rodada repete os mesmos passos (emparelhar, jogar, registrar). Resolva uma rodada e
          repita.</li>
          <li>Abstração: para emparelhar, importam os pontos de cada jogador e quem já jogou contra quem; a cor da
          camiseta não importa.</li>
          <li>Algoritmo: "ordene por pontos; emparelhe o primeiro com o segundo que ainda não enfrentou..."</li>
        </ul>`,

      interno: `
        <p>O computador avalia uma condição como você faria com uma expressão de matemática: troca os nomes pelos
        valores e simplifica, um passo de cada vez, respeitando a precedência e parando cedo quando o curto-circuito
        permite.</p>
        ${passos('Avaliando age >= 18 and (has_ticket or invited)', [
          { codigo: 'age >= 18 and (has_ticket or invited)', html: '<p>A condição de entrada num show: maior de idade e, além disso, com ingresso ou convidado. Primeiro caso: <code>age</code> vale 16, <code>has_ticket</code> vale <code>true</code>, <code>invited</code> vale <code>false</code>.</p>' },
          { codigo: '16 >= 18 and (true or false)', html: '<p>Cada nome é trocado pelo seu valor.</p>' },
          { codigo: 'false and (true or false)', html: '<p>16 &gt;= 18 é falso.</p>' },
          { codigo: 'false', html: '<p>Um <code>and</code> com o lado esquerdo falso já é falso. O lado direito nem é avaliado: curto-circuito.</p>' },
          { codigo: '20 >= 18 and (true or false)', html: '<p>Segundo caso: agora <code>age</code> vale 20, com os mesmos outros valores.</p>' },
          { codigo: 'true and (true or false)', html: '<p>20 &gt;= 18 é verdadeiro, então é preciso avaliar o lado direito.</p>' },
          { codigo: 'true and true', html: '<p>Dentro dos parênteses, <code>true or false</code> é verdadeiro.</p>' },
          { codigo: 'true', html: '<p>As duas partes são verdadeiras: a pessoa entra.</p>' },
        ])}
        <p>Por dentro, a CPU guarda um valor lógico como um número (zero ou não zero) e decide qual instrução
        executar em seguida com um salto condicional, como o <code>JUMPZ</code> do simulador da
        <a href="#aula-m01-a03">aula 3 de C</a>. O curto-circuito é exatamente isso: um salto que pula a avaliação
        do lado direito.</p>`,

      aplicacoes: `
        <ul>
          <li><strong>Filtros de busca.</strong> "Preço até 200 e frete grátis, ou entrega amanhã" é uma expressão
          lógica.</li>
          <li><strong>Controle de acesso.</strong> Quem pode ver, editar ou apagar cada coisa num sistema.</li>
          <li><strong>Validação de formulários.</strong> O e-mail não está vazio e tem um @; a senha tem pelo menos
          12 caracteres.</li>
          <li><strong>Alertas.</strong> "Temperatura acima de 30 e umidade abaixo de 20" dispara um aviso de risco de
          incêndio.</li>
        </ul>`,

      erros: `
        <ul>
          <li><strong>Trocar E por OU.</strong> "Menor de 12 e maior de 65" nunca é verdade: ninguém tem as duas
          idades ao mesmo tempo.</li>
          <li><strong>Negar só um pedaço.</strong> O contrário de "a e b" não é "não a e não b"; é "não a ou não b".</li>
          <li><strong>Usar <code>=</code> para comparar.</strong> Em Elixir, <code>=</code> não compara: é o operador
          de casamento de padrões, assunto do Módulo 02. Para comparar, use <code>==</code>.</li>
          <li><strong>Confiar na precedência sem perceber.</strong> <code>true or false and false</code> é
          <code>true</code>; se você queria o outro sentido, faltam parênteses.</li>
          <li><strong>Comparar inteiro com float esperando diferença.</strong> <code>1 == 1.0</code> é
          <code>true</code>. Para exigir o mesmo tipo, existe <code>===</code>.</li>
        </ul>
        ${codigo(`
          iex> 1 == 1.0
          true
          iex> 1 === 1.0
          false`, { lang: 'iex' })}`,

      boasPraticas: `
        <ul>
          <li>Use parênteses em condições com <code>and</code> e <code>or</code> misturados, mesmo quando a
          precedência já resolveria.</li>
          <li>Dê às condições nomes que soam como perguntas: <code>adult</code>, <code>has_ticket</code>. Em
          Elixir, funções que devolvem um booleano costumam terminar em <code>?</code>, como
          <code>String.contains?</code>.</li>
          <li>Evite dupla negação: <code>not not_allowed</code> confunde; prefira <code>allowed</code>.</li>
          <li>Coloque primeiro, num <code>and</code>, a condição que protege a outra, como o
          <code>divisor != 0</code>.</li>
          <li>Para condições pequenas, monte a tabela-verdade e confira todas as combinações.</li>
        </ul>`,

      guiados: ['ex00-a03-e01', 'ex00-a03-e02', 'ex00-a03-e03'],
      independentes: ['ex00-a03-e04', 'ex00-a03-e05'],

      desafio: {
        exercicio: 'ex00-a03-d1',
        texto: '<p>Negar uma condição composta é onde a lógica mais engana. Use De Morgan.</p>',
      },

      revisao: `
        <ul>
          <li>E só é verdadeiro com as duas partes verdadeiras; OU, com pelo menos uma; NÃO inverte.</li>
          <li>A precedência é NÃO, depois E, depois OU; parênteses deixam a intenção clara.</li>
          <li>Curto-circuito: <code>false and ...</code> e <code>true or ...</code> não avaliam o lado direito.</li>
          <li>De Morgan: negar um E vira um OU das negações, e vice-versa.</li>
          <li>Pensamento computacional: decomposição, padrões, abstração e algoritmo.</li>
        </ul>
        <details class="recordar"><summary>Quanto vale <code>false and X</code>, seja qual for X?</summary>
          <div><p><code>false</code>. E X nem chega a ser avaliado.</p></div></details>
        <details class="recordar"><summary>Qual é a negação de "maior de idade e com ingresso"?</summary>
          <div><p>"Menor de idade ou sem ingresso".</p></div></details>
        <details class="recordar"><summary>Qual pilar do pensamento computacional é "ignorar o que não importa"?</summary>
          <div><p>Abstração.</p></div></details>
        <p>A avaliação do Módulo 00 tem três questões sobre esta aula.</p>`,
    },
  }, [
    {
      id: 'ex00-a03-e01',
      tipo: 'vf',
      conceito: 'Operadores lógicos',
      dificuldade: 1,
      enunciado: '<p>Marque verdadeiro ou falso.</p>',
      afirmacoes: [
        { texto: '<code>a and b</code> é verdadeiro quando pelo menos uma das partes é verdadeira.', valor: false, explicacao: 'Isso descreve o or. O and exige as duas.' },
        { texto: '<code>a or b</code> é verdadeiro quando as duas partes são verdadeiras.', valor: true, explicacao: 'O or é inclusivo: as duas ao mesmo tempo também valem.' },
        { texto: '<code>not true</code> é <code>false</code>.', valor: true, explicacao: 'A negação inverte o valor.' },
        { texto: 'Com duas proposições, a tabela-verdade tem quatro linhas.', valor: true, explicacao: 'Duas possibilidades para cada uma: 2 × 2 = 4.' },
      ],
      dicas: [
        'Consulte a tabela-verdade da Fundamentação teórica.',
        'O "ou" da lógica é inclusivo.',
        'Só uma afirmação é falsa.',
      ],
      explicacao: '<p>Falso, verdadeiro, verdadeiro, verdadeiro.</p>',
    },
    {
      id: 'ex00-a03-e02',
      tipo: 'lacunas',
      conceito: 'Tabela-verdade',
      dificuldade: 1,
      enunciado: '<p>Complete com o resultado de cada expressão.</p>',
      formato: 'html',
      modelo: '<p><code>true and false</code> é {{0}}. <code>false or true</code> é {{1}}. <code>not false</code> é {{2}}.</p>',
      lacunas: [
        { aceitas: ['false'], opcoes: ['true', 'false'] },
        { aceitas: ['true'], opcoes: ['true', 'false'] },
        { aceitas: ['true'], opcoes: ['true', 'false'] },
      ],
      dicas: [
        'and precisa das duas partes verdadeiras.',
        'or precisa de pelo menos uma.',
        'not inverte.',
      ],
      explicacao: '<p><code>false</code>, <code>true</code> e <code>true</code>.</p>',
      verificacao: 'iex> true and false\nfalse\niex> false or true\ntrue\niex> not false\ntrue',
    },
    {
      id: 'ex00-a03-e03',
      tipo: 'multipla',
      conceito: 'Avaliação de condições',
      dificuldade: 2,
      enunciado: `<p>Qual é o resultado?</p>${AC.h.codigo('iex> not (3 > 2) or 5 == 5', { lang: 'iex' })}`,
      opcoes: [
        { texto: '<code>true</code>', correta: true },
        { texto: '<code>false</code>', feedback: 'O lado esquerdo é falso, mas o or ainda olha o lado direito, que é verdadeiro.' },
        { texto: 'Um erro, porque não se pode misturar not e or.', feedback: 'Pode, sim. O not vem primeiro e o or depois.' },
        { texto: '<code>5</code>', feedback: 'Uma comparação devolve true ou false, não um número.' },
      ],
      dicas: [
        'Avalie primeiro o que está nos parênteses.',
        'not (3 > 2) é not true.',
        'false or true é...',
      ],
      explicacao: '<p><code>3 &gt; 2</code> é <code>true</code>; <code>not true</code> é <code>false</code>; <code>5 == 5</code> é <code>true</code>; <code>false or true</code> é <code>true</code>.</p>',
      verificacao: 'iex> not (3 > 2) or 5 == 5\ntrue',
    },
    {
      id: 'ex00-a03-e04',
      tipo: 'lacunas',
      conceito: 'Pensamento computacional',
      dificuldade: 3,
      enunciado: '<p>Você vai criar um sistema de biblioteca. Indique o pilar do pensamento computacional usado em cada atitude.</p>',
      formato: 'html',
      modelo: `<p>Separar o sistema em cadastro de livros, empréstimos e devoluções: {{0}}.</p>
        <p>Perceber que emprestar um livro e emprestar uma revista seguem os mesmos passos: {{1}}.</p>
        <p>Guardar de cada livro só o título, o autor e se está emprestado, sem a cor da capa: {{2}}.</p>
        <p>Escrever "se o livro não está emprestado, registre o empréstimo e a data de devolução": {{3}}.</p>`,
      lacunas: [
        { aceitas: ['decomposição'], opcoes: ['decomposição', 'padrões', 'abstração', 'algoritmo'] },
        { aceitas: ['padrões'], opcoes: ['decomposição', 'padrões', 'abstração', 'algoritmo'] },
        { aceitas: ['abstração'], opcoes: ['decomposição', 'padrões', 'abstração', 'algoritmo'] },
        { aceitas: ['algoritmo'], opcoes: ['decomposição', 'padrões', 'abstração', 'algoritmo'] },
      ],
      dicas: [
        'Quebrar em partes é um pilar; notar o que se repete é outro.',
        'Escolher o que guardar e o que ignorar é abstração.',
        'Cada pilar aparece uma vez.',
      ],
      explicacao: '<p>Decomposição, reconhecimento de padrões, abstração e algoritmo, nessa ordem.</p>',
    },
    {
      id: 'ex00-a03-e05',
      tipo: 'multipla',
      conceito: 'Depuração de condições',
      dificuldade: 4,
      enunciado: `<p>A regra é: entrada grátis para menores de 12 anos ou para quem tem 65 ou mais. Alguém escreveu:</p>
        ${AC.h.codigo('free_entry = age < 12 and age >= 65', { lang: 'elixir' })}
        <p>O que acontece?</p>`,
      opcoes: [
        { texto: '<code>free_entry</code> é sempre <code>false</code>: ninguém tem menos de 12 e 65 ou mais ao mesmo tempo. Falta trocar and por or.', correta: true },
        { texto: 'Funciona para crianças, mas não para idosos.', feedback: 'Teste com age = 8: 8 < 12 é verdadeiro, mas 8 >= 65 é falso, e o and dá falso.' },
        { texto: 'Dá erro, porque não se pode usar and com comparações.', feedback: 'Pode. O problema é de lógica, não de sintaxe.' },
        { texto: 'Está correto.', feedback: 'Monte uma tabela com idades 8, 30 e 70 e confira.' },
      ],
      dicas: [
        'Teste com três idades: 8, 30 e 70.',
        'and exige as duas condições verdadeiras ao mesmo tempo.',
        'A regra diz "ou".',
      ],
      explicacao: '<p>Nenhuma idade satisfaz as duas condições juntas, então o resultado é sempre falso. A versão certa é <code>age &lt; 12 or age &gt;= 65</code>.</p>',
      verificacao: 'iex> Enum.map([8, 30, 70], fn age -> age < 12 and age >= 65 end)\n[false, false, false]\niex> Enum.map([8, 30, 70], fn age -> age < 12 or age >= 65 end)\n[true, false, true]',
    },
    {
      id: 'ex00-a03-d1',
      tipo: 'multipla',
      conceito: 'Leis de De Morgan',
      dificuldade: 5,
      enunciado: `<p>Uma página só pode ser editada por quem está logado e é administrador:</p>
        ${AC.h.codigo('can_edit = logged_in and admin', { lang: 'elixir' })}
        <p>Qual expressão diz exatamente quando a edição deve ser <strong>bloqueada</strong>?</p>`,
      opcoes: [
        { texto: '<code>not logged_in or not admin</code>', correta: true },
        { texto: '<code>not logged_in and not admin</code>', feedback: 'Essa só bloqueia quem não está logado e também não é admin. Um usuário logado que não é admin passaria.' },
        { texto: '<code>not logged_in and admin</code>', feedback: 'Essa bloqueia só um caso muito específico. Faça a tabela-verdade.' },
        { texto: '<code>logged_in or admin</code>', feedback: 'Essa é verdadeira justamente para quem tem algum acesso.' },
      ],
      dicas: [
        'Bloquear é o contrário de poder editar: not (logged_in and admin).',
        'Pela lei de De Morgan, negar um and vira um or.',
        'Confira com a tabela-verdade das quatro combinações.',
      ],
      explicacao: '<p><code>not (logged_in and admin)</code> é equivalente a <code>not logged_in or not admin</code>: basta faltar uma das duas condições para bloquear. A verificação abaixo confere as quatro combinações.</p>',
      verificacao: 'iex> for a <- [true, false], b <- [true, false], do: (not (a and b)) == (not a or not b)\n[true, true, true, true]',
    },
  ], 'pt');
})(globalThis.AC);
