/*
 * passos.js — transforma uma lista de passos (gerada por AC.h.passos no
 * conteúdo) em uma execução que se percorre com Anterior e Próximo.
 *
 * Sem JavaScript, a lista aparece inteira. Com ele, aparece um passo por vez,
 * com lâmpadas que acendem até o passo atual e um botão para ver todos.
 */
(function (AC) {
  'use strict';
  const { el, lampadas } = AC.ui;
  const t = (chave, params) => AC.i18n.t(chave, params);

  function montar(figura) {
    if (figura.dataset.montado) return;
    figura.dataset.montado = 'sim';
    const itens = [...figura.querySelectorAll('.passos-lista > li')];
    if (itens.length < 2) return;
    const total = itens.length;
    let atual = 0;
    let todos = false;

    const situacao = el('p', { class: 'passos-situacao', 'aria-live': 'polite' });
    const zonaLampadas = el('span', { class: 'passos-lampadas' });
    const bAnterior = el('button', { type: 'button', class: 'botao', text: t('Passo anterior') });
    const bProximo = el('button', { type: 'button', class: 'botao botao-primario', text: t('Próximo passo') });
    const bReiniciar = el('button', { type: 'button', class: 'botao botao-discreto', text: t('Do início') });
    const bTodos = el('button', { type: 'button', class: 'botao botao-discreto', 'aria-pressed': 'false', text: t('Ver todos os passos') });

    function desenhar() {
      itens.forEach((li, i) => {
        li.hidden = !todos && i !== atual;
        li.classList.toggle('passo-atual', !todos && i === atual);
      });
      situacao.textContent = todos ? t('Todos os {n} passos.', { n: total }) : t('Passo {n} de {total}.', { n: atual + 1, total });
      zonaLampadas.replaceChildren(lampadas(itens.map((_, i) => todos || i <= atual), t('Passo {n} de {total}.', { n: atual + 1, total })));
      bAnterior.disabled = todos || atual === 0;
      bProximo.disabled = todos || atual === total - 1;
      bReiniciar.hidden = todos || atual === 0;
      bTodos.setAttribute('aria-pressed', todos ? 'true' : 'false');
      bTodos.textContent = todos ? t('Ver um passo por vez') : t('Ver todos os passos');
    }

    bAnterior.addEventListener('click', () => { if (atual > 0) { atual--; desenhar(); } });
    bProximo.addEventListener('click', () => {
      if (atual < total - 1) { atual++; desenhar(); }
      if (atual === total - 1) bAnterior.focus();
    });
    bReiniciar.addEventListener('click', () => { atual = 0; desenhar(); bProximo.focus(); });
    bTodos.addEventListener('click', () => { todos = !todos; desenhar(); });

    figura.classList.add('passos-ativo');
    figura.appendChild(el('div', { class: 'passos-controles' },
      el('div', { class: 'passos-estado' }, zonaLampadas, situacao),
      el('div', { class: 'botoes' }, bAnterior, bProximo, bReiniciar, bTodos)));
    desenhar();
  }

  /** Monta todos os passo a passo dentro de um trecho de conteúdo. */
  function montarTodos(raiz) {
    raiz.querySelectorAll('[data-widget="passos"]').forEach(montar);
  }

  AC.ui.passos = { montar, montarTodos };
})(globalThis.AC = globalThis.AC || {});
