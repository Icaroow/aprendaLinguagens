# Aprenda C

Plataforma pessoal para aprender programação do zero, com duas trilhas: a linguagem C e Elixir. Feita só com HTML,
CSS e JavaScript; não precisa de servidor, instalação nem internet.

## Como usar

- **No navegador, pelo link do claude.ai:** o progresso fica salvo de forma privada na sua conta e acompanha você em outros aparelhos.
- **No seu computador:** abra o arquivo `index.html` com dois cliques. Funciona direto do disco. O progresso fica salvo
  só naquele navegador; use **Preferências → Fazer uma cópia** de vez em quando.
- **Servidor local (opcional):** dentro desta pasta, rode `python3 -m http.server 8000` e abra `http://localhost:8000`.

## O que já funciona

### Trilha Linguagem C (Entrega 1)

- Módulo 1 completo: 8 aulas, cada uma com as 10 seções (objetivo, conceito, funcionamento, exemplos simples e
  práticos, visualização, erros comuns, exercícios, desafio e resumo).
- 33 exercícios de fixação, 8 desafios de aula e 1 desafio de módulo, em quatro formatos: múltipla escolha,
  verdadeiro ou falso, lacunas e ordenação. Cada um tem três dicas progressivas, explicação para respostas erradas e
  solução comentada.
- Avaliação do módulo: 12 questões sorteadas de um banco de 24, com pelo menos uma de cada aula; nota mínima de 70%;
  nova tentativa liberada depois de revisar as aulas dos conceitos errados.
- Conclusão de módulo por domínio demonstrado: todas as aulas, o desafio do módulo e a avaliação.
- Simulador de CPU (busca, decodificação e execução, passo a passo).
- Currículo dos 15 módulos, na aba **Linguagem C**.

### Trilha Elixir (Módulo 00)

- Aba **Elixir** com o currículo dos 21 módulos (00 a 20), em quatro partes: dos fundamentos da programação até
  sistemas concorrentes, distribuídos e tolerantes a falhas. O Módulo 00 está disponível; os outros aparecem como
  planejados, com os tópicos, os projetos previstos e as leituras de referência.
- Módulo 00, Fundamentos da programação: 8 aulas (o que é programar; algoritmos, pseudocódigo e fluxogramas; lógica e
  pensamento computacional; variáveis, valores e tipos; estruturas de controle; paradigmas imperativo e orientado a
  objetos; programação funcional; recursividade). Cada aula tem 14 seções, das metas e pré-requisitos ao
  funcionamento interno, erros frequentes, boas práticas e revisão, além das referências de leitura.
- 50 exercícios: em cada aula, 3 guiados, 2 independentes e um desafio prático, mais 2 no desafio do módulo
  ("Rastreie a recursão"). Os exercícios têm cinco níveis: compreensão, aplicação, resolução de problemas,
  depuração e análise, desafio avançado.
- Avaliação do Módulo 00 nas mesmas regras da trilha de C: 12 questões de um banco de 24, nota mínima de 70%.
- Passo a passo interativo para avaliações por substituição (como `factorial(4)`), com Anterior, Próximo e
  "Ver todos".
- O código Elixir não é traduzido: nomes seguem a convenção internacional, em inglês, e são idênticos nos dois
  idiomas. Todo exemplo de código foi executado no Elixir (veja os testes).

### Em toda a plataforma

- Painel com o próximo passo em cada trilha, progresso, taxa de acerto, tempo de estudo, atividade e conquistas;
  glossário com 96 termos; busca; histórico; caderno de anotações por aula.
- Tema claro e escuro em azul, inspirado nas cores do logotipo da linguagem C; três tamanhos de texto, navegação
  completa por teclado, uso no celular.
- Dois idiomas: português (original) e inglês. A aba **Idiomas** e o seletor no rodapé do menu trocam tudo: interface,
  aulas, exercícios, avaliação, desafio, glossário, diagramas e o simulador (que passa a usar LOAD, STORE, ADD...).
  O progresso é o mesmo nos dois idiomas. Na primeira visita, um navegador em inglês já abre em inglês.

## Estrutura

