/*
 * Tradução: a versão em inglês precisa ter exatamente a mesma estrutura do
 * original (ids, ordem, tipos, gabaritos, dificuldades), para que o progresso
 * valha nos dois idiomas; toda a interface precisa estar traduzida; e o
 * conteúdo em inglês não pode ter sobras em português.
 *
 * Rodar: node --test testes/*.test.js
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { carregar } = require('./carregar');
const { extrair } = require('./chaves');

const AC = carregar();
const PT = AC.conteudos.pt;
const EN = AC.conteudos.en;

/** Estrutura de um exercício sem o texto: o que precisa ser igual nos dois idiomas. */
function esqueleto(ex) {
  const e = {
    id: ex.id, tipo: ex.tipo, aula: ex.aula || null, modulo: ex.modulo || null,
    dificuldade: ex.dificuldade, dicas: (ex.dicas || []).length, formato: ex.formato || null, codigo: !!ex.codigo,
  };
  if (ex.tipo === 'multipla') {
    e.opcoes = ex.opcoes.length;
    e.correta = ex.opcoes.findIndex((o) => o.correta);
    e.comFeedback = ex.opcoes.map((o) => !!o.feedback);
  }
  if (ex.tipo === 'vf') e.valores = ex.afirmacoes.map((a) => a.valor);
  if (ex.tipo === 'lacunas') {
    e.lacunas = ex.lacunas.map((l) => ({
      opcoes: l.opcoes ? l.opcoes.length : 0,
      posicao: l.opcoes ? l.opcoes.indexOf(l.aceitas[0]) : -1,
      exato: !!l.exato,
      // Respostas numéricas e de código não mudam com o idioma.
      fixas: l.aceitas.filter((a) => /^[\d.\\]|^[a-z]+\.h$|^main$|^C$|^CPU$|^drivers?$/.test(a)),
    }));
  }
  // Código Elixir não se traduz (em C, textos e comentários dentro do código se traduzem).
  const elixir = (AC.trilhas.doExercicio(ex) || {}).id === 'elixir';
  if (ex.tipo === 'ordenar') e.itens = elixir && ex.codigo ? ex.itens : ex.itens.length;
  if (elixir && ex.formato === 'codigo') e.aceitas = ex.lacunas.map((l) => l.aceitas);
  e.lang = ex.lang || null;
  e.verificacao = ex.verificacao || null;
  return e;
}

function textoVisivel(html) {
  return AC.util.textoDeHtml(String(html || ''));
}

test('as aulas em inglês têm a mesma estrutura das aulas em português', () => {
  assert.deepEqual(Object.keys(EN.aulas).sort(), Object.keys(PT.aulas).sort());
  Object.values(PT.aulas).forEach((pt) => {
    const en = EN.aulas[pt.id];
    ['modulo', 'numero', 'minutos'].forEach((c) => assert.equal(en[c], pt[c], `${pt.id}: ${c} diferente`));
    assert.equal(!!en.backes, !!pt.backes, `${pt.id}: referência ao livro só em um idioma`);
    assert.deepEqual(en.secoes.exercicios, pt.secoes.exercicios, `${pt.id}: lista de exercícios diferente`);
    assert.equal(en.secoes.desafio.exercicio, pt.secoes.desafio.exercicio, `${pt.id}: desafio diferente`);
    const html = (a) => Object.values(a.secoes).filter((v) => typeof v === 'string').join('\n');
    const contar = (a, re) => (html(a).match(re) || []).length;
    assert.equal((en.referencias || []).length, (pt.referencias || []).length, `${pt.id}: número de referências diferente`);
    [/<svg/g, /<table/g, /<pre/g, /data-widget=/g, /<aside class="nota/g, /<li>/g, /<li class="passo">/g, /<details/g].forEach((re) => {
      assert.equal(contar(en, re), contar(pt, re), `${pt.id}: quantidade de ${re.source} diferente`);
    });
    const termos = (a) => [...html(a).matchAll(/data-termo="([^"]+)"/g)].map((m) => m[1]).sort();
    assert.deepEqual(termos(en), termos(pt), `${pt.id}: termos do glossário marcados de forma diferente`);
    const ids = (a) => [...html(a).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(ids(en), ids(pt), `${pt.id}: ids dos diagramas diferentes`);
    assert.deepEqual(codigoFixo(html(en)), codigoFixo(html(pt)), `${pt.id}: código diferente entre os idiomas`);
  });
});

/**
 * Blocos de código que não se traduzem: Elixir, sessões do IEx, Python e
 * expressões dos passos. Pseudocódigo e comentários em C se traduzem.
 */
function codigoFixo(html) {
  const re = /<(?:figure class="codigo[^"]*"|pre class="passo-codigo") data-lang="(elixir|iex|python|expr)"[\s\S]*?<code>([\s\S]*?)<\/code>/g;
  return [...String(html).matchAll(re)].map((m) => `${m[1]}: ${AC.util.textoDeHtml(m[2])}`);
}

