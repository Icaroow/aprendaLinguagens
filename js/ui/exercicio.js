/*
 * exercicio.js — desenha e controla um exercício de qualquer tipo.
 *
 * Três modos:
 *  - prática (aulas e desafios): verificar, dicas progressivas, solução comentada;
 *  - prova: só coleta a resposta, sem correção imediata;
 *  - revisão: mostra a resposta dada, o que estava certo e a solução.
 */
(function (AC) {
  'use strict';

  const { el, dialogo, aviso, dificuldade } = AC.ui;
  const { escapar, geradorAleatorio, embaralhar } = AC.util;
  const t = (chave, params) => AC.i18n.t(chave, params);
  let contador = 0;

  /* ---------- Entradas por tipo ---------- */

  function entradaMultipla(ex, idBase, inicial, aoMudar) {
    const ordem = embaralhar(ex.opcoes.map((_, i) => i), geradorAleatorio(ex.id));
    const rotulos = {};
    const lista = el('ul', { class: 'opcoes' }, ordem.map((i) => {
      const input = el('input', { type: 'radio', name: idBase, value: String(i), checked: inicial === i });
      input.addEventListener('change', () => {
        Object.values(rotulos).forEach((r) => r.classList.remove('errada-marcada'));
        if (aoMudar) aoMudar();
      });
      const rotulo = el('label', { class: 'opcao' }, input, el('span', { html: ex.opcoes[i].texto }));
      rotulos[i] = rotulo;
      return el('li', null, rotulo);
    }));
    const elemento = el('fieldset', null, el('legend', { class: 'visualmente-oculto', text: t('Alternativas') }), lista);
    return {
      elemento,
      obterResposta() {
        const marcada = elemento.querySelector('input:checked');
        return marcada ? Number(marcada.value) : undefined;
      },
      limparMarcas() { Object.values(rotulos).forEach((r) => r.classList.remove('errada-marcada', 'correta-revelada')); },
      marcar(resultado, revelarItens) {
        this.limparMarcas();
        if (!resultado.correto && resultado.detalhes) rotulos[resultado.detalhes.escolhida].classList.add('errada-marcada');
        if (revelarItens) this.mostrarGabarito();
      },
      mostrarGabarito() {
        const certa = ex.opcoes.findIndex((o) => o.correta);
        rotulos[certa].classList.add('correta-revelada');
      },
    };
  }

  function entradaVF(ex, idBase, inicial, aoMudar) {
    const itens = ex.afirmacoes.map((a, i) => {
      const nome = `${idBase}-${i}`;
      const marcado = inicial && typeof inicial[i] === 'boolean' ? inicial[i] : null;
      const opcao = (valor, texto) => {
        const input = el('input', { type: 'radio', name: nome, value: valor ? 'v' : 'f', checked: marcado === valor });
        input.addEventListener('change', () => aoMudar && aoMudar());
        return el('label', null, input, texto);
      };
      return el('li', null, el('fieldset', { class: 'vf-item' },
        el('legend', null, `${i + 1}. `, el('span', { html: a.texto })),
        el('div', { class: 'vf-escolhas' }, opcao(true, t('Verdadeiro')), opcao(false, t('Falso')))));
    });
    const elemento = el('ul', { class: 'vf-lista' }, itens);
    return {
      elemento,
      obterResposta() {
        return ex.afirmacoes.map((_, i) => {
          const m = elemento.querySelector(`input[name="${idBase}-${i}"]:checked`);
          return m ? m.value === 'v' : null;
        });
      },
      limparMarcas() { elemento.querySelectorAll('.vf-item').forEach((f) => f.classList.remove('certo', 'errado')); },
      marcar(resultado, revelarItens) {
        this.limparMarcas();
        if (!revelarItens || !resultado.detalhes) return;
        elemento.querySelectorAll('.vf-item').forEach((f, i) => f.classList.add(resultado.detalhes.acertos[i] ? 'certo' : 'errado'));
      },
      mostrarGabarito() {},
    };
  }

  function criarCampoLacuna(lacuna, i, valor, aoMudar) {
    let campo;
    if (lacuna.opcoes) {
      campo = el('select', { class: 'lacuna', 'aria-label': t('Lacuna {n}', { n: i + 1 }) },
        el('option', { value: '', text: t('escolha') }),
        lacuna.opcoes.map((o) => el('option', { value: o, text: o, selected: valor === o })));
    } else {
      campo = el('input', {
        type: 'text', class: 'lacuna', 'aria-label': t('Lacuna {n}', { n: i + 1 }), autocomplete: 'off',
        autocapitalize: 'off', spellcheck: 'false', value: valor || null,
      });
    }
    campo.addEventListener('change', () => aoMudar && aoMudar());
    campo.addEventListener('input', () => campo.classList.remove('certa', 'errada'));
    return campo;
  }

  function entradaLacunas(ex, idBase, inicial, aoMudar) {
    const campos = ex.lacunas.map((l, i) => criarCampoLacuna(l, i, inicial ? inicial[i] : '', aoMudar));
    let elemento;
    if (ex.formato === 'codigo') {
      elemento = el('pre', { class: 'lacunas-codigo' });
      ex.modelo.split(/\{\{(\d+)\}\}/).forEach((parte, k) => {
        if (k % 2 === 1) elemento.appendChild(campos[Number(parte)]);
        else elemento.appendChild(el('span', { html: AC.destaque.realcar(parte, ex.lang || 'c') }));
      });
    } else {
      elemento = el('div', { class: 'lacunas-texto', html: ex.modelo.replace(/\{\{(\d+)\}\}/g, '<span data-lacuna="$1"></span>') });
      elemento.querySelectorAll('[data-lacuna]').forEach((s) => s.replaceWith(campos[Number(s.dataset.lacuna)]));
    }
    return {
      elemento,
      obterResposta() { return campos.map((c) => c.value); },
      limparMarcas() { campos.forEach((c) => { c.classList.remove('certa', 'errada'); c.removeAttribute('aria-invalid'); }); },
      marcar(resultado) {
        this.limparMarcas();
        if (!resultado.detalhes) return;
        campos.forEach((c, i) => {
          const certa = resultado.detalhes.acertos[i];
          c.classList.add(certa ? 'certa' : 'errada');
          if (!certa) c.setAttribute('aria-invalid', 'true');
        });
      },
      mostrarGabarito() {},
    };
  }

  function entradaOrdenar(ex, idBase, inicial, aoMudar) {
    let ordem;
    if (Array.isArray(inicial) && inicial.length === ex.itens.length) {
      ordem = inicial.slice();
    } else {
      ordem = embaralhar(ex.itens.map((_, i) => i), geradorAleatorio(ex.id));
      if (ordem.every((v, i) => v === i)) ordem.push(ordem.shift());
    }
    const lista = el('ol', { class: 'ordenar-lista' });
    const anuncio = el('p', { class: 'visualmente-oculto', 'aria-live': 'polite' });
    const elemento = el('div', null, el('p', { class: 'texto-secundario', text: t('Use os botões Subir e Descer para mudar a ordem.') }), lista, anuncio);
    let marcas = null;

    function mover(posicao, delta, direcao) {
      const destino = posicao + delta;
      [ordem[posicao], ordem[destino]] = [ordem[destino], ordem[posicao]];
      marcas = null;
      desenhar();
      anuncio.textContent = t('Item movido para a posição {pos} de {total}.', { pos: destino + 1, total: ordem.length });
      const botoes = lista.children[destino].querySelectorAll('.mover button');
      const alvo = direcao === 'subir' ? botoes[0] : botoes[1];
      (alvo.disabled ? (direcao === 'subir' ? botoes[1] : botoes[0]) : alvo).focus();
      if (aoMudar) aoMudar();
    }

    function desenhar() {
      lista.replaceChildren(...ordem.map((original, pos) => {
        const texto = ex.itens[original];
        const item = el('li', { class: 'ordenar-item' + (marcas ? (marcas[pos] ? ' certo' : ' errado') : '') },
          el('span', { class: 'pos', 'aria-hidden': 'true', text: `${pos + 1}.` }),
          el('span', { class: ex.codigo ? 'texto-item codigo-item' : 'texto-item', text: texto }),
          el('span', { class: 'mover' },
            el('button', { type: 'button', text: t('Subir'), 'aria-label': t('Subir: {item}', { item: texto.trim() }), disabled: pos === 0,
              on: { click: () => mover(pos, -1, 'subir') } }),
            el('button', { type: 'button', text: t('Descer'), 'aria-label': t('Descer: {item}', { item: texto.trim() }), disabled: pos === ordem.length - 1,
              on: { click: () => mover(pos, 1, 'descer') } })));
        return item;
      }));
    }
    desenhar();

    return {
      elemento,
      obterResposta() { return ordem.slice(); },
      limparMarcas() { marcas = null; desenhar(); },
      marcar(resultado, revelarItens) {
        marcas = revelarItens && resultado.detalhes ? resultado.detalhes.acertos : null;
        desenhar();
      },
      mostrarGabarito() {},
      desabilitar() { lista.querySelectorAll('button').forEach((b) => { b.disabled = true; }); },
    };
  }

  const ENTRADAS = { multipla: entradaMultipla, vf: entradaVF, lacunas: entradaLacunas, ordenar: entradaOrdenar };

  function criarEntrada(ex, inicial, aoMudar) {
    contador += 1;
    return ENTRADAS[ex.tipo](ex, `ex-${ex.id}-${contador}`, inicial, aoMudar);
  }

  /** Texto da resposta correta, para a solução comentada. */
  function gabaritoHtml(ex) {
    switch (ex.tipo) {
      case 'multipla': {
        const certa = ex.opcoes.find((o) => o.correta);
        return `<p><strong>${t('Resposta:')}</strong></p><div>${certa.texto}</div>`;
      }
      case 'vf':
        return `<ol>${ex.afirmacoes.map((a) => `<li><strong>${a.valor ? t('Verdadeira.') : t('Falsa.')}</strong> ${a.texto}${a.explicacao ? ` <span class="texto-secundario">${a.explicacao}</span>` : ''}</li>`).join('')}</ol>`;
      case 'lacunas':
        return `<p><strong>${t('Respostas:')}</strong></p><ol>${ex.lacunas.map((l) => `<li><code>${escapar(l.aceitas[0])}</code></li>`).join('')}</ol>`;
      case 'ordenar':
        return `<p><strong>${t('Ordem correta:')}</strong></p><ol>${ex.itens.map((i) => `<li>${ex.codigo ? `<code>${escapar(i)}</code>` : escapar(i)}</li>`).join('')}</ol>`;
      default:
        return '';
    }
  }

  function cabecalho(ex, titulo) {
    const resolvido = AC.progresso.resolvido(ex.id);
    return el('div', { class: 'exercicio-cabecalho' },
      el('h3', { class: 'visualmente-oculto', text: titulo || t('Exercício') }),
      el('span', { class: 'tipo', text: AC.correcao.nomeTipo(ex.tipo) }),
      el('span', { text: ex.conceito }),
      dificuldade(ex.dificuldade || 1, AC.trilhas.doExercicio(ex)),
      el('span', { class: 'estado-resolvido', hidden: !resolvido, text: t('Resolvido') }));
  }

  /* ---------- Modo prática ---------- */

  function montar(container, ex, opcoes) {
    const op = opcoes || {};
    let inicio = Date.now();
    const reiniciarTempo = () => { inicio = Date.now(); };

    const entrada = criarEntrada(ex, null, null);
    const retorno = el('div', { class: 'retorno', role: 'status', 'aria-live': 'polite' });
    const listaDicas = el('ol', { class: 'dicas-reveladas', 'aria-live': 'polite' });
    const areaSolucao = el('div', { class: 'solucao' });
    const totalDicas = (ex.dicas || []).length;

    const botaoVerificar = el('button', { type: 'submit', class: 'botao botao-primario', text: t('Verificar resposta') });
    const botaoDica = el('button', { type: 'button', class: 'botao' });
    const botaoSolucao = el('button', { type: 'button', class: 'botao botao-discreto', text: t('Ver solução comentada') });

    const formulario = el('form', { novalidate: true }, entrada.elemento,
      el('div', { class: 'botoes' }, botaoVerificar, totalDicas ? botaoDica : null, botaoSolucao));

    const secao = el('section', { class: 'exercicio', 'data-exercicio-id': ex.id, 'aria-label': op.titulo || t('Exercício') },
      cabecalho(ex, op.titulo),
      el('div', { class: 'enunciado', html: ex.enunciado }),
      formulario, listaDicas, retorno, areaSolucao);
    if (AC.progresso.resolvido(ex.id)) secao.classList.add('resolvido');

    function desenharDicas() {
      const n = AC.progresso.dicasReveladas(ex.id);
      listaDicas.replaceChildren(...ex.dicas.slice(0, n).map((d, i) => el('li', null, el('strong', { text: t('Dica {n}', { n: i + 1 }) }), el('span', { html: d }))));
      if (n >= totalDicas) {
        botaoDica.hidden = true;
      } else {
        botaoDica.hidden = false;
        botaoDica.textContent = t('Pedir dica {n} de {total}', { n: n + 1, total: totalDicas });
      }
    }

    function mostrarSolucao() {
      AC.progresso.marcarSolucaoVista(ex.id);
      areaSolucao.replaceChildren(el('h3', { text: t('Solução comentada') }), el('div', { html: gabaritoHtml(ex) }), el('div', { html: ex.explicacao }));
      AC.ui.prepararConteudo(areaSolucao);
      entrada.mostrarGabarito();
      botaoSolucao.hidden = true;
    }

    function definirRetorno(classe, titulo, corpoHtml) {
      const icones = { ok: '✓', erro: '✗', info: '!' };
      retorno.className = `retorno ${classe}`;
      retorno.replaceChildren(
        el('p', { class: 'retorno-titulo' }, el('span', { class: 'icone', 'aria-hidden': 'true', text: icones[classe] }), titulo),
        el('div', { html: corpoHtml || '' }));
      AC.ui.prepararConteudo(retorno);
    }

    formulario.addEventListener('submit', (e) => {
      e.preventDefault();
      const resposta = entrada.obterResposta();
      const resultado = AC.correcao.corrigir(ex, resposta);
      if (!resultado.valida) {
        definirRetorno('info', t('Resposta incompleta'), `<p>${escapar(resultado.mensagem)}</p>`);
        return;
      }
      const { primeiraVez } = AC.progresso.registrarTentativa({
        exercicio: ex.id, resposta, resultado, contexto: op.contexto || 'aula', duracaoMs: Date.now() - inicio,
      });
      reiniciarTempo();
      entrada.marcar(resultado, false);
      if (resultado.correto) {
        definirRetorno('ok', t('Correto'), ex.explicacao);
        secao.classList.add('resolvido');
        secao.querySelector('.estado-resolvido').hidden = false;
        if (op.aoResolver) op.aoResolver(primeiraVez);
      } else {
        const pistas = [];
        if (resultado.feedback) pistas.push(`<p>${resultado.feedback.startsWith('<') ? resultado.feedback : escapar(resultado.feedback)}</p>`);
        pistas.push(AC.progresso.dicasReveladas(ex.id) < totalDicas
          ? `<p>${t('Releia o enunciado e tente de novo. Se travar, peça uma dica.')}</p>`
          : `<p>${t('Releia as dicas e tente de novo. A solução comentada também está disponível.')}</p>`);
        definirRetorno('erro', t('Ainda não'), pistas.join(''));
      }
      AC.progresso.avaliarConquistas().forEach((c) => aviso(t('Conquista: {titulo}. {criterio}', { titulo: t(c.titulo), criterio: t(c.criterio) }), { lampada: true, duracao: 7000 }));
      if (op.aoTentar) op.aoTentar(resultado);
    });

    botaoDica.addEventListener('click', () => {
      AC.progresso.revelarDica(ex.id);
      desenharDicas();
      const ultima = listaDicas.lastElementChild;
      if (ultima) { ultima.setAttribute('tabindex', '-1'); ultima.focus(); }
    });

    botaoSolucao.addEventListener('click', async () => {
      const tentou = AC.progresso.estatisticaEx(ex.id).tentativas > 0;
      if (!tentou) {
        const ok = await dialogo({
          titulo: t('Ver a solução antes de tentar?'),
          mensagem: `<p>${t('Tentar primeiro, mesmo errando, é o que fixa o conteúdo. A solução continua aqui depois.')}</p>`,
          cancelar: t('Tentar primeiro'),
          confirmar: t('Ver a solução'),
        });
        if (!ok) return;
      }
      mostrarSolucao();
    });

    formulario.addEventListener('focusin', () => { if (!formulario.dataset.tocado) { formulario.dataset.tocado = '1'; reiniciarTempo(); } }, { once: true });

    if (totalDicas) desenharDicas();
    if (AC.conteudo.exercicios[ex.id] && AC.armazenamento.estado.solucoesVistas[ex.id]) mostrarSolucao();

    container.replaceChildren(secao);
    AC.ui.prepararConteudo(secao);
    return { secao };
  }

  /* ---------- Modo prova ---------- */

  function montarProva(container, ex, opcoes) {
    const op = opcoes || {};
    let entrada;
    const aoMudar = () => { if (op.aoMudar) op.aoMudar(entrada.obterResposta()); };
    entrada = criarEntrada(ex, op.respostaInicial, aoMudar);
    const secao = el('section', { class: 'exercicio', 'aria-label': op.titulo || t('Questão') },
      el('div', { class: 'exercicio-cabecalho' }, el('span', { class: 'tipo', text: AC.correcao.nomeTipo(ex.tipo) }), el('span', { text: ex.conceito })),
      el('div', { class: 'enunciado', html: ex.enunciado }),
      entrada.elemento);
    container.replaceChildren(secao);
    return { obterResposta: () => entrada.obterResposta() };
  }

  /* ---------- Modo revisão ---------- */

  function montarRevisao(container, ex, resposta, titulo) {
    const entrada = criarEntrada(ex, resposta, null);
    const resultado = AC.correcao.corrigir(ex, resposta);
    const certo = resultado.valida && resultado.correto;
    if (resultado.valida) entrada.marcar(resultado, true);
    else if (ex.tipo === 'multipla') entrada.mostrarGabarito();
    entrada.elemento.querySelectorAll('input, select').forEach((c) => { c.disabled = true; });
    if (entrada.desabilitar) entrada.desabilitar();
    const situacao = !resultado.valida ? t('Em branco') : certo ? t('Correta') : t('Parcial ou incorreta ({pct}%)', { pct: Math.round(resultado.nota * 100) });
    const secao = el('section', { class: 'exercicio' + (certo ? ' resolvido' : ''), 'aria-label': titulo },
      el('div', { class: 'exercicio-cabecalho' },
        el('h3', { class: 'visualmente-oculto', text: titulo }),
        el('span', { class: 'tipo', text: titulo }), el('span', { text: ex.conceito }),
        el('span', { class: certo ? 'estado-resolvido' : '', style: certo ? '' : 'margin-left:auto;color:var(--incorreto);font-weight:600', text: situacao })),
      el('div', { class: 'enunciado', html: ex.enunciado }),
      entrada.elemento,
      el('div', { class: 'solucao' }, el('h3', { text: t('Solução') }), el('div', { html: gabaritoHtml(ex) }), el('div', { html: ex.explicacao })));
    container.replaceChildren(secao);
    AC.ui.prepararConteudo(secao);
    return { certo };
  }

  AC.ui.exercicio = { montar, montarProva, montarRevisao, gabaritoHtml };
})(globalThis.AC = globalThis.AC || {});
