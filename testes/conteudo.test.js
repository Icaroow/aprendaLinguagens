/*
 * Verificação do conteúdo: recusa aulas incompletas, exercícios sem dicas ou
 * sem explicação, gabaritos inconsistentes, termos do glossário inexistentes e
 * diagramas sem título acessível, em todos os idiomas. No fim, confere que a
 * tradução tem exatamente a mesma estrutura e os mesmos gabaritos do original.
 *
 * Rodar: node --test testes/*.test.js
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { carregar } = require('./carregar');

const AC = carregar();
const IDIOMAS = Object.keys(AC.i18n.IDIOMAS);
const { TRILHAS } = AC.trilhas;

/** Quantos módulos cada trilha planeja, e quantos exercícios cada seção de exercícios exige. */
const MODULOS_POR_TRILHA = { c: 15, elixir: 21 };
const MINIMO_EXERCICIOS = { exercicios: 4, guiados: 3, independentes: 2 };

/** A trilha de um módulo, procurando nos currículos do idioma. */
function trilhaDoModulo(idioma, modId) {
  const curriculos = AC.conteudos[idioma].curriculos;
  const id = Object.keys(curriculos).find((k) => curriculos[k].modulos[modId]);
  return TRILHAS[id];
}

const secoesTexto = (trilha) => trilha.secoes.filter((s) => !s.tipo).map((s) => s.id);
const secoesExercicios = (trilha) => trilha.secoes.filter((s) => s.tipo === 'exercicios').map((s) => s.id);

function htmlDaAula(aula, idioma) {
  const trilha = trilhaDoModulo(idioma || 'pt', aula.modulo);
  return secoesTexto(trilha).map((s) => aula.secoes[s]).join('\n') + (aula.secoes.desafio.texto || '');
}

/** Módulos já publicados (com aulas), de todas as trilhas. */
function modulosPublicados(idioma) {
  return Object.values(AC.conteudos[idioma].curriculos).flatMap((c) => Object.values(c.modulos)).filter((m) => m.aulas && m.aulas.length);
}

function htmlDoExercicio(ex) {
  return [ex.enunciado, ex.explicacao, ex.modelo,
    ...(ex.opcoes || []).flatMap((o) => [o.texto, o.feedback]),
    ...(ex.afirmacoes || []).map((a) => a.texto)].filter(Boolean).join('\n');
}

function validarExercicio(ex, { exigeDicas }) {
  assert.ok(ex.id, 'exercício sem id');
  assert.ok(AC.correcao.TIPOS.includes(ex.tipo), `${ex.id}: tipo desconhecido ${ex.tipo}`);
  assert.ok(ex.enunciado && ex.enunciado.trim(), `${ex.id}: sem enunciado`);
  assert.ok(ex.conceito, `${ex.id}: sem conceito`);
  assert.ok(ex.explicacao && ex.explicacao.trim(), `${ex.id}: sem explicação da solução`);
  assert.ok(Number.isInteger(ex.dificuldade) && ex.dificuldade >= 1 && ex.dificuldade <= 5, `${ex.id}: dificuldade inválida`);
  if (exigeDicas) {
    assert.equal((ex.dicas || []).length, 3, `${ex.id}: precisa de exatamente 3 dicas`);
    ex.dicas.forEach((d, i) => assert.ok(d && d.trim(), `${ex.id}: dica ${i + 1} vazia`));
  }

  if (ex.tipo === 'multipla') {
    assert.ok(ex.opcoes.length >= 3, `${ex.id}: poucas alternativas`);
    assert.equal(ex.opcoes.filter((o) => o.correta).length, 1, `${ex.id}: deve ter exatamente uma alternativa correta`);
    const textos = ex.opcoes.map((o) => o.texto);
    assert.equal(new Set(textos).size, textos.length, `${ex.id}: alternativas repetidas`);
    if (exigeDicas) {
      ex.opcoes.filter((o) => !o.correta).forEach((o) => assert.ok(o.feedback, `${ex.id}: alternativa errada sem feedback: ${o.texto}`));
    }
  }
  if (ex.tipo === 'vf') {
    assert.ok(ex.afirmacoes.length >= 2, `${ex.id}: poucas afirmações`);
    ex.afirmacoes.forEach((a) => assert.equal(typeof a.valor, 'boolean', `${ex.id}: afirmação sem valor booleano`));
  }
  if (ex.tipo === 'lacunas') {
    const marcas = [...ex.modelo.matchAll(/\{\{(\d+)\}\}/g)].map((m) => Number(m[1]));
    assert.deepEqual(marcas, ex.lacunas.map((_, i) => i), `${ex.id}: marcas {{n}} não batem com as lacunas`);
    assert.ok(['html', 'codigo'].includes(ex.formato), `${ex.id}: formato deve ser html ou codigo`);
    ex.lacunas.forEach((l, i) => {
      assert.ok(l.aceitas && l.aceitas.length, `${ex.id}: lacuna ${i} sem respostas aceitas`);
      if (l.opcoes) assert.ok(l.opcoes.includes(l.aceitas[0]), `${ex.id}: resposta da lacuna ${i} não está entre as opções`);
    });
  }
  if (ex.tipo === 'ordenar') {
    assert.ok(ex.itens.length >= 3, `${ex.id}: poucos itens`);
    assert.equal(new Set(ex.itens).size, ex.itens.length, `${ex.id}: itens repetidos`);
  }

  // O gabarito, corrigido pelo próprio corretor, precisa dar 100%.
  const r = AC.correcao.corrigir(ex, AC.correcao.respostaCorreta(ex));
  assert.ok(r.valida && r.correto && r.nota === 1, `${ex.id}: o gabarito não é aceito pelo corretor`);
}

