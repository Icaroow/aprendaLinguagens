/*
 * Teste ponta a ponta no navegador, com verificação de acessibilidade (axe-core).
 *
 * Requer: npm install playwright axe-core  (e um Chrome/Chromium instalado)
 * Rodar:  node testes/e2e.cjs [endereço]   (padrão: o index.html deste projeto)
 * Opcional: CHROME_PATH=/caminho/do/chrome  CAPTURAS=/pasta/para/imagens
 */
'use strict';
const path = require('path');
const fs = require('fs');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const axeFonte = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const URL_BASE = process.argv[2] || `file://${path.join(__dirname, '..', 'index.html')}`;
const CAPTURAS = process.env.CAPTURAS || null;
const resultados = [];
const errosPagina = [];
const violacoes = [];

function passo(nome) { resultados.push(nome); console.log(`  ok  ${nome}`); }

async function capturar(page, nome, opcoes) {
  if (!CAPTURAS) return;
  fs.mkdirSync(CAPTURAS, { recursive: true });
  await page.screenshot(Object.assign({ path: path.join(CAPTURAS, `${nome}.png`) }, opcoes || {}));
}

async function ir(page, rota) {
  await page.evaluate((r) => { location.hash = r; }, rota);
  await page.waitForTimeout(150);
}

async function verificarAcessibilidade(page, nome) {
  await page.evaluate(axeFonte);
  const r = await page.evaluate(async () => {
    const res = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
    return res.violations.map((v) => ({ id: v.id, impacto: v.impact, ajuda: v.help, alvos: v.nodes.slice(0, 3).map((n) => n.target.join(' ')) }));
  });
  r.forEach((v) => violacoes.push(Object.assign({ tela: nome }, v)));
}

/**
 * Procura, no texto visível e nos rótulos acessíveis, palavras que só existem em
 * português. Ignora o que está marcado com lang="pt..." (os nomes dos idiomas)
 * e o título do livro de André Backes, que só existe em português.
 */
async function semPortugues(page, nome) {
  const achados = await page.evaluate(() => {
    const MARCAS = /\b(não|você|uma|são|está|também|então|para|com|quando|aula|aulas|módulo|exercício|exercícios|memória|programa|saída|entrada|avaliação|painel|currículo|glossário|preferências|histórico|tentativa|questão|resposta|dica)\b/i;
    const LIVRO = 'Linguagem C: completa e descomplicada';
    const escondidos = [...document.body.querySelectorAll('[lang^="pt"]')];
    escondidos.forEach((n) => { n.dataset.displayAntes = n.style.display; n.style.display = 'none'; });
    const texto = document.body.innerText.split(LIVRO).join('');
    escondidos.forEach((n) => { n.style.display = n.dataset.displayAntes; delete n.dataset.displayAntes; });
    const rotulos = [...document.querySelectorAll('[aria-label], [title], [placeholder]')]
      .filter((n) => !n.closest('[lang^="pt"]'))
      .map((n) => [n.getAttribute('aria-label'), n.getAttribute('title'), n.getAttribute('placeholder')].filter(Boolean).join(' '));
    const svgs = [...document.querySelectorAll('svg title, svg desc')].map((n) => n.textContent);
    return [texto, ...rotulos, ...svgs, document.title]
      .map((tx) => { const m = tx.match(MARCAS); return m ? tx.slice(Math.max(0, m.index - 50), m.index + 50).replace(/\s+/g, ' ') : null; })
      .filter(Boolean);
  });
  assert.deepEqual(achados, [], `${nome}: texto em português na versão em inglês`);
}

