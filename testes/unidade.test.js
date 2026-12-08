/*
 * Testes de unidade do núcleo: correção, CPU de brinquedo, armazenamento,
 * regras de progresso, sorteio da avaliação e realce de sintaxe.
 *
 * Rodar: node --test testes/*.test.js
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { carregar } = require('./carregar');

const AC = carregar();
const { corrigir } = AC.correcao;
const loja = AC.armazenamento;

function zerar() {
  globalThis.localStorage.clear();
  loja.iniciar();
  loja.alterar((e) => { e.perfil = { nome: 'Teste' }; });
}

/* ---------- util ---------- */

test('normalizar ignora acentos, caixa e espaços extras', () => {
  assert.equal(AC.util.normalizar('  Saída  Padrão '), 'saida padrao');
});

test('embaralhar é determinístico para a mesma semente e não perde itens', () => {
  const a = AC.util.embaralhar([1, 2, 3, 4, 5, 6], AC.util.geradorAleatorio(42));
  const b = AC.util.embaralhar([1, 2, 3, 4, 5, 6], AC.util.geradorAleatorio(42));
  assert.deepEqual(a, b);
  assert.deepEqual([...a].sort(), [1, 2, 3, 4, 5, 6]);
});

test('formatarDuracao', () => {
  assert.equal(AC.util.formatarDuracao(30000), 'menos de 1 min');
  assert.equal(AC.util.formatarDuracao(12 * 60000), '12 min');
  assert.equal(AC.util.formatarDuracao(65 * 60000), '1 h 05 min');
});

/* ---------- correção ---------- */

const multipla = { tipo: 'multipla', opcoes: [{ texto: 'a' }, { texto: 'b', correta: true }, { texto: 'c', feedback: 'não' }] };

test('múltipla escolha: certa, errada com feedback e em branco', () => {
  assert.equal(corrigir(multipla, 1).correto, true);
  const errada = corrigir(multipla, 2);
  assert.equal(errada.correto, false);
  assert.equal(errada.feedback, 'não');
  assert.equal(corrigir(multipla, undefined).valida, false);
});

test('verdadeiro ou falso dá nota parcial e exige todas as respostas', () => {
  const ex = { tipo: 'vf', afirmacoes: [{ valor: true }, { valor: false }, { valor: true }, { valor: false }] };
  const r = corrigir(ex, [true, false, false, false]);
  assert.equal(r.correto, false);
  assert.equal(r.nota, 0.75);
  assert.equal(corrigir(ex, [true, null, true, false]).valida, false);
});

test('lacunas: normaliza acentos e caixa, mas respeita "exato"', () => {
  const ex = { tipo: 'lacunas', lacunas: [{ aceitas: ['saída'] }, { aceitas: ['main'], exato: true }] };
  assert.equal(corrigir(ex, ['SAIDA', 'main']).correto, true);
  assert.equal(corrigir(ex, ['saida', 'Main']).correto, false);
  assert.equal(corrigir(ex, ['saida', ' ']).valida, false);
});

test('ordenar: conta posições certas e rejeita ordens inválidas', () => {
  const ex = { tipo: 'ordenar', itens: ['a', 'b', 'c', 'd'] };
  assert.equal(corrigir(ex, [0, 1, 2, 3]).correto, true);
  assert.equal(corrigir(ex, [1, 0, 2, 3]).nota, 0.5);
  assert.equal(corrigir(ex, [0, 0, 2, 3]).valida, false);
});

/* ---------- CPU de brinquedo ---------- */

test('CPU: somar dois números', () => {
  const fim = AC.cpu.executarTudo(AC.cpu.criarEstado('somar'));
  assert.deepEqual(fim.saida, [12]);
  assert.equal(fim.memoria[12], 12);
  assert.equal(fim.instrucoes, 6);
});

