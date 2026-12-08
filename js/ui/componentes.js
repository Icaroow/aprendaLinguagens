/*
 * componentes.js — peças de interface reutilizadas pelas telas: criação de
 * elementos, lâmpadas de progresso, diálogo de confirmação, avisos rápidos e
 * as definições do glossário que aparecem sobre os termos.
 */
(function (AC) {
  'use strict';
  const t = (chave, params) => AC.i18n.t(chave, params);

  /**
   * Cria um elemento. Atributos especiais: class, text, html, on (eventos),
   * dataset. Os demais viram atributos HTML. Filhos podem ser nós ou textos.
   */
  function el(tag, atributos, ...filhos) {
    const no = document.createElement(tag);
    Object.entries(atributos || {}).forEach(([k, v]) => {
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') no.className = v;
      else if (k === 'text') no.textContent = v;
      else if (k === 'html') no.innerHTML = v;
      else if (k === 'on') Object.entries(v).forEach(([evento, fn]) => no.addEventListener(evento, fn));
      else if (k === 'dataset') Object.assign(no.dataset, v);
      else if (v === true) no.setAttribute(k, '');
      else no.setAttribute(k, v);
    });
    filhos.flat().forEach((f) => {
      if (f === null || f === undefined || f === false) return;
      no.appendChild(typeof f === 'string' || typeof f === 'number' ? document.createTextNode(String(f)) : f);
    });
    return no;
  }

  /** Lâmpadas acesas/apagadas. "grupos" separa as lâmpadas em blocos (uma aula por bloco). */
  function lampadas(estados, rotulo, grupos) {
    const blocos = grupos || [estados];
    return el('span', { class: 'lampadas', role: 'img', 'aria-label': rotulo },
      blocos.map((g) => el('span', { class: 'lampadas-grupo' },
        g.map((acesa) => el('span', { class: acesa ? 'lampada acesa' : 'lampada' })))));
  }

  /** Etiqueta de situação. estado: concluido, concluida, andamento, disponivel, producao ou naoIniciada. */
  function etiquetaSituacao(estado) {
    const tipos = {
      concluido: ['etiqueta etiqueta-concluido', () => t('Concluído')],
      concluida: ['etiqueta etiqueta-concluido', () => t('Concluída')],
      andamento: ['etiqueta etiqueta-andamento', () => t('Em andamento')],
      disponivel: ['etiqueta', () => t('Disponível')],
      producao: ['etiqueta etiqueta-producao', () => t('Em produção')],
      naoIniciada: ['etiqueta', () => t('Não iniciada')],
      planejado: ['etiqueta etiqueta-producao', () => t('Planejado')],
    };
    const [classe, rotulo] = tipos[estado] || ['etiqueta', () => estado];
    return el('span', { class: classe, text: rotulo() });
  }

  function medidor(fracao, rotulo) {
    const pct = Math.max(0, Math.min(100, Math.round(fracao * 100)));
    return el('div', { class: 'medidor', role: 'img', 'aria-label': rotulo }, el('span', { style: `width:${pct}%` }));
  }

  /** Dificuldade de 1 a 5. Na trilha Elixir, cada nível tem nome (Compreensão, Aplicação...), mostrado ao lado. */
  function dificuldade(n, trilha) {
    const bolinhas = [1, 2, 3, 4, 5].map((i) => el('i', { class: i <= n ? 'on' : '' }));
    const nivel = AC.trilhas ? AC.trilhas.nomeNivel(trilha, n) : null;
    const texto = nivel ? t('Nível {n} de 5: {nome}', { n, nome: nivel }) : t('Dificuldade {n} de 5', { n });
    return el('span', { class: 'dificuldade', title: texto },
      el('span', { class: 'visualmente-oculto', text: texto }), el('span', { 'aria-hidden': 'true' }, bolinhas),
      nivel ? el('span', { class: 'nivel-nome', 'aria-hidden': 'true', text: nivel }) : null);
  }

  /** Selo com o nome da trilha (Linguagem C ou Elixir), na cor de cada uma. */
  function seloTrilha(trilha) {
    if (!trilha) return null;
    return el('span', { class: `selo-trilha selo-${trilha.id}`, text: trilha.nome() });
  }

  function migalhas(itens) {
    return el('nav', { class: 'migalhas', 'aria-label': t('Você está em') },
      el('ol', null, itens.map((i, k) => el('li', null,
        i.href && k < itens.length - 1 ? el('a', { href: i.href, text: i.texto }) : el('span', { 'aria-current': 'page', text: i.texto })))));
  }

  /* ---------- Diálogo de confirmação (substitui o confirm(), que a página publicada não permite) ---------- */

  function dialogo({ titulo, mensagem, confirmar, cancelar, perigo }) {
    return new Promise((resolver) => {
      const caixa = el('dialog', { class: 'dialogo', 'aria-labelledby': 'dialogo-titulo' },
        el('h2', { id: 'dialogo-titulo', text: titulo }),
        el('div', { html: mensagem }),
        el('div', { class: 'botoes' },
          el('button', { type: 'button', class: 'botao', 'data-acao': 'cancelar', text: cancelar || t('Cancelar') }),
          el('button', { type: 'button', class: perigo ? 'botao botao-perigo' : 'botao botao-primario', 'data-acao': 'confirmar', text: confirmar || t('Confirmar') })));
      const anterior = document.activeElement;
      function fechar(resposta) {
        caixa.close();
        caixa.remove();
        if (anterior && anterior.focus) anterior.focus();
        resolver(resposta);
      }
      caixa.addEventListener('click', (e) => {
        const acao = e.target.getAttribute && e.target.getAttribute('data-acao');
        if (acao) fechar(acao === 'confirmar');
      });
      caixa.addEventListener('cancel', (e) => { e.preventDefault(); fechar(false); });
      document.body.appendChild(caixa);
      caixa.showModal();
      caixa.querySelector('[data-acao="cancelar"]').focus();
    });
  }

  /* ---------- Avisos rápidos ---------- */

  function aviso(texto, opcoes) {
    const zona = document.getElementById('avisos');
    if (!zona) return;
    const item = el('div', { class: 'aviso-toast', role: 'status' },
      (opcoes && opcoes.lampada) ? el('span', { class: 'lampada acesa', 'aria-hidden': 'true' }) : null,
      el('span', { text: texto }));
    zona.appendChild(item);
    setTimeout(() => item.remove(), (opcoes && opcoes.duracao) || 5000);
  }

  /* ---------- Termos do glossário ---------- */

  let dica = null;
  let termoAtivo = null;
  let fixado = false;

  function garantirDica() {
    if (dica) return dica;
    dica = el('div', { class: 'dica-termo', id: 'dica-termo', role: 'tooltip', hidden: true });
    document.body.appendChild(dica);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') esconderDica(); });
    document.addEventListener('click', (e) => {
      if (fixado && termoAtivo && !termoAtivo.contains(e.target) && !dica.contains(e.target)) esconderDica();
    });
    window.addEventListener('hashchange', esconderDica);
    return dica;
  }

  function mostrarDica(botao) {
    const g = AC.conteudo.glossario[botao.dataset.termo];
    if (!g) return;
    const caixa = garantirDica();
    if (termoAtivo && termoAtivo !== botao) {
      termoAtivo.setAttribute('aria-expanded', 'false');
      termoAtivo.removeAttribute('aria-describedby');
    }
    termoAtivo = botao;
    caixa.replaceChildren(el('strong', { text: g.termo }), el('span', { text: g.definicao }));
    caixa.hidden = false;
    botao.setAttribute('aria-expanded', 'true');
    botao.setAttribute('aria-describedby', 'dica-termo');
    const r = botao.getBoundingClientRect();
    const largura = Math.min(320, window.innerWidth - 24);
    caixa.style.maxWidth = `${largura}px`;
    const esquerda = Math.max(12, Math.min(r.left + window.scrollX, window.scrollX + window.innerWidth - largura - 12));
    caixa.style.left = `${esquerda}px`;
    caixa.style.top = `${r.bottom + window.scrollY + 8}px`;
  }

  function esconderDica() {
    if (!dica) return;
    dica.hidden = true;
    fixado = false;
    if (termoAtivo) {
      termoAtivo.setAttribute('aria-expanded', 'false');
      termoAtivo.removeAttribute('aria-describedby');
    }
    termoAtivo = null;
  }

  /** Transforma os <span class="termo"> do conteúdo em botões com definição. */
  function hidratarTermos(raiz) {
    raiz.querySelectorAll('span.termo[data-termo]').forEach((span) => {
      const botao = el('button', { type: 'button', class: 'termo', 'aria-expanded': 'false', dataset: { termo: span.dataset.termo } });
      botao.innerHTML = span.innerHTML;
      botao.addEventListener('mouseenter', () => { if (!fixado) mostrarDica(botao); });
      botao.addEventListener('mouseleave', () => { if (!fixado) esconderDica(); });
      botao.addEventListener('focus', () => { if (!fixado) mostrarDica(botao); });
      botao.addEventListener('blur', () => { if (!fixado) esconderDica(); });
      botao.addEventListener('click', (e) => {
        e.stopPropagation();
        if (fixado && termoAtivo === botao) { esconderDica(); return; }
        mostrarDica(botao);
        fixado = true;
      });
      span.replaceWith(botao);
    });
  }

  /**
   * Prepara um trecho de conteúdo recém-inserido: termos do glossário viram
   * botões e tabelas largas ganham foco pelo teclado (para rolar com as setas).
   */
  function prepararConteudo(raiz) {
    hidratarTermos(raiz);
    raiz.querySelectorAll('.tabela-rolavel').forEach((caixa) => {
      if (caixa.hasAttribute('tabindex')) return;
      const legenda = caixa.querySelector('caption');
      caixa.setAttribute('tabindex', '0');
      caixa.setAttribute('role', 'region');
      caixa.setAttribute('aria-label', legenda ? legenda.textContent.trim() : t('Tabela'));
    });
  }

  /** Rola até um elemento e leva o foco a ele (usado no índice das aulas). */
  function focarElemento(alvo) {
    if (!alvo) return;
    if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
    alvo.scrollIntoView({ block: 'start' });
    alvo.focus({ preventScroll: true });
  }

  AC.ui = { el, lampadas, etiquetaSituacao, medidor, dificuldade, seloTrilha, migalhas, dialogo, aviso, hidratarTermos, prepararConteudo, esconderDica, focarElemento };
})(globalThis.AC = globalThis.AC || {});