/** Responde, pela interface, a questão desenhada dentro de "seletor", usando o gabarito do próprio conteúdo. */
async function responderPelaInterface(page, seletor, exId, origem) {
  await page.evaluate(async ({ seletor, exId, origem }) => {
    const ex = origem ? AC.progresso.questao(origem, exId) : AC.conteudo.exercicios[exId];
    const raiz = document.querySelector(seletor);
    const esperar = () => new Promise((r) => setTimeout(r, 10));
    if (ex.tipo === 'multipla') {
      const certa = ex.opcoes.findIndex((o) => o.correta);
      raiz.querySelector(`input[type=radio][value="${certa}"]`).click();
    } else if (ex.tipo === 'vf') {
      const grupos = raiz.querySelectorAll('.vf-item');
      ex.afirmacoes.forEach((a, i) => grupos[i].querySelector(`input[value="${a.valor ? 'v' : 'f'}"]`).click());
    } else if (ex.tipo === 'lacunas') {
      raiz.querySelectorAll('.lacuna').forEach((campo, i) => {
        campo.value = ex.lacunas[i].aceitas[0];
        campo.dispatchEvent(new Event('input', { bubbles: true }));
        campo.dispatchEvent(new Event('change', { bubbles: true }));
      });
    } else if (ex.tipo === 'ordenar') {
      for (let alvo = 0; alvo < ex.itens.length; alvo++) {
        for (;;) {
          const textos = [...raiz.querySelectorAll('.ordenar-item .texto-item')].map((s) => s.textContent);
          const pos = textos.indexOf(ex.itens[alvo]);
          if (pos === alvo) break;
          raiz.querySelectorAll('.ordenar-item')[pos].querySelector('.mover button').click();
          await esperar();
        }
      }
    }
  }, { seletor, exId, origem });
}