test('CPU: contagem regressiva usa salto e mostra 3, 2, 1', () => {
  const fim = AC.cpu.executarTudo(AC.cpu.criarEstado('contagem'));
  assert.deepEqual(fim.saida, [3, 2, 1]);
});

test('CPU: o gabarito do desafio do módulo bate com a execução real', () => {
  const fim = AC.cpu.executarTudo(AC.cpu.criarEstado('desafio'));
  const ex = AC.conteudo.exercicios['m01-dm-e1'];
  const resposta = [fim.memoria[12], fim.memoria[13], fim.saida[0], fim.instrucoes].map(String);
  assert.deepEqual(resposta, ['5', '13', '13', '9']);
  assert.equal(corrigir(ex, resposta).correto, true);
});

test('CPU: o gabarito do desafio da aula 3 bate com a execução real', () => {
  const fim = AC.cpu.executarTudo(AC.cpu.criarEstado('somar'));
  const ex = AC.conteudo.exercicios['m01-a03-d1'];
  assert.equal(corrigir(ex, [String(fim.memoria[12]), String(fim.instrucoes)]).correto, true);
});

test('CPU: as fases seguem buscar, decodificar, executar', () => {
  let s = AC.cpu.criarEstado('somar');
  assert.equal(s.fase, 'buscar');
  s = AC.cpu.proximaFase(s);
  assert.equal(s.fase, 'decodificar');
  assert.equal(s.PC, 1);
  assert.equal(AC.cpu.textoInstrucao(s.IR), 'CARREGA A, [10]');
  s = AC.cpu.proximaFase(s);
  assert.equal(s.fase, 'executar');
  s = AC.cpu.proximaFase(s);
  assert.equal(s.A, 7);
  assert.equal(s.fase, 'buscar');
});

test('CPU: buscar um dado no lugar de uma instrução para o programa com explicação', () => {
  const s = AC.cpu.criarEstado('somar');
  const fim = AC.cpu.proximaFase(Object.assign({}, s, { PC: 10 }));
  assert.equal(fim.parado, true);
  assert.match(fim.mensagem, /não há uma instrução/);
});

/* ---------- armazenamento ---------- */

test('armazenamento grava no localStorage e recarrega', () => {
  zerar();
  loja.alterar((e) => { e.notas['m01-a01'] = 'minha anotação'; });
  const outro = loja.iniciar();
  assert.equal(outro.notas['m01-a01'], 'minha anotação');
  assert.equal(outro.perfil.nome, 'Teste');
});

test('migrar completa campos de estados antigos', () => {
  const e = loja._interno.migrar({ perfil: { nome: 'X' }, tentativas: 'quebrado' });
  assert.deepEqual(e.tentativas, []);
  assert.deepEqual(e.estudo, { totalMs: 0, dias: {} });
  assert.equal(e.preferencias.tema, 'auto');
});

test('exportar e importar fazem o caminho de ida e volta', () => {
  zerar();
  loja.alterar((e) => { e.notas.x = 'y'; });
  const copia = loja.exportar();
  loja.apagarTudo();
  assert.equal(loja.estado.perfil, null);
  loja.importar(copia);
  assert.equal(loja.estado.notas.x, 'y');
  assert.throws(() => loja.importar('{"formato":"outro"}'), /não é uma cópia/);
  assert.throws(() => loja.importar('não é json'), /JSON válido/);
});

test('a cópia para a conta é reduzida quando passa do limite', () => {
  zerar();
  loja.alterar((e) => {
    for (let i = 0; i < 1000; i++) e.tentativas.push({ ex: 'm01-a01-e01', r: 'x'.repeat(300), em: new Date().toISOString() });
  });
  const json = loja._interno.serializarParaNuvem();
  assert.ok(json.length <= 240000, `tamanho ${json.length}`);
  assert.ok(JSON.parse(json).tentativas.length > 50);
});

/* ---------- progresso ---------- */