```text
index.html              página única; carrega os scripts na ordem certa
css/                    base.css (cores, tipografia), layout.css, componentes.css
js/nucleo/              regras sem tela: util, idiomas (i18n), realce de C, correção, armazenamento, progresso, CPU
js/i18n/en.js           a interface em inglês (chave: o texto em português usado no código)
js/ui/                  componentes de interface, exercício, simulador
js/telas/               uma tela por arquivo (painel, currículo, módulo, aula, avaliação...)
js/app.js               rotas, tema, menu, tempo de estudo
conteudo/               trilha de C: currículo, glossário e as aulas de cada módulo (m01/a01.js ... a08.js)
conteudo/elixir/        trilha Elixir: currículo, glossário, aulas (ex00/a01.js ... a08.js), desafio e avaliação
conteudo/en/            a mesma estrutura, em inglês
js/nucleo/trilhas.js    as trilhas: seções das aulas, níveis dos exercícios e requisitos de cada uma
testes/                 testes de unidade, verificação do conteúdo e teste no navegador
```

Os scripts são clássicos (sem `import`) de propósito: assim o site funciona abrindo o `index.html` direto do disco.

## Idiomas

- **Interface:** todo texto da interface passa por `t('texto em português', { parametro })`. A tradução fica em
  `js/i18n/en.js`. Para listar o que falta traduzir: `node testes/chaves.js --listar`.
- **Conteúdo:** cada idioma tem seu próprio arquivo, com os mesmos ids. A versão em inglês registra com
  `AC.util.registrarAula(aula, exercicios, 'en')` e usa `AC.h.para('en')` para os rótulos das notas.
- **Novo idioma:** acrescente-o em `IDIOMAS` (`js/nucleo/i18n.js`), crie `js/i18n/<código>.js` e `conteudo/<código>/`.
- Os testes recusam texto de interface sem tradução, tradução com marcadores diferentes, conteúdo traduzido com
  estrutura ou gabarito diferente do original e sobras de português na versão em inglês.

## Como adicionar conteúdo

1. Crie a aula seguindo o modelo da trilha: `conteudo/m01/a01.js` para C (10 seções) ou
   `conteudo/elixir/ex00/a01.js` para Elixir (14 seções, `referencias`, exercícios `guiados` e `independentes`).
2. Liste o id da aula em `aulas` do módulo, no currículo da trilha, e dê ao módulo uma `entrega`.
3. Crie o desafio e a avaliação do módulo e inclua tudo no `index.html` e em `testes/carregar.js`.
4. Faça a versão em inglês em `conteudo/en/...`, com os mesmos ids. Em Elixir, o código fica idêntico.
5. Rode os testes: a verificação do conteúdo recusa aula sem alguma seção da sua trilha, exercício sem 3 dicas ou
   sem explicação, gabarito que o corretor não aceita, módulo publicado sem desafio ou avaliação, termo sem
   definição no glossário e diagrama sem título acessível. Em Elixir, exercícios de código precisam de
   `verificacao`: uma sessão do IEx escondida que confere o gabarito no Elixir.

## Testes

```bash
node --test testes/*.test.js                 # 63 testes de núcleo, conteúdo e tradução (só precisa do Node 18+)
node testes/elixir.cjs                        # executa no Elixir todo o código da trilha Elixir (requer Elixir 1.14+)
npm install playwright axe-core               # para o teste no navegador
python3 -m http.server 8765 &                 # o axe precisa ler o CSS, o que o navegador bloqueia em file://
node testes/e2e.cjs http://127.0.0.1:8765/    # 31 etapas pela interface, nos dois idiomas, + acessibilidade
```

O verificador do Elixir compila cada `defmodule`, executa cada sessão do IEx linha a linha e compara o que o IEx
mostra com o que está escrito na aula; também confere as respostas escondidas dos exercícios e roda os trechos em
Python usados nas comparações. Hoje: 102 unidades, 200 sessões do IEx, nenhuma falha.

## Limites desta entrega

- Os exercícios de Elixir ainda não executam o código de quem estuda: isso depende de um laboratório com execução
  isolada, que está planejado, assim como os projetos práticos da trilha. Os livros de Elixir foram usados como
  referência; nenhum texto ou exemplo foi copiado, e cada aula indica os capítulos para aprofundar.
- Ainda não há execução de código C. Ela entra na Entrega 3, por meio de um interpretador de C escrito em
  JavaScript, que roda no próprio navegador e mostra a memória passo a passo. Os programas das aulas mostram a saída
  esperada, sem botão de executar.
- O livro do André Backes é usado como leitura complementar e referência de cobertura; nenhum texto, exemplo ou
  figura dele foi copiado. Ele só existe em português, e a versão em inglês avisa isso ao citá-lo.