let navegador = null;
(async () => {
  navegador = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  const contexto = await navegador.newContext({ viewport: { width: 1360, height: 900 }, locale: 'pt-BR' });
  const page = await contexto.newPage();
  page.setDefaultTimeout(8000);
  page.on('pageerror', (e) => errosPagina.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errosPagina.push(m.text()); });

  /* 1. Boas-vindas */
  await page.goto(URL_BASE);
  await page.waitForSelector('#nome-perfil');
  await verificarAcessibilidade(page, 'boas-vindas');
  await capturar(page, '01-boas-vindas');
  await page.click('button[type=submit]');
  assert.match(await page.textContent('#nome-erro'), /Escreva um nome/);
  await page.fill('#nome-perfil', 'Ana');
  await page.click('button[type=submit]');
  await page.waitForSelector('h1:has-text("Olá, Ana")');
  passo('cria o perfil e mostra o painel');
  await verificarAcessibilidade(page, 'painel');

  /* 2. Aula 1: errar, pedir dica, acertar, concluir */
  await page.click('a:has-text("Começar a aula")');
  await page.waitForSelector('#titulo-aula');
  assert.equal(await page.textContent('#titulo-aula'), 'Computação, programação e programas');
  const e01 = '[data-exercicio-id="m01-a01-e01"]';
  await page.click(`${e01} label:has-text("Qualquer arquivo salvo")`);
  await page.click(`${e01} button:has-text("Verificar resposta")`);
  await page.waitForSelector(`${e01} .retorno.erro`);
  assert.match(await page.textContent(`${e01} .retorno`), /Ainda não[\s\S]*são dados, não instruções/);
  passo('resposta errada mostra o porquê, sem revelar a certa');
  await page.click(`${e01} button:has-text("Pedir dica 1 de 3")`);
  assert.equal(await page.locator(`${e01} .dicas-reveladas li`).count(), 1);
  passo('dicas aparecem uma de cada vez');
  await page.click(`${e01} label:has-text("Um algoritmo escrito")`);
  await page.click(`${e01} button:has-text("Verificar resposta")`);
  await page.waitForSelector(`${e01} .retorno.ok`);
  assert.ok(await page.isVisible(`${e01} .estado-resolvido`));
  passo('resposta certa marca o exercício como resolvido');

  for (const id of ['m01-a01-e02', 'm01-a01-e03', 'm01-a01-e04']) {
    const sel = `[data-exercicio-id="${id}"]`;
    await responderPelaInterface(page, sel, id);
    await page.click(`${sel} button:has-text("Verificar resposta")`);
    await page.waitForSelector(`${sel} .retorno.ok`);
  }
  await page.waitForSelector('.aula-meta .etiqueta:has-text("Concluída")');
  passo('verdadeiro ou falso, ordenação e lacunas corrigidos pela interface; aula concluída');

  const d1 = '[data-exercicio-id="m01-a01-d1"]';
  await page.click(`${d1} button:has-text("Ver solução comentada")`);
  await page.waitForSelector('dialog.dialogo[open]');
  await verificarAcessibilidade(page, 'dialogo');
  await page.click('dialog.dialogo button:has-text("Ver a solução")');
  await page.waitForSelector(`${d1} .solucao h3`);
  assert.ok(!(await page.isVisible(`${d1} button:has-text("Ver solução comentada")`)));
  for (let i = 1; i <= 3; i++) await page.click(`${d1} button:has-text("Pedir dica ${i} de 3")`);
  assert.equal(await page.locator(`${d1} .dicas-reveladas li`).count(), 3);
  assert.ok(!(await page.isVisible(`${d1} button:has-text("Pedir dica")`)));
  passo('ver a solução antes de tentar pede confirmação; botões somem quando não há mais o que mostrar');
  await capturar(page, '02-aula-exercicios', { fullPage: false });

  await page.fill('#caderno-texto', 'CPU executa; RAM guarda.');
  await page.waitForTimeout(900);
  await page.reload();
  await page.waitForSelector('#titulo-aula');
  assert.ok(await page.isVisible(`${e01} .estado-resolvido`));
  assert.equal(await page.inputValue('#caderno-texto'), 'CPU executa; RAM guarda.');
  passo('progresso e caderno sobrevivem a recarregar a página');
  await verificarAcessibilidade(page, 'aula');

  /* 3. Aula 3: termos do glossário e simulador */
  await ir(page, 'aula-m01-a03');
  await page.waitForSelector('#titulo-aula:has-text("CPU")');
  await page.hover('button.termo[data-termo="registrador"]');
  await page.waitForSelector('#dica-termo:not([hidden])');
  assert.match(await page.textContent('#dica-termo'), /Registrador/);
  passo('termo do glossário mostra a definição');
  await page.click('.simulador button:has-text("Próxima fase")');
  assert.match(await page.textContent('.sim-mensagem'), /^Busca/);
  await page.click('.simulador button:has-text("Executar até o fim")');
  assert.equal((await page.textContent('.sim-saida output')).trim(), '12');
  await page.selectOption('.simulador select', 'contagem');
  await page.click('.simulador button:has-text("Executar até o fim")');
  assert.equal((await page.textContent('.sim-saida output')).replace(/\s+/g, ' ').trim(), '3 2 1');
  passo('simulador de CPU executa os programas de exemplo');
  await page.click('.simulador button:has-text("Reiniciar")');
  await page.click('.simulador button:has-text("Próxima instrução")');
  await page.evaluate(() => document.querySelector('.simulador').scrollIntoView());
  await capturar(page, '03-simulador');
  await verificarAcessibilidade(page, 'aula-simulador');

  /* 4. Tema escuro */
  await page.click('#botao-tema');
  assert.equal(await page.getAttribute('html', 'data-tema'), 'escuro');
  await capturar(page, '04-simulador-escuro');
  await verificarAcessibilidade(page, 'aula-escuro');
  await ir(page, 'painel');
  await capturar(page, '05-painel-escuro', { fullPage: true });
  await verificarAcessibilidade(page, 'painel-escuro');
  await page.click('#botao-tema');
  passo('alterna o tema e lembra a escolha');

  /* 5. Desafio do módulo */
  await ir(page, 'desafio-m01');
  await page.waitForSelector('h1:has-text("Seja a CPU")');
  assert.equal(await page.locator('.simulador').count(), 0);
  await responderPelaInterface(page, '[data-exercicio-id="m01-dm-e1"]', 'm01-dm-e1');
  await page.click('[data-exercicio-id="m01-dm-e1"] button:has-text("Verificar resposta")');
  await page.waitForSelector('[data-exercicio-id="m01-dm-e1"] .retorno.ok');
  await page.waitForSelector('.simulador');
  passo('desafio do módulo resolvido; simulador liberado depois da tentativa');
  await verificarAcessibilidade(page, 'desafio');

  /* 6. Avaliação: reprovar, revisar, refazer e passar */
  await ir(page, 'avaliacao-m01');
  await page.waitForSelector('h1:has-text("Avaliação do Módulo 1")');
  await verificarAcessibilidade(page, 'avaliacao-intro');
  await page.click('button:has-text("Começar a avaliação")');
  await page.waitForSelector('.mapa-questoes');
  await verificarAcessibilidade(page, 'avaliacao-prova');
  await capturar(page, '06-prova');
  await page.click('button:has-text("Entregar avaliação")');
  await page.waitForSelector('dialog.dialogo[open]');
  await page.click('dialog.dialogo button:has-text("Entregar mesmo assim")');
  await page.waitForSelector('.nota-final');
  assert.equal(await page.textContent('.nota-final'), '0%');
  passo('prova em branco vale zero e mostra a correção');
  await page.click('button:has-text("Ver as regras e as tentativas")');
  assert.ok(await page.isDisabled('button:has-text("Começar nova tentativa")'));
  const paraRevisar = await page.$$eval('#revisar-titulo + p + ul a', (as) => as.map((a) => a.getAttribute('href').slice(1)));
  assert.equal(paraRevisar.length, 8);
  for (const rota of paraRevisar) await ir(page, rota);
  await ir(page, 'avaliacao-m01');
  assert.ok(await page.isEnabled('button:has-text("Começar nova tentativa")'));
  passo('nova tentativa só é liberada depois de revisar as aulas indicadas');

  await page.click('button:has-text("Começar nova tentativa")');
  await page.waitForSelector('.mapa-questoes');
  const questoes = await page.evaluate(() => AC.armazenamento.estado.avaliacaoEmAndamento.m01.questoes);
  for (let i = 0; i < questoes.length; i++) {
    await responderPelaInterface(page, '#conteudo .exercicio', questoes[i], 'm01');
    if (i < questoes.length - 1) await page.click('button:has-text("Próxima")');
  }
  await page.reload();
  await page.waitForSelector('.mapa-questoes');
  assert.match(await page.textContent('.progresso-prova'), /12 respondidas/);
  passo('a prova em andamento sobrevive a recarregar a página');
  await page.click('button:has-text("Entregar avaliação")');
  await page.waitForSelector('.nota-final');
  assert.equal(await page.textContent('.nota-final'), '100%');
  await capturar(page, '07-resultado');
  await verificarAcessibilidade(page, 'avaliacao-resultado');
  passo('prova respondida corretamente pela interface dá 100%');

  /* 7. Módulo, currículo, histórico, glossário, busca */
  await ir(page, 'modulo-m01');
  const requisitos = await page.$$eval('.requisitos li', (lis) => lis.map((l) => l.classList.contains('ok')));
  assert.deepEqual(requisitos, [false, true, true]);
  passo('o módulo só conclui com todas as aulas, mesmo com desafio e prova feitos');
  await verificarAcessibilidade(page, 'modulo');
  await capturar(page, '08-modulo', { fullPage: true });
  await ir(page, 'modulo-m09');
  await page.waitForSelector('h2:has-text("Em produção")');
  await ir(page, 'curriculo');
  assert.equal(await page.locator('.item-modulo').count(), 15);
  await verificarAcessibilidade(page, 'curriculo');
  await ir(page, 'historico');
  assert.ok(await page.locator('table.historico tbody tr').count() >= 6);
  await verificarAcessibilidade(page, 'historico');
  await ir(page, 'glossario');
  await page.fill('#filtro-glossario', 'ligador');
  assert.match(await page.textContent('#contagem-glossario'), /1 de \d+ termos/);
  await verificarAcessibilidade(page, 'glossario');
  await ir(page, 'busca');
  await page.fill('#campo-busca', 'registrador');
  await page.waitForSelector('.resultados-busca li');
  await verificarAcessibilidade(page, 'busca');
  passo('currículo, módulo em produção, histórico, glossário e busca funcionam');

  /* 8. Preferências */
  await ir(page, 'preferencias');
  await page.check('input[name="pref-escala"][value="1.25"]');
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--escala').trim()), '1.25');
  await page.check('input[name="pref-escala"][value="1"]');
  await page.fill('#texto-restaurar', '{"formato":"outro"}');
  await page.click('button:has-text("Restaurar esta cópia")');
  await page.click('dialog.dialogo button:has-text("Substituir")');
  await page.waitForSelector('.erro-campo:has-text("não é uma cópia")');
  const copia = await page.evaluate(() => AC.armazenamento.exportar());
  await page.fill('#texto-restaurar', copia);
  await page.click('button:has-text("Restaurar esta cópia")');
  await page.click('dialog.dialogo button:has-text("Substituir")');
  await page.waitForSelector('h1:has-text("Olá, Ana")');
  passo('preferências: tamanho do texto, restauração recusa arquivo inválido e aceita cópia válida');
  await ir(page, 'preferencias');
  await verificarAcessibilidade(page, 'preferencias');

  /* 8b. Trilha Elixir */
  await ir(page, 'painel');
  await page.waitForSelector('.cartao-elixir');
  assert.match(await page.textContent('.cartao-elixir'), /O que é programar/);
  await page.click('#navegacao a[data-rota="elixir"]');
  await page.waitForSelector('h1:has-text("Elixir")');
  assert.equal(await page.getAttribute('#navegacao a[data-rota="elixir"]', 'aria-current'), 'page');
  assert.equal(await page.locator('.item-modulo').count(), 21);
  await verificarAcessibilidade(page, 'elixir');
  await capturar(page, '20-elixir-trilha', { fullPage: true });
  await ir(page, 'modulo-ex05');
  await page.waitForSelector('h2:has-text("Planejado")');
  await verificarAcessibilidade(page, 'modulo-ex05');
  await capturar(page, '21-elixir-planejado', { fullPage: true });
  await ir(page, 'modulo-ex00');
  await page.waitForSelector('h1:has-text("Fundamentos da programação")');
  assert.equal(await page.getAttribute('#navegacao a[data-rota="elixir"]', 'aria-current'), 'page');
  await verificarAcessibilidade(page, 'modulo-ex00');
  passo('trilha Elixir: aba própria, 21 módulos, módulo planejado e Módulo 00');

  await ir(page, 'aula-ex00-a01');
  await page.waitForSelector('#titulo-aula:has-text("O que é programar")');
  const secoesElixir = await page.$$eval('section.secao-aula > h2', (hs) => hs.map((h) => h.id));
  ['objetivos', 'preRequisitos', 'introducao', 'teoria', 'tecnica', 'exemplos', 'interno', 'aplicacoes', 'erros',
    'boasPraticas', 'guiados', 'independentes', 'desafio', 'revisao', 'referencias']
    .forEach((id) => assert.ok(secoesElixir.includes(`secao-${id}`), `seção ${id} ausente`));
  assert.ok(await page.locator('figure.codigo[data-lang="iex"] .sx-prompt').count() > 0, 'sessão do IEx sem realce');
  const x1 = '[data-exercicio-id="ex00-a01-e01"]';
  assert.match(await page.textContent(`${x1} .nivel-nome`), /Compreensão|Aplicação|Resolução de problemas|Depuração e análise|Desafio avançado/);
  await responderPelaInterface(page, x1, 'ex00-a01-e01');
  await page.click(`${x1} button:has-text("Verificar resposta")`);
  await page.waitForSelector(`${x1} .retorno.ok`);
  await verificarAcessibilidade(page, 'aula-ex00-a01');
  await capturar(page, '22-elixir-aula');
  passo('aula de Elixir com as 14 seções, referências, IEx realçado e exercício com nível');

  await ir(page, 'aula-ex00-a08');
  await page.waitForSelector('#titulo-aula:has-text("Recursividade")');
  const passosFig = page.locator('figure.passos').first();
  assert.match(await passosFig.locator('.passos-situacao').textContent(), /^Passo 1 de \d+\.$/);
  await passosFig.locator('button:has-text("Próximo passo")').click();
  assert.match(await passosFig.locator('.passos-situacao').textContent(), /^Passo 2 de \d+\.$/);
  assert.equal(await passosFig.locator('.passos-lista > li:not([hidden])').count(), 1);
  await passosFig.locator('button:has-text("Ver todos os passos")').click();
  assert.ok(await passosFig.locator('.passos-lista > li:not([hidden])').count() > 2);
  await passosFig.locator('button:has-text("Ver um passo por vez")').click();
  await passosFig.scrollIntoViewIfNeeded();
  if (CAPTURAS) await passosFig.screenshot({ path: path.join(CAPTURAS, '23-elixir-passos.png') });
  await verificarAcessibilidade(page, 'aula-ex00-a08');
  passo('passo a passo da recursão: avança, mostra todos e volta a um por vez');

  await ir(page, 'desafio-ex00');
  await page.waitForSelector('h1:has-text("Rastreie a recursão")');
  assert.ok(await page.isVisible('h2:has-text("O programa")'));
  assert.equal(await page.locator('#conferir-titulo ~ .prosa .passos').count(), 0);
  await responderPelaInterface(page, '[data-exercicio-id="ex00-dm-e1"]', 'ex00-dm-e1');
  await page.click('[data-exercicio-id="ex00-dm-e1"] button:has-text("Verificar resposta")');
  await page.waitForSelector('[data-exercicio-id="ex00-dm-e1"] .retorno.ok');
  await page.waitForSelector('.passos.passos-ativo');
  await verificarAcessibilidade(page, 'desafio-ex00');
  await capturar(page, '24-elixir-desafio', { fullPage: true });
  await ir(page, 'avaliacao-ex00');
  await page.waitForSelector('h1:has-text("Avaliação do Módulo 00")');
  await verificarAcessibilidade(page, 'avaliacao-ex00');
  await ir(page, 'glossario');
  await page.fill('#filtro-glossario', 'pilha de chamadas');
  assert.match(await page.textContent('dl.glossario'), /Pilha de chamadas/);
  assert.match(await page.textContent('dl.glossario'), /aula 8 do Módulo 00 de Elixir/);
  await ir(page, 'busca');
  await page.fill('#campo-busca', 'recursão de cauda');
  await page.waitForSelector('.resultados-busca li');
  assert.match(await page.textContent('.resultados-busca'), /Elixir, aula 8: Recursividade/);
  passo('desafio de Elixir libera a conferência depois da tentativa; avaliação, glossário e busca com Elixir');

  /* 9. Idiomas: a plataforma inteira em inglês, com o mesmo progresso */
  await ir(page, 'idiomas');
  await page.waitForSelector('h1:has-text("Idiomas")');
  await verificarAcessibilidade(page, 'idiomas');
  await capturar(page, '11-idiomas-pt');
  await page.check('input[name="idioma-plataforma"][value="en"]');
  await page.waitForSelector('h1:has-text("Languages")');
  assert.equal(await page.getAttribute('html', 'lang'), 'en');
  assert.equal(await page.getAttribute('.seletor-idioma button[data-idioma="en"]', 'aria-pressed'), 'true');
  assert.equal(await page.textContent('#navegacao a[data-rota="curriculo"]'), 'C language');
  assert.equal(await page.textContent('#navegacao a[data-rota="elixir"]'), 'Elixir');
  assert.equal(await page.textContent('#pular-link'), 'Skip to content');
  await capturar(page, '12-idiomas-en');
  await semPortugues(page, 'idiomas');
  await verificarAcessibilidade(page, 'idiomas-en');
  passo('a aba Idiomas troca a plataforma para o inglês');

  const telasEn = [
    ['painel', 'h1:has-text("Hi, Ana")'],
    ['curriculo', 'h1:has-text("C language")'],
    ['modulo-m01', 'h1:has-text("Introduction to computing")'],
    ['modulo-m09', 'h2:has-text("Coming soon")'],
    ['aula-m01-a01', '#titulo-aula:has-text("Computing, programming and programs")'],
    ['aula-m01-a02', '#titulo-aula:has-text("Hardware and software")'],
    ['aula-m01-a03', '#titulo-aula:has-text("Inside the computer")'],
    ['aula-m01-a04', '#titulo-aula:has-text("Operating systems")'],
    ['aula-m01-a05', '#titulo-aula:has-text("Programming languages")'],
    ['aula-m01-a06', '#titulo-aula:has-text("Source code, compilers and interpreters")'],
    ['aula-m01-a07', '#titulo-aula:has-text("From source code to a running program")'],
    ['aula-m01-a08', '#titulo-aula:has-text("Your first C program")'],
    ['desafio-m01', 'h1:has-text("Be the CPU")'],
    ['avaliacao-m01', 'h1:has-text("Module 1 assessment")'],
    ['elixir', 'h1:has-text("Elixir")'],
    ['modulo-ex00', 'h1:has-text("Programming fundamentals")'],
    ['modulo-ex05', 'h2:has-text("Planned")'],
    ['aula-ex00-a01', '#titulo-aula:has-text("What programming is")'],
    ['aula-ex00-a02', '#titulo-aula:has-text("Algorithms, pseudocode and flowcharts")'],
    ['aula-ex00-a03', '#titulo-aula:has-text("Programming logic and computational thinking")'],
    ['aula-ex00-a04', '#titulo-aula:has-text("Variables, values and types")'],
    ['aula-ex00-a05', '#titulo-aula:has-text("Control structures")'],
    ['aula-ex00-a06', '#titulo-aula:has-text("Paradigms: imperative and object-oriented")'],
    ['aula-ex00-a07', '#titulo-aula:has-text("Functional programming: immutability and pure functions")'],
    ['aula-ex00-a08', '#titulo-aula:has-text("Recursion")'],
    ['desafio-ex00', 'h1:has-text("Trace the recursion")'],
    ['avaliacao-ex00', 'h1:has-text("Module 00 assessment")'],
    ['glossario', 'h1:has-text("Glossary")'],
    ['historico', 'h1:has-text("History")'],
    ['busca', 'h1:has-text("Search")'],
    ['preferencias', 'h1:has-text("Settings")'],
  ];
  for (const [rota, seletor] of telasEn) {
    await ir(page, rota);
    await page.waitForSelector(seletor);
    await semPortugues(page, rota);
    await verificarAcessibilidade(page, `${rota}-en`);
  }
  assert.ok((await page.title()).endsWith('| Learn C'));
  passo('todas as telas em inglês, sem sobras em português e sem violações de acessibilidade');

  await ir(page, 'aula-m01-a01');
  await page.waitForSelector('#titulo-aula');
  assert.ok(await page.isVisible(`${e01} .estado-resolvido`));
  assert.equal(await page.inputValue('#caderno-texto'), 'CPU executa; RAM guarda.');
  assert.ok(await page.isVisible('.aula-meta .etiqueta:has-text("Completed")'));
  passo('o progresso e o caderno são os mesmos nos dois idiomas');

  await ir(page, 'aula-m01-a02');
  await page.waitForSelector('#titulo-aula');
  const a2e1 = '[data-exercicio-id="m01-a02-e01"]';
  await page.click(`${a2e1} label:has-text("Operating system")`);
  await page.click(`${a2e1} button:has-text("Check answer")`);
  await page.waitForSelector(`${a2e1} .retorno.erro`);
  assert.match(await page.textContent(`${a2e1} .retorno`), /Not yet[\s\S]*so it is software/);
  await page.click(`${a2e1} button:has-text("Get hint 1 of 3")`);
  assert.match(await page.textContent(`${a2e1} .dicas-reveladas`), /what you can touch/);
  const a2e3 = '[data-exercicio-id="m01-a02-e03"]';
  await responderPelaInterface(page, a2e3, 'm01-a02-e03');
  await page.click(`${a2e3} button:has-text("Check answer")`);
  await page.waitForSelector(`${a2e3} .retorno.ok`);
  assert.match(await page.textContent(`${a2e3} .retorno`), /Correct/);
  passo('exercícios em inglês: retorno, dicas e gabarito em inglês');

  await ir(page, 'aula-m01-a03');
  await page.waitForSelector('#titulo-aula');
  await page.hover('button.termo[data-termo="registrador"]');
  await page.waitForSelector('#dica-termo:not([hidden])');
  assert.match(await page.textContent('#dica-termo'), /Register/);
  await page.click('.simulador button:has-text("Next phase")');
  assert.match(await page.textContent('.sim-mensagem'), /^Fetch: the CPU reads address 0/);
  assert.match(await page.textContent('.simulador'), /LOAD A, \[10\]/);
  await page.click('.simulador button:has-text("Run to the end")');
  assert.equal((await page.textContent('.sim-saida output')).trim(), '12');
  assert.match(await page.textContent('.sim-mensagem'), /^Done: the program finished after 6 instructions/);
  await page.evaluate(() => document.querySelector('.simulador').scrollIntoView());
  await capturar(page, '13-simulador-en');
  passo('simulador de CPU e glossário em inglês');

  for (const [aula, nome] of [['m01-a01', '14-diagrama-a01-en'], ['m01-a07', '15-diagrama-a07-en'], ['m01-a05', '16-diagrama-a05-en']]) {
    await ir(page, `aula-${aula}`);
    await page.waitForSelector('#titulo-aula');
    if (CAPTURAS) await page.locator('.diagrama-fig').first().screenshot({ path: path.join(CAPTURAS, `${nome}.png`) });
  }

  await ir(page, 'avaliacao-m01');
  await page.waitForSelector('h1:has-text("Module 1 assessment")');
  await page.click('button:has-text("Review the grading of the last attempt")');
  await page.waitForSelector('.nota-final');
  assert.equal(await page.textContent('.nota-final'), '100%');
  await semPortugues(page, 'avaliacao-resultado');
  await capturar(page, '17-resultado-en');
  await ir(page, 'glossario');
  await page.fill('#filtro-glossario', 'linker');
  assert.match(await page.textContent('#contagem-glossario'), /^1 of \d+ terms/);
  await ir(page, 'busca');
  await page.fill('#campo-busca', 'register');
  await page.waitForSelector('.resultados-busca li');
  assert.match(await page.textContent('.resultados-busca'), /C, lesson 3: Inside the computer/);
  await page.fill('#campo-busca', 'tail recursion');
  await page.waitForFunction(() => /Elixir, lesson 8: Recursion/.test(document.querySelector('.resultados-busca').textContent));
  await ir(page, 'historico');
  await page.waitForSelector('h1:has-text("History")');
  assert.match(await page.textContent('table.historico'), / at \d/);
  await ir(page, 'painel');
  await capturar(page, '18-painel-en', { fullPage: true });
  passo('avaliação, glossário, busca e histórico em inglês');

  await page.click('.seletor-idioma button[data-idioma="pt"]');
  await page.waitForSelector('h1:has-text("Olá, Ana")');
  assert.equal(await page.getAttribute('html', 'lang'), 'pt-BR');
  await page.reload();
  await page.waitForSelector('h1:has-text("Olá, Ana")');
  passo('o seletor da barra lateral volta ao português, e a escolha é lembrada');

  /* 10. Celular */
  const celular = await navegador.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'pt-BR', hasTouch: true });
  const p2 = await celular.newPage();
  p2.on('pageerror', (e) => errosPagina.push(e.message));
  await p2.goto(URL_BASE);
  await p2.fill('#nome-perfil', 'Ana');
  await p2.click('button[type=submit]');
  await p2.waitForSelector('h1:has-text("Olá, Ana")');
  assert.ok(!(await p2.isVisible('#navegacao')));
  await p2.click('#botao-menu');
  assert.ok(await p2.isVisible('#navegacao'));
  await p2.click('#navegacao a:has-text("Linguagem C")');
  await p2.waitForSelector('h1:has-text("Linguagem C")');
  assert.ok(!(await p2.isVisible('#navegacao')));
  await capturar(p2, '09-celular-curriculo');
  await p2.evaluate(() => { location.hash = 'aula-m01-a08'; });
  await p2.waitForSelector('#titulo-aula');
  await p2.evaluate(() => document.querySelector('[data-exercicio-id="m01-a08-e03"]').scrollIntoView());
  await capturar(p2, '10-celular-lacunas');
  await verificarAcessibilidade(p2, 'celular-aula');
  passo('menu do celular abre e fecha; aula legível em tela estreita');

  /* 11. Visitante novo com navegador em inglês */
  const ingles = await navegador.newContext({ viewport: { width: 1280, height: 860 }, locale: 'en-US' });
  const p3 = await ingles.newPage();
  p3.on('pageerror', (e) => errosPagina.push(e.message));
  await p3.goto(URL_BASE);
  await p3.waitForSelector('h1:has-text("Learn C from scratch")');
  assert.equal(await p3.getAttribute('html', 'lang'), 'en');
  await semPortugues(p3, 'boas-vindas-en');
  await verificarAcessibilidade(p3, 'boas-vindas-en');
  await capturar(p3, '19-boas-vindas-en');
  await p3.click('button[type=submit]');
  assert.match(await p3.textContent('#nome-erro'), /Enter a name/);
  await p3.fill('#nome-perfil', 'Sam');
  await p3.click('button[type=submit]');
  await p3.waitForSelector('h1:has-text("Hi, Sam")');
  passo('um navegador em inglês abre a plataforma em inglês');

  await navegador.close();

  console.log(`\n${resultados.length} etapas concluídas.`);
  if (errosPagina.length) console.log('Erros na página:', errosPagina);
  const graves = violacoes.filter((v) => v.impacto === 'serious' || v.impacto === 'critical');
  console.log(`Acessibilidade: ${violacoes.length} violações (${graves.length} graves ou críticas).`);
  violacoes.forEach((v) => console.log(` - [${v.impacto}] ${v.tela}: ${v.id} (${v.ajuda}) em ${v.alvos.join(' | ')}`));
  if (errosPagina.length || graves.length) process.exitCode = 1;
})().catch(async (e) => {
  console.error(e);
  process.exitCode = 1;
  if (navegador) await navegador.close();
});