function resolver(id) {
  const ex = AC.conteudo.exercicios[id];
  const resposta = AC.correcao.respostaCorreta(ex);
  AC.progresso.registrarTentativa({ exercicio: id, resposta, resultado: corrigir(ex, resposta), contexto: 'aula', duracaoMs: 1000 });
}

test('acertar de primeira, sem dica, conta como "sem ajuda"', () => {
  zerar();
  resolver('m01-a01-e01');
  const s = AC.progresso.estatisticaEx('m01-a01-e01');
  assert.equal(s.semAjuda, true);
  assert.ok(AC.progresso.resolvido('m01-a01-e01'));
});

test('usar dica impede o "sem ajuda", mas o exercício conta como resolvido', () => {
  zerar();
  AC.progresso.revelarDica('m01-a01-e02');
  resolver('m01-a01-e02');
  assert.equal(AC.progresso.estatisticaEx('m01-a01-e02').semAjuda, false);
  assert.ok(AC.progresso.resolvido('m01-a01-e02'));
});

test('a aula só conclui quando todos os exercícios de fixação estão resolvidos', () => {
  zerar();
  AC.progresso.registrarVisitaAula('m01-a01');
  const ids = AC.progresso.exerciciosDaAula('m01-a01');
  ids.slice(0, -1).forEach(resolver);
  assert.equal(AC.progresso.situacaoAula('m01-a01').concluida, false);
  resolver(ids[ids.length - 1]);
  assert.equal(AC.progresso.situacaoAula('m01-a01').concluida, true);
});

test('módulo exige aulas, desafio e avaliação com nota mínima', () => {
  zerar();
  AC.progresso.aulasDoModulo('m01').forEach((a) => AC.progresso.exerciciosDaAula(a).forEach(resolver));
  let m = AC.progresso.situacaoModulo('m01');
  assert.equal(m.aulasConcluidas, 8);
  assert.equal(m.concluido, false);
  resolver('m01-dm-e1');
  assert.equal(AC.progresso.situacaoModulo('m01').concluido, false);
  AC.progresso.registrarAvaliacao('m01', { nota: 65, aprovado: false, fim: new Date().toISOString(), aulasParaRevisar: [] });
  assert.equal(AC.progresso.situacaoModulo('m01').concluido, false);
  AC.progresso.registrarAvaliacao('m01', { nota: 80, aprovado: true, fim: new Date().toISOString(), aulasParaRevisar: [] });
  m = AC.progresso.situacaoModulo('m01');
  assert.equal(m.concluido, true);
  assert.equal(m.estado, 'concluido');
});

test('Elixir: a aula exige os guiados e os independentes, e o módulo segue as mesmas regras', () => {
  zerar();
  const guiados = AC.conteudo.aulas['ex00-a01'].secoes.guiados;
  const independentes = AC.conteudo.aulas['ex00-a01'].secoes.independentes;
  assert.deepEqual(AC.progresso.exerciciosDaAula('ex00-a01'), guiados.concat(independentes));
  guiados.forEach(resolver);
  assert.equal(AC.progresso.situacaoAula('ex00-a01').concluida, false);
  independentes.forEach(resolver);
  assert.equal(AC.progresso.situacaoAula('ex00-a01').concluida, true);

  AC.progresso.aulasDoModulo('ex00').forEach((a) => AC.progresso.exerciciosDaAula(a).forEach(resolver));
  assert.equal(AC.progresso.situacaoModulo('ex00').aulasConcluidas, 8);
  ['ex00-dm-e1', 'ex00-dm-e2'].forEach(resolver);
  assert.ok(AC.progresso.situacaoModulo('ex00').desafioResolvido);
  assert.equal(AC.progresso.situacaoModulo('ex00').concluido, false);
  AC.progresso.registrarAvaliacao('ex00', { nota: 75, aprovado: true, fim: new Date().toISOString(), aulasParaRevisar: [] });
  assert.equal(AC.progresso.situacaoModulo('ex00').concluido, true);
  const obtidas = AC.progresso.avaliarConquistas().map((c) => c.id);
  assert.ok(obtidas.includes('rastreador') && obtidas.includes('elixir-00'));
  assert.ok(!obtidas.includes('modulo-1'), 'concluir Elixir não conclui o Módulo 1 de C');
  assert.equal(AC.progresso.situacaoModulo('ex01').estado, 'planejado');
});