test('os exercícios em inglês têm os mesmos ids, tipos e gabaritos', () => {
  assert.deepEqual(Object.keys(EN.exercicios).sort(), Object.keys(PT.exercicios).sort());
  Object.values(PT.exercicios).forEach((pt) => {
    assert.deepEqual(esqueleto(EN.exercicios[pt.id]), esqueleto(pt), `${pt.id}: estrutura diferente`);
  });
});

test('as avaliações em inglês têm o mesmo banco e as mesmas regras', () => {
  assert.deepEqual(Object.keys(EN.avaliacoes).sort(), Object.keys(PT.avaliacoes).sort());
  Object.keys(PT.avaliacoes).forEach((modId) => {
    const pt = PT.avaliacoes[modId];
    const en = EN.avaliacoes[modId];
    ['modulo', 'numQuestoes', 'notaMinima'].forEach((c) => assert.equal(en[c], pt[c], `${modId}: ${c} diferente`));
    assert.deepEqual(en.banco.map((q) => [q.aula, esqueleto(q)]), pt.banco.map((q) => [q.aula, esqueleto(q)]), `${modId}: banco diferente`);
    pt.banco.forEach((q, i) => assert.deepEqual(codigoFixo(en.banco[i].enunciado), codigoFixo(q.enunciado), `${q.id}: código diferente`));
  });
});

test('os desafios dos módulos em inglês têm os mesmos exercícios e o mesmo código', () => {
  assert.deepEqual(Object.keys(EN.desafiosModulo).sort(), Object.keys(PT.desafiosModulo).sort());
  Object.keys(PT.desafiosModulo).forEach((modId) => {
    const pt = PT.desafiosModulo[modId];
    const en = EN.desafiosModulo[modId];
    assert.deepEqual(en.exercicios, pt.exercicios, `${modId}: exercícios diferentes`);
    assert.equal(!!en.memoria, !!pt.memoria, `${modId}: simulador só em um idioma`);
    ['programa', 'conferir'].forEach((c) => assert.deepEqual(codigoFixo(en[c] || ''), codigoFixo(pt[c] || ''), `${modId}: código de ${c} diferente`));
  });
});

test('o desafio do módulo em inglês tem a mesma memória e bate com o simulador', () => {
  const pt = PT.desafiosModulo.m01;
  const en = EN.desafiosModulo.m01;
  assert.deepEqual(en.exercicios, pt.exercicios);
  assert.deepEqual(en.memoria.map(([end]) => end), pt.memoria.map(([end]) => end));
  // A memória mostrada no enunciado é a mesma que o simulador carrega, no idioma de cada versão.
  const anterior = AC.i18n.idioma;
  [['pt', pt], ['en', en]].forEach(([idioma, d]) => {
    AC.i18n.definir(idioma);
    const memoria = AC.cpu.PROGRAMAS.desafio.memoria;
    d.memoria.forEach(([end, texto]) => {
      const celula = memoria[Number(end)];
      const esperado = typeof celula === 'object' ? AC.cpu.textoInstrucao(celula) : String(celula);
      assert.equal(texto, esperado, `[${idioma}] endereço ${end} diferente do simulador`);
    });
  });
  AC.i18n.definir(anterior);
});

test('o glossário em inglês tem os mesmos termos, apresentados nas mesmas aulas', () => {
  assert.deepEqual(Object.keys(EN.glossario).sort(), Object.keys(PT.glossario).sort());
  Object.values(PT.glossario).forEach((g) => assert.equal(EN.glossario[g.id].aula, g.aula, `${g.id}: aula diferente`));
});

test('os currículos em inglês têm os mesmos módulos, aulas e entregas', () => {
  assert.deepEqual(Object.keys(EN.curriculos).sort(), Object.keys(PT.curriculos).sort());
  Object.keys(PT.curriculos).forEach((trilhaId) => {
    const cpt = PT.curriculos[trilhaId];
    const cen = EN.curriculos[trilhaId];
    assert.deepEqual(cen.partes.map((p) => p.modulos), cpt.partes.map((p) => p.modulos), `${trilhaId}: partes diferentes`);
    Object.values(cpt.modulos).forEach((pt) => {
      const en = cen.modulos[pt.id];
      assert.ok(en, `${pt.id}: falta no currículo em inglês`);
      ['numero', 'entrega', 'trilha'].forEach((c) => assert.equal(en[c], pt[c], `${pt.id}: ${c} diferente`));
      assert.deepEqual(en.aulas, pt.aulas, `${pt.id}: aulas diferentes`);
      assert.equal(en.topicos.length, pt.topicos.length, `${pt.id}: número de tópicos diferente`);
      assert.equal(en.projetos.length, pt.projetos.length, `${pt.id}: número de projetos diferente`);
      assert.equal((en.referencias || []).length, (pt.referencias || []).length, `${pt.id}: número de referências diferente`);
      assert.equal(!!en.backes, !!pt.backes, `${pt.id}: referência ao livro só em um idioma`);
    });
  });
});

