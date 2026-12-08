/*
 * en.js — interface em inglês. Chave: o texto em português usado no código.
 * Os testes recusam qualquer texto da interface sem tradução aqui.
 *
 * Glossário de termos usado em toda a tradução (interface e conteúdo):
 * aula = lesson; módulo = module; exercício de fixação = practice exercise;
 * desafio prático = challenge; desafio do módulo = module challenge;
 * avaliação = assessment; dica = hint; solução comentada = worked solution;
 * caderno = notebook; painel = dashboard; conquista = achievement;
 * teste de mesa = desk check; entrada/processamento/saída = input/processing/output.
 */
(function (AC) {
  'use strict';

  AC.i18n.registrar('en', {
    /* Estrutura e navegação */
    'Aprenda C': 'Learn C',
    'Aprenda C, ir para o painel': 'Learn C, go to the dashboard',
    'Pular para o conteúdo': 'Skip to content',
    'Menu': 'Menu',
    'Principal': 'Main',
    'Painel': 'Dashboard',
    'Glossário': 'Glossary',
    'Buscar': 'Search',
    'Histórico': 'History',
    'Idiomas': 'Languages',
    'Preferências': 'Settings',
    'Usar tema claro': 'Use light theme',
    'Usar tema escuro': 'Use dark theme',
    'Idioma: {nome}.': 'Language: {nome}.',
    'Você está em': 'You are here',
    'Algo deu errado nesta tela': 'Something went wrong on this screen',
    'Seu progresso continua salvo. Volte ao painel e tente de novo; se o problema se repetir, anote o que você fez antes do erro.':
      'Your progress is still saved. Go back to the dashboard and try again; if it happens again, write down what you did right before the error.',
    'Voltar ao painel': 'Back to the dashboard',
    'Erro': 'Error',

    /* Salvamento */
    'Armazenamento bloqueado: faça uma cópia em Preferências antes de fechar.': 'Storage is blocked: make a backup in Settings before closing.',
    'Progresso salvo na sua conta Claude.': 'Progress saved to your Claude account.',
    'Conectando à sua conta Claude...': 'Connecting to your Claude account...',
    'Progresso salvo neste navegador. A conta Claude não respondeu.': 'Progress saved in this browser. Your Claude account did not respond.',
    'Progresso salvo neste navegador.': 'Progress saved in this browser.',
    'Progresso carregado da sua conta Claude.': 'Progress loaded from your Claude account.',
    'O arquivo não é um JSON válido. Use um arquivo gerado em "Fazer uma cópia".': 'This file is not valid JSON. Use a file created with "Make a backup".',
    'Este arquivo não é uma cópia do Aprenda C.': 'This file is not a Learn C backup.',
    'Sua conta não respondeu agora. O progresso continua salvo neste navegador.': 'Your account did not respond just now. Your progress is still saved in this browser.',
    'O espaço da conta para este site acabou. Faça uma cópia em arquivo.': 'This site has run out of space in your account. Make a backup file.',
    'Esta visualização não permite salvar na conta. O progresso fica neste navegador.': 'This view cannot save to your account. Progress stays in this browser.',
    'Não foi possível salvar na conta. O progresso continua salvo neste navegador.': 'Could not save to your account. Your progress is still saved in this browser.',

    /* Correção */
    'Escolha uma alternativa antes de verificar.': 'Choose an option before checking.',
    'Marque verdadeiro ou falso em todas as afirmações.': 'Mark true or false for every statement.',
    '{n} de {total} afirmações estão corretas.': '{n} of {total} statements are correct.',
    'Preencha todas as lacunas antes de verificar.': 'Fill in every blank before checking.',
    '{n} de {total} lacunas estão corretas.': '{n} of {total} blanks are correct.',
    'A ordem enviada está incompleta.': 'The order you sent is incomplete.',
    '{n} de {total} itens estão na posição certa.': '{n} of {total} items are in the right position.',
    'Múltipla escolha': 'Multiple choice',
    'Verdadeiro ou falso': 'True or false',
    'Preencher lacunas': 'Fill in the blanks',
    'Ordenar': 'Put in order',

    /* Simulador de CPU */
    'copiar para o registrador {reg} o valor guardado no endereço {end}': 'copy into register {reg} the value stored at address {end}',
    'copiar o valor do registrador {reg} para o endereço {end} da memória': 'copy the value of register {reg} to memory address {end}',
    'somar A e B e guardar o resultado em A': 'add A and B and store the result in A',
    'calcular A menos B e guardar o resultado em A': 'compute A minus B and store the result in A',
    'mostrar na saída o valor do registrador {reg}': 'send the value of register {reg} to the output',
    'mudar o PC para {end}, para que a próxima instrução venha de lá': 'set the PC to {end}, so the next instruction comes from there',
    'se A valer 0, mudar o PC para {end}; senão, seguir em frente': 'if A is 0, set the PC to {end}; otherwise, move on',
    'encerrar o programa': 'end the program',
    'instrução desconhecida': 'unknown instruction',
    'Pronto para começar. A primeira fase é buscar a instrução no endereço indicado pelo PC (0).':
      'Ready to start. The first phase is to fetch the instruction at the address held in the PC (0).',
    'O simulador parou depois de {n} instruções para evitar um laço sem fim.': 'The simulator stopped after {n} instructions to avoid an endless loop.',
    'Erro: no endereço {end} não há uma instrução, só o número {valor}. A CPU não sabe distinguir dado de instrução; quem garante isso é o programa.':
      'Error: address {end} holds no instruction, just the number {valor}. The CPU cannot tell data from instructions; making sure of that is the program\'s job.',
    'Busca: a CPU lê o endereço {end} (indicado pelo PC) e copia "{ins}" para o IR. O PC avança para {pc}.':
      'Fetch: the CPU reads address {end} (held in the PC) and copies "{ins}" into the IR. The PC moves on to {pc}.',
    'Decodificação: "{ins}" significa {sig}.': 'Decode: "{ins}" means {sig}.',
    'Execução: {reg} recebe {valor}, o valor do endereço {end}.': 'Execute: {reg} gets {valor}, the value at address {end}.',
    'Execução: o endereço {end} recebe {valor}, o valor de {reg}.': 'Execute: address {end} gets {valor}, the value of {reg}.',
    'Execução: A recebe {a} + {b} = {r}.': 'Execute: A gets {a} + {b} = {r}.',
    'Execução: A recebe {a} − {b} = {r}.': 'Execute: A gets {a} − {b} = {r}.',
    'Execução: o valor {valor} aparece na saída.': 'Execute: the value {valor} appears in the output.',
    'Execução: o PC passa a valer {end}. A próxima busca será nesse endereço.': 'Execute: the PC becomes {end}. The next fetch will happen at that address.',
    'Execução: A vale 0, então o PC passa a valer {end}.': 'Execute: A is 0, so the PC becomes {end}.',
    'Execução: A vale {a}, não 0. O PC continua em {pc}.': 'Execute: A is {a}, not 0. The PC stays at {pc}.',
    'Fim: o programa terminou depois de {n} instruções.': 'Done: the program finished after {n} instructions.',
    'Erro: instrução desconhecida.': 'Error: unknown instruction.',
    'Busca': 'Fetch',
    'Decodificação': 'Decode',
    'Execução': 'Execute',
    'Somar dois números': 'Add two numbers',
    'Contagem regressiva': 'Countdown',
    'Programa do desafio': 'Challenge program',
    'Lê dois números da memória, soma, guarda o resultado e o mostra.': 'Reads two numbers from memory, adds them, stores the result and outputs it.',
    'Mostra 3, 2 e 1, repetindo instruções com um salto.': 'Outputs 3, 2 and 1 by repeating instructions with a jump.',
    'O programa do desafio do Módulo 1.': 'The program from the Module 1 challenge.',
    'fora de 0 a 255': 'outside 0 to 255',
    '{valor} em binário: {bits}': '{valor} in binary: {bits}',
    'Fase executada por último': 'Last phase performed',
    'Memória': 'Memory',
    'Saída do programa': 'Program output',
    'Próxima fase': 'Next phase',
    'Próxima instrução': 'Next instruction',
    'Executar até o fim': 'Run to the end',
    'Reiniciar': 'Reset',
    'Simulador de CPU': 'CPU simulator',
    'Programa': 'Program',
    'Memória RAM (16 endereços)': 'RAM (16 addresses)',
    'Saída': 'Output',
    'A célula com a barra colorida é a que o PC aponta. Contornos coloridos marcam o que acabou de mudar. As lâmpadas mostram A e B em binário, assunto do Módulo 8.':
      'The cell with the colored bar is the one the PC points to. Colored outlines mark what just changed. The lamps show A and B in binary, the topic of Module 8.',
    'vazio': 'empty',

    /* Progresso e conquistas */
    'Concluir as {n} aulas (resolvendo os exercícios de fixação)': 'Complete all {n} lessons (by solving the practice exercises)',
    'Resolver o desafio do módulo': 'Solve the module challenge',
    'Tirar {nota}% ou mais na avaliação': 'Score {nota}% or more on the assessment',
    'Primeira aula': 'First lesson',
    'Concluir uma aula resolvendo todos os exercícios de fixação.': 'Complete a lesson by solving all of its practice exercises.',
    'De primeira': 'First try',
    'Resolver 5 exercícios na primeira tentativa, sem dicas.': 'Solve 5 exercises on the first attempt, without hints.',
    'Persistência': 'Persistence',
    'Acertar um exercício depois de errar pelo menos duas vezes.': 'Get an exercise right after missing it at least twice.',
    'Desafiante': 'Challenger',
    'Resolver 3 desafios práticos de aula.': 'Solve 3 lesson challenges.',
    'CPU humana': 'Human CPU',
    'Domínio': 'Mastery',
    'Tirar 90% ou mais em uma avaliação de módulo.': 'Score 90% or more on a module assessment.',
    'Constância': 'Consistency',
    'Estudar pelo menos 1 minuto em 3 dias diferentes.': 'Study for at least 1 minute on 3 different days.',
    'menos de 1 min': 'less than 1 min',
    '{data} às {hora}': '{data} at {hora}',
    'Concluído': 'Completed',
    'Concluída': 'Completed',
    'Em andamento': 'In progress',
    'Disponível': 'Available',
    'Em produção': 'Coming soon',
    'Não iniciada': 'Not started',

    /* Componentes */
    'Dificuldade {n} de 5': 'Difficulty {n} of 5',
    'Cancelar': 'Cancel',
    'Confirmar': 'Confirm',
    'Tabela': 'Table',

    /* Exercícios */
    'Alternativas': 'Options',
    'Verdadeiro': 'True',
    'Falso': 'False',
    'Lacuna {n}': 'Blank {n}',
    'escolha': 'choose',
    'Use os botões Subir e Descer para mudar a ordem.': 'Use the Up and Down buttons to change the order.',
    'Item movido para a posição {pos} de {total}.': 'Item moved to position {pos} of {total}.',
    'Subir': 'Up',
    'Subir: {item}': 'Move up: {item}',
    'Descer': 'Down',
    'Descer: {item}': 'Move down: {item}',
    'Resposta:': 'Answer:',
    'Verdadeira.': 'True.',
    'Falsa.': 'False.',
    'Respostas:': 'Answers:',
    'Ordem correta:': 'Correct order:',
    'Exercício': 'Exercise',
    'Resolvido': 'Solved',
    'Verificar resposta': 'Check answer',
    'Ver solução comentada': 'See worked solution',
    'Dica {n}': 'Hint {n}',
    'Pedir dica {n} de {total}': 'Get hint {n} of {total}',
    'Solução comentada': 'Worked solution',
    'Resposta incompleta': 'Incomplete answer',
    'Correto': 'Correct',
    'Releia o enunciado e tente de novo. Se travar, peça uma dica.': 'Reread the question and try again. If you get stuck, ask for a hint.',
    'Releia as dicas e tente de novo. A solução comentada também está disponível.': 'Reread the hints and try again. The worked solution is also available.',
    'Ainda não': 'Not yet',
    'Conquista: {titulo}. {criterio}': 'Achievement: {titulo}. {criterio}',
    'Ver a solução antes de tentar?': 'See the solution before trying?',
    'Tentar primeiro, mesmo errando, é o que fixa o conteúdo. A solução continua aqui depois.':
      'Trying first, even if you get it wrong, is what makes the material stick. The solution will still be here afterwards.',
    'Tentar primeiro': 'Try first',
    'Ver a solução': 'See the solution',
    'Questão': 'Question',
    'Em branco': 'Blank',
    'Correta': 'Correct',
    'Parcial ou incorreta ({pct}%)': 'Partial or incorrect ({pct}%)',
    'Solução': 'Solution',

    /* Aula */
    'Objetivo': 'Goal',
    'O conceito': 'The concept',
    'Como funciona': 'How it works',
    'Exemplos simples': 'Simple examples',
    'Exemplos práticos': 'Practical examples',
    'Visualização': 'Visualization',
    'Erros comuns': 'Common mistakes',
    'Exercícios de fixação': 'Practice exercises',
    'Desafio prático': 'Challenge',
    'Resumo': 'Summary',
    'Seu caderno': 'Your notebook',
    'Cerca de {min} minutos': 'About {min} minutes',
    'Cerca de {min} minutos.': 'About {min} minutes.',
    '{a} de {b} exercícios de fixação resolvidos': '{a} of {b} practice exercises solved',
    '{a} de {b} exercícios': '{a} of {b} exercises',
    'Seções desta aula': 'Sections in this lesson',
    'Nesta aula': 'In this lesson',
    'Resolva todos para concluir a aula. Errar faz parte: cada tentativa mostra o que revisar, e as dicas vêm aos poucos.':
      'Solve them all to complete the lesson. Mistakes are part of it: every attempt shows what to review, and hints come one at a time.',
    'Exercício {n}': 'Exercise {n}',
    'Aula {n} concluída. Todos os exercícios de fixação foram resolvidos.': 'Lesson {n} completed. All practice exercises solved.',
    'O desafio é opcional para concluir a aula, mas conta para as conquistas e é o melhor treino para a avaliação.':
      'The challenge is optional for completing the lesson, but it counts toward achievements and is the best practice for the assessment.',
    'Salvando...': 'Saving...',
    'Salvo às {hora}.': 'Saved at {hora}.',
    'Anote, com suas palavras, o que você entendeu e o que ficou confuso. Explicar para si mesmo é uma das formas mais eficazes de fixar.':
      'Write down, in your own words, what you understood and what is still confusing. Explaining things to yourself is one of the most effective ways to learn.',
    'Anotações desta aula': 'Notes for this lesson',
    'Navegação entre aulas': 'Lesson navigation',
    'Aula anterior: {titulo}': 'Previous lesson: {titulo}',
    'Voltar ao Módulo {m}': 'Back to Module {m}',
    'Próxima aula: {titulo}': 'Next lesson: {titulo}',
    'Ir para o desafio do módulo': 'Go to the module challenge',
    'Leitura complementar: Backes, {ref}.': 'Further reading (in Portuguese): Backes, {ref}.',
    'Módulo {m}': 'Module {m}',
    'Aula {n}': 'Lesson {n}',
    'Módulo {m}, aula {a} de {total}': 'Module {m}, lesson {a} of {total}',
    'Aula {n}: {titulo}': 'Lesson {n}: {titulo}',

    /* Avaliação */
    'Avaliação do Módulo {m}': 'Module {m} assessment',
    'A avaliação mostra se os conceitos do módulo ficaram firmes. Ela é um dos três requisitos para concluir o módulo.':
      'The assessment shows whether the module\'s concepts have sunk in. It is one of the three requirements for completing the module.',
    '{n} questões sorteadas de um banco de {total}, com pelo menos uma de cada aula.': '{n} questions drawn from a bank of {total}, with at least one from each lesson.',
    'Nota mínima: {nota}%. Questões de várias partes valem nota parcial.': 'Passing score: {nota}%. Questions with several parts earn partial credit.',
    'Sem dicas e sem limite de tempo. Você pode voltar e mudar respostas antes de entregar.': 'No hints and no time limit. You can go back and change answers before submitting.',
    'Se a página fechar, a prova continua de onde parou.': 'If the page closes, the assessment picks up where you left off.',
    'Se não atingir a nota, uma nova tentativa é liberada depois que você revisar as aulas dos conceitos que errou.':
      'If you do not reach the passing score, a new attempt unlocks after you review the lessons behind the concepts you missed.',
    'Você concluiu {a} de {b} aulas. A avaliação está liberada, mas o recomendado é terminar as aulas antes.':
      'You have completed {a} of {b} lessons. The assessment is open, but finishing the lessons first is recommended.',
    'Revise antes da nova tentativa': 'Review before your next attempt',
    'Na última tentativa você errou questões destas aulas. Abra cada uma e revise os pontos que falharam; a nova tentativa é liberada em seguida.':
      'In your last attempt you missed questions from these lessons. Open each one and review the points that tripped you up; the new attempt unlocks right after.',
    ' (ainda não revisada)': ' (not reviewed yet)',
    ' (revisada)': ' (reviewed)',
    'Começar nova tentativa': 'Start a new attempt',
    'Começar a avaliação': 'Start the assessment',
    'Voltar ao módulo': 'Back to the module',
    'Tentativas anteriores': 'Previous attempts',
    'Data': 'Date',
    'Nota': 'Score',
    'Resultado': 'Result',
    'Aprovado': 'Passed',
    'Abaixo da nota mínima': 'Below the passing score',
    'Rever a correção da última tentativa': 'Review the grading of the last attempt',
    'Ir para a questão': 'Go to question',
    'Anterior': 'Previous',
    'Próxima': 'Next',
    'Entregar avaliação': 'Submit assessment',
    'Questão {n} de {total}. {feitas} respondidas.': 'Question {n} of {total}. {feitas} answered.',
    '{a} de {b} questões respondidas': '{a} of {b} questions answered',
    'Questão {n}, respondida': 'Question {n}, answered',
    'Questão {n}': 'Question {n}',
    'Entregar com questões em branco?': 'Submit with blank questions?',
    'Há 1 questão sem resposta completa.': '1 question does not have a complete answer.',
    'Há {n} questões sem resposta completa.': '{n} questions do not have a complete answer.',
    'Questões em branco valem zero.': 'Blank questions score zero.',
    'Voltar à prova': 'Back to the assessment',
    'Entregar mesmo assim': 'Submit anyway',
    'Módulo {m} concluído.': 'Module {m} completed.',
    'Resultado da avaliação': 'Assessment result',
    'Avaliação do Módulo {m}, {quando}': 'Module {m} assessment, {quando}',
    'Aprovado. A nota mínima é {nota}%.': 'Passed. The passing score is {nota}%.',
    'Abaixo da nota mínima de {nota}%. Revise as aulas indicadas abaixo; a nova tentativa é liberada em seguida.':
      'Below the passing score of {nota}%. Review the lessons listed below; the new attempt unlocks right after.',
    'Requisitos do módulo cumpridos: {a} de {b}.': 'Module requirements met: {a} of {b}.',
    'Desempenho por aula': 'Results by lesson',
    'Aula': 'Lesson',
    'Questões certas': 'Correct questions',
    'Rever': 'Review',
    '{a} de {b}': '{a} of {b}',
    'Revisar esta aula': 'Review this lesson',
    'Tudo certo': 'All correct',
    'Ver as regras e as tentativas': 'See the rules and attempts',
    'Correção, questão por questão': 'Grading, question by question',
    'Avaliação': 'Assessment',

    /* Boas-vindas */
    'Como você quer ser chamado?': 'What should we call you?',
    'O nome aparece só para você, no painel.': 'Your name is shown only to you, on the dashboard.',
    'Começar': 'Get started',
    'Escreva um nome para continuar.': 'Enter a name to continue.',
    'Plataforma pessoal de estudos': 'Personal study platform',
    'Aprenda C, do zero': 'Learn C from scratch',
    'Seu progresso fica guardado neste navegador e, quando a plataforma é aberta pelo claude.ai, também na sua conta. Nada é enviado para outros sites.':
      'Your progress is kept in this browser and, when the platform is opened through claude.ai, in your account as well. Nothing is sent to other sites.',
    'Prefere outro idioma?': 'Prefer another language?',
    'Escolha o idioma': 'Choose the language',
    'Boas-vindas': 'Welcome',

    /* Busca */
    'Digite pelo menos 2 letras.': 'Type at least 2 letters.',
    'Nada encontrado. Tente outra palavra ou consulte o glossário.': 'Nothing found. Try another word or check the glossary.',
    '1 resultado.': '1 result.',
    '{n} resultados.': '{n} results.',
    'Glossário: {termo}': 'Glossary: {termo}',
    'Procure em todas as aulas e no glossário.': 'Search every lesson and the glossary.',
    'O que você procura?': 'What are you looking for?',

    /* Currículo e módulo */
    '{a} de {b} aulas': '{a} of {b} lessons',
    'Previsto para a entrega {n}': 'Planned for release {n}',
    'Módulo {m}: ': 'Module {m}: ',
    'Projetos: {lista}.': 'Projects: {lista}.',
    '{a} de {b} aulas concluídas': '{a} of {b} lessons completed',
    'Quinze módulos em quatro partes. Os projetos aparecem logo depois do módulo que ensina o necessário para fazê-los. Módulos em produção mostram o que vão ensinar e quando chegam.':
      'Fifteen modules in four parts. Projects come right after the module that teaches what you need to build them. Upcoming modules show what they will teach and when they arrive.',
    ' (cumprido)': ' (done)',
    ' (pendente)': ' (to do)',
    '{a} de {b} exercícios resolvidos': '{a} of {b} exercises solved',
    'Desafio prático resolvido.': 'Challenge solved.',
    'Melhor nota na avaliação: {nota}%, em 1 tentativa.': 'Best assessment score: {nota}%, in 1 attempt.',
    'Melhor nota na avaliação: {nota}%, em {n} tentativas.': 'Best assessment score: {nota}%, in {n} attempts.',
    'Módulo concluído': 'Module completed',
    'Para concluir o módulo': 'To complete the module',
    'Rever o desafio do módulo': 'Revisit the module challenge',
    'Fazer o desafio do módulo': 'Take the module challenge',
    'Fazer a avaliação': 'Take the assessment',
    'Ver o que revisar antes da avaliação': 'See what to review before the assessment',
    'Aulas': 'Lessons',
    'Leitura complementar: André Backes, Linguagem C: completa e descomplicada, {capitulo}. O livro é de 2013; onde ele diverge do padrão atual, as aulas avisam.':
      'Further reading (in Portuguese): André Backes, Linguagem C: completa e descomplicada, {capitulo}. The book is from 2013; where it differs from the current standard, the lessons point it out.',
    'O conteúdo deste módulo chega na entrega {n}. Abaixo está o que ele vai ensinar.': 'This module\'s content arrives in release {n}. Below is what it will teach.',
    'Continuar de onde parei': 'Continue where I left off',
    'O que este módulo ensina': 'What this module teaches',
    'Projetos ao final do módulo': 'Projects at the end of the module',
    'Cada projeto terá requisitos, etapas, testes automáticos e uma rubrica de avaliação. Eles chegam junto com o editor de C.':
      'Each project will have requirements, milestones, automated tests and a grading rubric. They arrive together with the C editor.',
    'Módulo {m}: {titulo}': 'Module {m}: {titulo}',

    /* Desafio do módulo */
    'Conferir no simulador': 'Check it in the simulator',
    'O simulador deste programa aparece depois da sua primeira tentativa. Primeiro preveja; depois confira.':
      'The simulator for this program appears after your first attempt. Predict first, then check.',
    'Execute fase por fase e compare com a sua tabela. Onde os valores divergirem, está o ponto a revisar.':
      'Run it phase by phase and compare it with your table. Wherever the values differ is the spot to review.',
    'Desafio do módulo': 'Module challenge',
    'Conteúdo inicial da memória': 'Initial memory contents',
    'Desafio': 'Challenge',
    'Desafio do Módulo {m}': 'Module {m} challenge',
    'Memória no início': 'Memory at the start',
    'Os endereços 9, 14 e 15 guardam 0 e não são usados. A, B e o PC começam em 0.': 'Addresses 9, 14 and 15 hold 0 and are not used. A, B and the PC start at 0.',
    'Ir para a avaliação': 'Go to the assessment',

    /* Glossário */
    '{n} termos.': '{n} terms.',
    '{a} de {b} termos.': '{a} of {b} terms.',
    'Os termos técnicos das aulas. Nas aulas, termos sublinhados com pontos mostram esta definição quando você passa o mouse, toca ou chega neles pelo teclado.':
      'The technical terms from the lessons. In the lessons, terms with a dotted underline show this definition when you hover, tap or reach them with the keyboard.',
    'Filtrar termos': 'Filter terms',

    /* Histórico */
    'Exercício de aula': 'Lesson exercise',
    'Desafio da aula': 'Lesson challenge',
    'Acertou': 'Correct',
    'Errou ({pct}%)': 'Incorrect ({pct}%)',
    'nenhuma': 'none',
    'Mostrar mais {n}': 'Show {n} more',
    'Tudo o que você respondeu, do mais recente ao mais antigo. Errar e acertar depois é o caminho normal do aprendizado; o histórico mostra esse caminho.':
      'Everything you have answered, newest first. Getting it wrong and then right is the normal path of learning; your history shows that path.',
    'Avaliações': 'Assessments',
    'Módulo': 'Module',
    'Nenhuma avaliação feita ainda.': 'No assessments taken yet.',
    'Exercícios': 'Exercises',
    'Tentativas de exercícios': 'Exercise attempts',
    'Conceito': 'Concept',
    'Onde': 'Where',
    'Dicas usadas': 'Hints used',
    'Tempo': 'Time',
    'Nenhum exercício feito ainda.': 'No exercises done yet.',

    /* Idiomas */
    'Idioma original. Interface e todo o conteúdo publicado.': 'Original language. Interface and all published content.',
    'Escolha o idioma da plataforma. O seu progresso é o mesmo em todos os idiomas: exercícios resolvidos, notas e anotações continuam valendo.':
      'Choose the platform language. Your progress is the same in every language: solved exercises, scores and notes all carry over.',
    'Idioma da plataforma': 'Platform language',
    'O que muda e o que não muda': 'What changes and what does not',
    'Mudam os textos das aulas, os exercícios, o glossário, a interface e as mensagens dos programas de exemplo.':
      'The lesson text, exercises, glossary, interface and the messages printed by example programs change.',
    'O código C é o mesmo em todos os idiomas: palavras como int, printf e return fazem parte da linguagem.':
      'C code is the same in every language: words like int, printf and return are part of the language itself.',
    'As anotações do caderno ficam como você escreveu.': 'Your notebook entries stay exactly as you wrote them.',
    'O livro de leitura complementar, de André Backes, existe só em português.': 'The further-reading book by André Backes is available only in Portuguese.',

    /* Painel */
    'Continue de onde parou': 'Pick up where you left off',
    'Próxima aula': 'Next lesson',
    'Módulo {m}, aula {a} de {total}. Cerca de {min} minutos. {r} de {e} exercícios resolvidos.':
      'Module {m}, lesson {a} of {total}. About {min} minutes. {r} of {e} exercises solved.',
    'Continuar a aula': 'Continue the lesson',
    'Começar a aula': 'Start the lesson',
    'Aulas do Módulo {m} concluídas': 'Module {m} lessons completed',
    'Para concluir o módulo, faltam os requisitos abaixo.': 'To complete the module, these requirements remain.',
    'Todo o conteúdo disponível foi concluído': 'All available content completed',
    'Os próximos módulos chegam nas próximas entregas. Enquanto isso, refaça exercícios, revise o glossário ou releia as aulas que mais custaram.':
      'The next modules arrive in upcoming releases. Meanwhile, redo exercises, review the glossary or reread the lessons that were hardest.',
    'Ver o currículo': 'See the curriculum',
    'Nenhuma tentativa ainda.': 'No attempts yet.',
    'Em 1 tentativa.': 'Across 1 attempt.',
    'Em {n} tentativas.': 'Across {n} attempts.',
    'Módulos concluídos: {c} de {d} disponível.': 'Modules completed: {c} of {d} available.',
    'Módulos concluídos: {c} de {d} disponíveis.': 'Modules completed: {c} of {d} available.',
    'Seus números': 'Your numbers',
    'aulas concluídas': 'lessons completed',
    'exercícios resolvidos': 'exercises solved',
    'Inclui os desafios das aulas e do módulo.': 'Includes lesson and module challenges.',
    'de acerto': 'accuracy',
    'de estudo': 'of study',
    'Hoje: {hoje}. Últimos 7 dias: {semana}.': 'Today: {hoje}. Last 7 days: {semana}.',
    'Painel de progresso': 'Progress panel',
    'Acertou: {conceito}': 'Correct: {conceito}',
    'Errou: {conceito}': 'Incorrect: {conceito}',
    'Nenhum exercício feito ainda. Eles ficam no fim de cada aula.': 'No exercises done yet. You will find them at the end of each lesson.',
    'Atividade recente': 'Recent activity',
    'Ver o histórico completo': 'See the full history',
    'Conquistas': 'Achievements',
    'Todas estão ligadas a aprendizado demonstrado, e o critério de cada uma está à vista.': 'Each one is tied to demonstrated learning, and every criterion is shown.',
    ' (obtida)': ' (earned)',
    ' (ainda não obtida)': ' (not earned yet)',
    'Você concluiu 1 aula de {total} disponíveis.': 'You have completed 1 of {total} available lessons.',
    'Você concluiu {n} aulas de {total} disponíveis.': 'You have completed {n} of {total} available lessons.',
    'Olá, {nome}': 'Hi, {nome}',

    /* Preferências */
    'Seu progresso está salvo neste navegador.': 'Your progress is saved in this browser.',
    'Este navegador bloqueou o armazenamento local: o progresso só dura enquanto a página estiver aberta. Faça uma cópia antes de fechar.':
      'This browser has blocked local storage: progress only lasts while the page is open. Make a backup before closing.',
    'Ele também está salvo na sua conta Claude, de forma privada: só você vê, e ele acompanha você em outros aparelhos.':
      'It is also saved privately to your Claude account: only you can see it, and it follows you to other devices.',
    'Abrindo a plataforma direto do arquivo, os dados ficam só neste navegador. Limpar os dados do navegador apaga o progresso, então faça cópias de vez em quando.':
      'When you open the platform straight from the file, data stays only in this browser. Clearing browser data erases your progress, so make backups now and then.',
    'Seu nome': 'Your name',
    'Salvar nome': 'Save name',
    'Escreva um nome antes de salvar.': 'Enter a name before saving.',
    'Nome salvo.': 'Name saved.',
    'Idioma': 'Language',
    'Tema': 'Theme',
    'Igual ao sistema': 'Match the system',
    'Claro': 'Light',
    'Escuro': 'Dark',
    'Tamanho do texto': 'Text size',
    'Normal': 'Normal',
    'Grande': 'Large',
    'Maior': 'Larger',
    'Texto da cópia': 'Backup text',
    'aprenda-c-copia-{dia}.json': 'learn-c-backup-{dia}.json',
    'Baixar arquivo da cópia': 'Download the backup file',
    'Cópia salva como {arquivo}.': 'Backup saved as {arquivo}.',
    'O download foi cancelado.': 'The download was canceled.',
    'Este ambiente não permite baixar arquivos. Use "Copiar o texto da cópia" e cole num arquivo .json.':
      'This environment does not allow downloads. Use "Copy the backup text" and paste it into a .json file.',
    'Copiar o texto da cópia': 'Copy the backup text',
    'Texto copiado. Cole num arquivo de texto e salve com a extensão .json.': 'Text copied. Paste it into a text file and save it with the .json extension.',
    'Não foi possível copiar automaticamente. O texto está selecionado na caixa abaixo: copie-o manualmente.':
      'Could not copy automatically. The text is selected in the box below: copy it by hand.',
    'Ou cole aqui o texto de uma cópia': 'Or paste the text of a backup here',
    'Restaurar esta cópia': 'Restore this backup',
    'Escolha um arquivo ou cole o texto de uma cópia.': 'Choose a file or paste the text of a backup.',
    'Substituir o progresso atual?': 'Replace your current progress?',
    'Todo o progresso atual será trocado pelo da cópia. Se quiser guardar o atual, faça uma cópia dele antes.':
      'All of your current progress will be replaced by the backup. If you want to keep it, back it up first.',
    'Substituir': 'Replace',
    'Cópia restaurada.': 'Backup restored.',
    'Apagar todo o progresso': 'Erase all progress',
    'Apagar todo o progresso?': 'Erase all progress?',
    'Exercícios, avaliações, anotações e conquistas serão apagados deste navegador e da sua conta. Não há como desfazer.':
      'Exercises, assessments, notes and achievements will be erased from this browser and your account. This cannot be undone.',
    'Manter meu progresso': 'Keep my progress',
    'Apagar tudo': 'Erase everything',
    'Perfil': 'Profile',
    'Aparência': 'Appearance',
    'Seus dados': 'Your data',
    'Fazer uma cópia': 'Make a backup',
    'Um arquivo com todo o seu progresso, para guardar ou levar para outro navegador.': 'A file with all of your progress, to keep or take to another browser.',
    'Restaurar uma cópia': 'Restore a backup',
    'Arquivo da cópia': 'Backup file',
    'Começar do zero': 'Start over',

    /* Trilhas: C e Elixir */
    'Linguagem C': 'C language',
    'Elixir': 'Elixir',
    'Módulo {m} de {trilha}': '{trilha} Module {m}',
    'Duas trilhas que começam em "o que é um programa?": a linguagem C, em quinze módulos, e Elixir, em vinte e um. Você avança mostrando que aprendeu: cada aula termina em exercícios, e cada módulo, em um desafio e uma avaliação.':
      'Two tracks that start at "what is a program?": the C language, in fifteen modules, and Elixir, in twenty-one. You move forward by showing what you have learned: every lesson ends with exercises, and every module with a challenge and an assessment.',
    'Vinte e um módulos, do 00 ao 20: dos fundamentos da programação até sistemas concorrentes, distribuídos e tolerantes a falhas na BEAM. O Módulo 00 já está disponível; os outros estão planejados e mostram o que vão ensinar.':
      'Twenty-one modules, from 00 to 20: from programming fundamentals to concurrent, distributed, fault-tolerant systems on the BEAM. Module 00 is available now; the others are planned and show what they will teach.',
    'Como esta trilha funciona': 'How this track works',
    'Cada aula tem 14 seções: dos objetivos e pré-requisitos ao funcionamento interno, erros frequentes, boas práticas e uma revisão final.':
      'Each lesson has 14 sections: from goals and prerequisites to how things work inside, common mistakes, good practices and a final review.',
    'Os exercícios têm cinco níveis: compreensão, aplicação, resolução de problemas, depuração e análise, desafio avançado.':
      'Exercises come in five levels: understanding, application, problem solving, debugging and analysis, advanced challenge.',
    'Todo exemplo de código foi executado no Elixir antes de entrar na aula. Os exercícios ainda não rodam o seu código: isso depende de um laboratório com execução isolada, que está planejado.':
      'Every code example was run in Elixir before going into the lesson. The exercises do not run your code yet: that needs a lab with sandboxed execution, which is planned.',
    'Planejado': 'Planned',
    'Este módulo ainda não tem data de publicação. Abaixo está o que ele vai ensinar e por onde estudar enquanto isso.':
      'This module has no release date yet. Below is what it will teach and where to study in the meantime.',
    'Cada projeto terá contexto, requisitos, arquitetura, etapas, testes e critérios de avaliação. Eles dependem do laboratório de Elixir, com execução isolada do código, que também está planejado.':
      'Each project will have context, requirements, architecture, stages, tests and grading criteria. They depend on the Elixir lab, with sandboxed code execution, which is also planned.',
    'Leituras de referência': 'Reference reading',
    'Os livros foram escritos para versões anteriores do Elixir; as aulas conferem cada exemplo com a documentação atual.':
      'The books were written for earlier versions of Elixir; the lessons check every example against the current documentation.',
    'Escolha por onde começar: o Módulo 1 de C mostra como um computador executa um programa, e o Módulo 00 de Elixir ensina a pensar em algoritmos, dados e funções.':
      'Pick where to start: C Module 1 shows how a computer runs a program, and Elixir Module 00 teaches you to think in algorithms, data and functions.',

    /* Seções das aulas de Elixir */
    'Objetivos de aprendizagem': 'Learning goals',
    'Pré-requisitos': 'Prerequisites',
    'Introdução intuitiva': 'Intuitive introduction',
    'Fundamentação teórica': 'Theoretical foundations',
    'Explicação técnica': 'Technical explanation',
    'Exemplos comentados': 'Worked examples',
    'Funcionamento interno': 'How it works inside',
    'Aplicações reais': 'Real-world uses',
    'Erros frequentes': 'Common mistakes',
    'Boas práticas': 'Good practices',
    'Exercícios guiados': 'Guided exercises',
    'Exercícios com apoio: tente primeiro e, se travar, peça uma dica. Cada dica mostra um pouco mais do caminho, sem entregar a resposta.':
      'Exercises with support: try first and, if you get stuck, ask for a hint. Each hint shows a little more of the way without giving the answer away.',
    'Exercícios independentes': 'Independent exercises',
    'Agora sem roteiro. Para concluir a aula, todos os exercícios guiados e independentes precisam estar resolvidos.':
      'Now without a script. To complete the lesson, every guided and independent exercise must be solved.',
    'Revisão e avaliação de domínio': 'Review and mastery check',
    'Concluir as {n} aulas (resolvendo os exercícios guiados e independentes)': 'Complete the {n} lessons (by solving the guided and independent exercises)',
    'Referências desta aula': 'References for this lesson',
    'Livros e documentação para aprofundar. Os livros foram escritos para versões anteriores do Elixir; quando a forma atual é diferente, a aula usa a atual.':
      'Books and documentation to go deeper. The books were written for earlier versions of Elixir; where the current form differs, the lesson uses the current one.',

    /* Níveis dos exercícios */
    'Compreensão': 'Understanding',
    'Aplicação': 'Application',
    'Resolução de problemas': 'Problem solving',
    'Depuração e análise': 'Debugging and analysis',
    'Desafio avançado': 'Advanced challenge',
    'Nível {n} de 5: {nome}': 'Level {n} of 5: {nome}',

    /* Passo a passo */
    'Passo anterior': 'Previous step',
    'Próximo passo': 'Next step',
    'Do início': 'From the start',
    'Ver todos os passos': 'Show all steps',
    'Ver um passo por vez': 'Show one step at a time',
    'Todos os {n} passos.': 'All {n} steps.',
    'Passo {n} de {total}.': 'Step {n} of {total}.',

    /* Desafio sem simulador */
    'O programa': 'The program',
    'Conferir passo a passo': 'Check step by step',
    'A execução passo a passo aparece depois da sua primeira tentativa. Primeiro preveja; depois confira.':
      'The step-by-step run appears after your first attempt. Predict first; then check.',

    /* Rótulos com a trilha */
    '{trilha}, aula {n}: {titulo}, seção {secao}': '{trilha}, lesson {n}: {titulo}, section {secao}',
    '{trilha}, aula {n}: {titulo}': '{trilha}, lesson {n}: {titulo}',
    '{trilha}, aula {n}': '{trilha}, lesson {n}',
    'Apresentado na aula {n} do {modulo}: {titulo}': 'Introduced in lesson {n} of {modulo}: {titulo}',
    '{modulo}: {a} de {b} exercícios resolvidos': '{modulo}: {a} of {b} exercises solved',
    'Desafio: {modulo}': 'Challenge: {modulo}',
    'Cada lâmpada é um exercício de aula, agrupada por aula. Ela acende quando você o resolve. Os próximos módulos entram aqui quando o conteúdo deles chegar.':
      'Each lamp is a lesson exercise, grouped by lesson. It lights up when you solve it. Upcoming modules join this panel when their content arrives.',

    /* Idiomas */
    'Tradução completa: interface, Módulo 1 de C e Módulo 00 de Elixir, com exercícios, avaliações, desafios e glossário.':
      'Complete translation: interface, C Module 1 and Elixir Module 00, with exercises, assessments, challenges and glossary.',
    'Na trilha Elixir, o código não é traduzido: nomes de funções e variáveis seguem a convenção internacional, em inglês, e são idênticos nos dois idiomas.':
      'In the Elixir track, code is not translated: function and variable names follow the international convention, in English, and are identical in both languages.',

    /* Conquistas */
    'Resolver o desafio do Módulo 1 de C.': 'Solve the C Module 1 challenge.',
    'Módulo 1 de C concluído': 'C Module 1 completed',
    'Cumprir os três requisitos do Módulo 1 de C.': 'Meet all three requirements of C Module 1.',
    'Rastreador de recursão': 'Recursion tracer',
    'Resolver o desafio do Módulo 00 de Elixir.': 'Solve the Elixir Module 00 challenge.',
    'Módulo 00 de Elixir concluído': 'Elixir Module 00 completed',
    'Cumprir os três requisitos do Módulo 00 de Elixir.': 'Meet all three requirements of Elixir Module 00.',
  });
})(globalThis.AC = globalThis.AC || {});