test('o sorteio da avaliação cobre todas as aulas, sem repetir questões', () => {
  for (let semente = 1; semente <= 50; semente++) {
    const ids = AC.progresso.sortearAvaliacao('m01', semente);
    assert.equal(ids.length, 12);
    assert.equal(new Set(ids).size, 12);
    const aulas = new Set(ids.map((id) => AC.progresso.questao('m01', id).aula));
    assert.equal(aulas.size, 8, `semente ${semente} não cobriu todas as aulas`);
  }
  assert.deepEqual(AC.progresso.sortearAvaliacao('m01', 7), AC.progresso.sortearAvaliacao('m01', 7));
});

test('correção da avaliação: tudo certo dá 100; em branco vale zero', () => {
  const ids = AC.progresso.sortearAvaliacao('m01', 3);
  const certas = {};
  ids.forEach((id) => { certas[id] = AC.correcao.respostaCorreta(AC.progresso.questao('m01', id)); });
  assert.equal(AC.progresso.corrigirAvaliacao('m01', ids, certas).nota, 100);
  const r = AC.progresso.corrigirAvaliacao('m01', ids, {});
  assert.equal(r.nota, 0);
  assert.equal(r.aulasParaRevisar.length, 8);
});

test('depois de reprovar, a nova tentativa exige revisitar as aulas indicadas', async () => {
  zerar();
  const fim = new Date(Date.now() - 1000).toISOString();
  AC.progresso.registrarAvaliacao('m01', { nota: 50, aprovado: false, fim, aulasParaRevisar: ['m01-a02', 'm01-a05'] });
  let lib = AC.progresso.liberacaoAvaliacao('m01');
  assert.equal(lib.liberada, false);
  assert.deepEqual(lib.faltam, ['m01-a02', 'm01-a05']);
  AC.progresso.registrarVisitaAula('m01-a02');
  AC.progresso.registrarVisitaAula('m01-a05');
  lib = AC.progresso.liberacaoAvaliacao('m01');
  assert.equal(lib.liberada, true);
});

test('conquistas são registradas uma única vez', () => {
  zerar();
  AC.progresso.exerciciosDaAula('m01-a01').forEach(resolver);
  const novas = AC.progresso.avaliarConquistas().map((c) => c.id);
  assert.ok(novas.includes('primeira-aula'));
  assert.deepEqual(AC.progresso.avaliarConquistas(), []);
});

test('tempo de estudo acumula por dia e por aula', () => {
  zerar();
  AC.progresso.registrarVisitaAula('m01-a01');
  AC.progresso.registrarTempo(90000, 'm01-a01');
  const est = AC.progresso.estatisticas();
  assert.equal(est.tempoHoje, 90000);
  assert.equal(loja.estado.aulas['m01-a01'].tempoMs, 90000);
});

/* ---------- realce de sintaxe ---------- */

test('realce de C escapa HTML e marca palavras reservadas, textos e diretivas', () => {
  const html = AC.destaque.realcarC('#include <stdio.h>\nint main(void) { printf("a<b"); return 0; }');
  assert.ok(html.includes('&lt;stdio.h&gt;'));
  assert.ok(html.includes('<span class="sx-tipo">int</span>'));
  assert.ok(html.includes('<span class="sx-palavra">return</span>'));
  assert.ok(html.includes('<span class="sx-funcao">printf</span>'));
  assert.ok(html.includes('&quot;a&lt;b&quot;'));
  assert.ok(!html.includes('<b'));
});