test('toda a interface tem tradução para o inglês, com os mesmos marcadores', () => {
  const chaves = extrair(AC);
  const dic = AC.i18n.dicionarios.en;
  const faltando = [...chaves.keys()].filter((k) => !(k in dic));
  assert.deepEqual(faltando, [], 'textos da interface sem tradução');
  const marcadores = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
  Object.entries(dic).forEach(([pt, en]) => {
    assert.ok(en && en.trim(), `tradução vazia para "${pt}"`);
    assert.deepEqual(marcadores(en), marcadores(pt), `marcadores diferentes em "${pt}"`);
  });
  const sobras = Object.keys(dic).filter((k) => !chaves.has(k));
  assert.deepEqual(sobras, [], 'traduções que ninguém usa');
});

test('o conteúdo em inglês não tem sobras em português', () => {
  // Palavras comuns do português que não existem em inglês.
  const MARCAS = /\b(não|você|uma|são|está|também|então|para|com|quando|aula|módulo|exercício|memória|programa|saída|entrada)\b/i;
  const textos = [];
  // Títulos de livros em português (entre <cite>) são nomes próprios e ficam como estão.
  const semCitacoes = (h) => String(h || '').replace(/<cite>[\s\S]*?<\/cite>/g, '');
  Object.values(EN.aulas).forEach((a) => {
    textos.push([a.id, a.titulo], [a.id, a.backes || ''], [`${a.id}/referencias`, semCitacoes((a.referencias || []).join('\n'))]);
    Object.entries(a.secoes).forEach(([s, v]) => textos.push([`${a.id}/${s}`, typeof v === 'string' ? v : v.texto || '']));
  });
  Object.values(EN.exercicios).forEach((ex) => {
    textos.push([ex.id, [ex.conceito, ex.enunciado, ex.explicacao, ex.modelo, ...(ex.dicas || []),
      ...(ex.opcoes || []).flatMap((o) => [o.texto, o.feedback]), ...(ex.afirmacoes || []).flatMap((a) => [a.texto, a.explicacao]),
      ...(ex.itens || []), ...(ex.lacunas || []).flatMap((l) => [...l.aceitas, ...(l.opcoes || [])])].filter(Boolean).join('\n')]);
  });
  Object.values(EN.avaliacoes).flatMap((av) => av.banco).forEach((q) => textos.push([q.id, [q.conceito, q.enunciado, q.explicacao, q.modelo,
    ...(q.opcoes || []).map((o) => o.texto), ...(q.afirmacoes || []).map((a) => a.texto), ...(q.itens || []),
    ...(q.lacunas || []).flatMap((l) => [...l.aceitas, ...(l.opcoes || [])])].filter(Boolean).join('\n')]));
  Object.values(EN.glossario).forEach((g) => textos.push([g.id, `${g.termo} ${g.definicao}`]));
  Object.values(EN.curriculos).forEach((c) => {
    Object.values(c.modulos).forEach((m) => textos.push([m.id, [m.titulo, m.descricao, ...m.topicos, ...m.projetos,
      semCitacoes((m.referencias || []).join('\n'))].join('\n')]));
    c.partes.forEach((p) => textos.push([p.titulo, p.descricao]));
  });
  Object.values(EN.desafiosModulo).forEach((d) => textos.push([`desafio ${d.modulo}`,
    [d.titulo, d.introducao, d.programa, d.conferir, ...(d.memoria || []).map((m) => m[1])].filter(Boolean).join('\n')]));

  textos.forEach(([onde, html]) => {
    const t = textoVisivel(html);
    const m = t.match(MARCAS);
    assert.ok(!m, `${onde}: possível sobra em português: "${m && m[0]}" em "${m && t.slice(Math.max(0, m.index - 40), m.index + 40)}"`);
  });
});

test('o dicionário de inglês não tem sobras em português', () => {
  // Exceção: o título do livro de André Backes, que só existe em português.
  const MARCAS = /\b(não|você|uma|são|está|também|então|para|com|quando|aula|módulo|exercício)\b/i;
  Object.entries(AC.i18n.dicionarios.en).forEach(([pt, en]) => {
    const t = en.replace('Linguagem C: completa e descomplicada', '').replace(/\{\w+\}/g, '');
    assert.ok(!MARCAS.test(t), `tradução de "${pt}" parece estar em português: "${en}"`);
  });
});

test('o index.html carrega todos os arquivos de conteúdo dos dois idiomas', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
  const listar = (dir) => fs.readdirSync(path.join(__dirname, '..', dir), { recursive: true })
    .filter((f) => f.endsWith('.js')).map((f) => path.posix.join(dir, f.split(path.sep).join('/')));
  [...listar('conteudo'), ...listar('js')].forEach((arq) => assert.ok(scripts.includes(arq), `${arq} não está no index.html`));
});