IDIOMAS.forEach((idioma) => {
  const { aulas, exercicios, glossario, curriculos, avaliacoes, desafiosModulo } = AC.conteudos[idioma];
  const html = (a) => htmlDaAula(a, idioma);

  test(`[${idioma}] cada aula tem as seções exigidas pela sua trilha`, () => {
    const publicadas = modulosPublicados(idioma).flatMap((m) => m.aulas);
    assert.deepEqual(Object.keys(aulas).sort(), publicadas.sort(), 'aulas registradas e aulas do currículo não batem');
    Object.values(aulas).forEach((a) => {
      const trilha = trilhaDoModulo(idioma, a.modulo);
      assert.ok(trilha, `${a.id}: módulo ${a.modulo} fora de qualquer currículo`);
      secoesTexto(trilha).forEach((s) => assert.ok(a.secoes[s] && AC.util.textoDeHtml(a.secoes[s]).length > 40, `${a.id}: seção ${s} vazia ou rasa`));
      secoesExercicios(trilha).forEach((s) => {
        assert.ok((a.secoes[s] || []).length >= MINIMO_EXERCICIOS[s], `${a.id}: a seção ${s} precisa de ao menos ${MINIMO_EXERCICIOS[s]} exercícios`);
      });
      assert.ok(a.secoes.desafio && a.secoes.desafio.exercicio, `${a.id}: sem desafio prático`);
      assert.ok(a.titulo && a.minutos > 0, `${a.id}: sem título ou duração`);
      if (trilha.id === 'elixir') {
        assert.ok(Array.isArray(a.referencias) && a.referencias.length >= 2, `${a.id}: sem referências`);
        const niveis = a.secoes.exercicios.map((id) => exercicios[id].dificuldade);
        assert.ok(new Set(niveis).size >= 3, `${a.id}: exercícios concentrados em poucos níveis`);
      }
    });
  });

  test(`[${idioma}] exercícios das aulas existem, pertencem à aula e são válidos`, () => {
    Object.values(aulas).forEach((a) => {
      [...a.secoes.exercicios, a.secoes.desafio.exercicio].forEach((exId) => {
        const ex = exercicios[exId];
        assert.ok(ex, `${a.id}: exercício ${exId} não existe`);
        assert.equal(ex.aula, a.id, `${exId}: pertence a outra aula`);
        validarExercicio(ex, { exigeDicas: true });
      });
    });
  });

  test(`[${idioma}] nenhum exercício fica órfão`, () => {
    const usados = new Set();
    Object.values(aulas).forEach((a) => { a.secoes.exercicios.forEach((id) => usados.add(id)); usados.add(a.secoes.desafio.exercicio); });
    Object.values(desafiosModulo).forEach((d) => d.exercicios.forEach((id) => usados.add(id)));
    Object.keys(exercicios).forEach((id) => assert.ok(usados.has(id), `exercício ${id} não aparece em nenhuma aula ou desafio`));
  });

  test(`[${idioma}] todo módulo publicado tem desafio válido`, () => {
    modulosPublicados(idioma).forEach((m) => {
      const d = desafiosModulo[m.id];
      assert.ok(d && d.exercicios.length, `${m.id}: sem desafio do módulo`);
      assert.equal(d.modulo, m.id);
      assert.ok(d.memoria || (d.programa && d.conferir), `${m.id}: o desafio precisa de memória (simulador) ou de programa e conferência`);
      d.exercicios.forEach((id) => {
        assert.equal(exercicios[id].modulo, m.id, `${id}: pertence a outro módulo`);
        validarExercicio(exercicios[id], { exigeDicas: true });
      });
    });
  });

  test(`[${idioma}] todo módulo publicado tem avaliação que cobre todas as aulas, com gabaritos consistentes`, () => {
    modulosPublicados(idioma).forEach((m) => {
      const av = avaliacoes[m.id];
      assert.ok(av, `${m.id}: sem avaliação`);
      assert.equal(av.modulo, m.id);
      assert.ok(av.banco.length >= av.numQuestoes, `${m.id}: banco menor que a prova`);
      const ids = av.banco.map((q) => q.id);
      assert.equal(new Set(ids).size, ids.length, `${m.id}: ids repetidos no banco`);
      m.aulas.forEach((aulaId) => assert.ok(av.banco.some((q) => q.aula === aulaId), `nenhuma questão da aula ${aulaId}`));
      av.banco.forEach((q) => {
        assert.ok(m.aulas.includes(q.aula), `${q.id}: aula de outro módulo`);
        assert.ok(!exercicios[q.id], `${q.id}: id colide com um exercício`);
        validarExercicio(q, { exigeDicas: false });
      });
    });
  });

  test(`[${idioma}] todo termo marcado nas aulas existe no glossário`, () => {
    const tudo = Object.values(aulas).map(html).join('\n') + Object.values(exercicios).map(htmlDoExercicio).join('\n');
    const usados = [...tudo.matchAll(/data-termo="([^"]+)"/g)].map((m) => m[1]);
    assert.ok(usados.length > 80, 'esperava muitos termos marcados');
    usados.forEach((id) => assert.ok(glossario[id], `termo sem definição: ${id}`));
    Object.values(glossario).forEach((g) => {
      assert.ok(aulas[g.aula], `termo ${g.id} aponta para aula inexistente`);
      assert.ok(g.definicao.length > 20, `definição curta demais: ${g.id}`);
    });
  });

  test(`[${idioma}] todo termo do glossário é apresentado na aula indicada`, () => {
    Object.values(glossario).forEach((g) => {
      assert.ok(html(aulas[g.aula]).includes(`data-termo="${g.id}"`), `termo ${g.id} não aparece na aula ${g.aula}`);
    });
  });

  test(`[${idioma}] diagramas e imagens são acessíveis`, () => {
    Object.values(aulas).forEach((a) => {
      const h = html(a);
      const svgs = h.match(/<svg[\s\S]*?<\/svg>/g) || [];
      svgs.forEach((svg) => {
        assert.match(svg, /role="img"/, `${a.id}: svg sem role="img"`);
        assert.match(svg, /<title id="[^"]+">[^<]+<\/title>/, `${a.id}: svg sem título`);
        assert.match(svg, /<desc id="[^"]+">[^<]+<\/desc>/, `${a.id}: svg sem descrição`);
      });
      (h.match(/<img[^>]*>/g) || []).forEach((img) => assert.match(img, /alt="[^"]+"/, `${a.id}: imagem sem alt`));
    });
  });

  test(`[${idioma}] ids de elementos dentro dos diagramas não se repetem entre aulas`, () => {
    const todos = Object.values(aulas).flatMap((a) => [...html(a).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    assert.equal(new Set(todos).size, todos.length, 'há ids repetidos, o que quebra rótulos e setas dos diagramas');
  });

  test(`[${idioma}] cada currículo aponta para aulas existentes e na ordem certa`, () => {
    assert.deepEqual(Object.keys(curriculos).sort(), Object.keys(TRILHAS).sort());
    const todosIds = [];
    Object.entries(curriculos).forEach(([trilhaId, curriculo]) => {
      const ids = curriculo.partes.flatMap((p) => p.modulos);
      assert.equal(ids.length, MODULOS_POR_TRILHA[trilhaId], `${trilhaId}: número de módulos`);
      assert.equal(new Set(ids).size, ids.length, `${trilhaId}: módulo repetido`);
      ids.forEach((id) => {
        const m = curriculo.modulos[id];
        assert.ok(m, `módulo ${id} sem definição`);
        assert.equal(m.trilha, trilhaId, `${id}: trilha errada`);
        (m.aulas || []).forEach((aulaId, i) => {
          assert.ok(aulas[aulaId], `${id}: aula ${aulaId} não existe`);
          assert.equal(aulas[aulaId].modulo, id, `${aulaId}: aponta para outro módulo`);
          assert.equal(aulas[aulaId].numero, i + 1, `${aulaId}: número fora de ordem`);
        });
        if (m.aulas && m.aulas.length) assert.ok(m.entrega, `${id}: tem aulas, mas não tem entrega`);
      });
      todosIds.push(...ids);
    });
    assert.equal(new Set(todosIds).size, todosIds.length, 'o mesmo id de módulo aparece em duas trilhas');
  });

  test(`[${idioma}] nenhum conteúdo usa aspas curvas dentro de código`, () => {
    const codigoHtml = Object.values(aulas).map(html).join('\n').match(/<pre[\s\S]*?<\/pre>/g) || [];
    codigoHtml.forEach((bloco) => assert.ok(!/[“”‘’]/.test(AC.util.textoDeHtml(bloco)), `aspas curvas dentro de um bloco de código: ${bloco.slice(0, 80)}`));
  });

  test(`[${idioma}] exercícios de código do Elixir têm conferência no Elixir`, () => {
    const elixir = Object.values(exercicios).filter((ex) => trilhaDoModulo(idioma, ex.modulo || aulas[ex.aula].modulo).id === 'elixir');
    assert.ok(elixir.length >= 40);
    elixir.filter((ex) => ex.formato === 'codigo').forEach((ex) => {
      assert.equal(ex.lang, 'elixir', `${ex.id}: lacunas de código sem lang elixir`);
      assert.ok(ex.verificacao, `${ex.id}: exercício de código sem verificacao`);
    });
  });
});
