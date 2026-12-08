/*
 * app.js — inicialização, rotas, idioma, tema, menu no celular e contagem do tempo de estudo.
 *
 * Rotas usam o "#" do endereço com nomes simples (letras, números e hífens),
 * por exemplo #painel, #modulo-m01, #aula-m01-a03, #avaliacao-m01, #elixir,
 * #aula-ex00-a02, #idiomas.
 */
(function (AC) {
  'use strict';

  const ROTAS_SIMPLES = ['painel', 'curriculo', 'elixir', 'glossario', 'busca', 'historico', 'idiomas', 'preferencias', 'boas-vindas'];
  const ROTAS_COM_PARAMETRO = ['modulo', 'aula', 'avaliacao', 'desafio'];
  const t = (chave, params) => AC.i18n.t(chave, params);

  const main = () => document.getElementById('conteudo');
  let telaAtual = null;
  let primeiraRenderizacao = true;

  function lerRota() {
    const hash = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    if (ROTAS_SIMPLES.includes(hash)) return { nome: hash, param: null };
    for (const nome of ROTAS_COM_PARAMETRO) {
      if (hash.startsWith(`${nome}-`)) return { nome, param: hash.slice(nome.length + 1) };
    }
    return { nome: 'painel', param: null };
  }

  function irPara(rota) {
    if (location.hash === `#${rota}`) renderizar();
    else location.hash = rota;
  }

  /** Aba do menu que fica marcada: telas de módulo, aula, avaliação e desafio pertencem à aba da sua trilha. */
  function abaDaRota(nome, param) {
    if (['modulo', 'avaliacao', 'desafio'].includes(nome)) {
      const trilha = AC.trilhas.doModulo(param);
      return trilha ? trilha.rota : 'curriculo';
    }
    if (nome === 'aula') {
      const trilha = AC.trilhas.daAula(param);
      return trilha ? trilha.rota : 'curriculo';
    }
    return nome;
  }

  function marcarNavegacao(nome, param) {
    const grupo = abaDaRota(nome, param);
    document.querySelectorAll('.navegacao a[data-rota]').forEach((a) => {
      if (a.dataset.rota === grupo) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function renderizar() {
    let { nome, param } = lerRota();
    const temPerfil = !!AC.armazenamento.estado.perfil;
    // Sem perfil, só a escolha de idioma fica acessível além das boas-vindas.
    if (!temPerfil && nome !== 'idiomas') nome = 'boas-vindas';
    else if (temPerfil && nome === 'boas-vindas') nome = 'painel';

    if (telaAtual && telaAtual.limpar) {
      try { telaAtual.limpar(); } catch (e) { console.error(e); }
    }
    AC.ui.esconderDica();
    fecharMenu();

    const tela = AC.telas[nome];
    let resultado;
    try {
      resultado = tela.render(main(), param) || {};
    } catch (erro) {
      console.error(erro);
      main().replaceChildren(AC.ui.el('div', { class: 'tela tela-estreita' },
        AC.ui.el('h1', { tabindex: '-1', text: t('Algo deu errado nesta tela') }),
        AC.ui.el('p', { text: t('Seu progresso continua salvo. Volte ao painel e tente de novo; se o problema se repetir, anote o que você fez antes do erro.') }),
        AC.ui.el('a', { class: 'botao', href: '#painel', text: t('Voltar ao painel') })));
      resultado = { titulo: t('Erro') };
    }
    telaAtual = resultado;
    document.title = `${resultado.titulo || t('Aprenda C')} | ${t('Aprenda C')}`;
    marcarNavegacao(nome, param);

    if (!primeiraRenderizacao) {
      window.scrollTo(0, 0);
      const alvo = resultado.focar || main().querySelector('h1');
      if (alvo) alvo.focus({ preventScroll: true });
    }
    primeiraRenderizacao = false;
  }

  /* ---------- Idioma ---------- */

  /** Traduz o que está fixo no index.html (menu, links, rótulos acessíveis) e marca o idioma da página. */
  function aplicarIdiomaNaPagina() {
    const info = AC.i18n.IDIOMAS[AC.i18n.idioma];
    document.documentElement.lang = info.html;
    document.querySelectorAll('[data-i18n]').forEach((no) => { no.textContent = t(no.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach((no) => { no.setAttribute('aria-label', t(no.dataset.i18nAria)); });
    document.querySelectorAll('.seletor-idioma button[data-idioma]').forEach((b) => {
      b.setAttribute('aria-pressed', b.dataset.idioma === AC.i18n.idioma ? 'true' : 'false');
    });
    aplicarPreferencias();
    atualizarSituacao();
  }

  function mudarIdioma(codigo) {
    if (!AC.i18n.IDIOMAS[codigo]) return;
    AC.armazenamento.alterar((e) => { e.preferencias.idioma = codigo; }, { silencioso: true });
    AC.i18n.definir(codigo);
    aplicarIdiomaNaPagina();
    renderizar();
    // Avisos ainda na tela foram escritos no idioma anterior.
    document.querySelectorAll('#avisos .aviso-toast').forEach((n) => n.remove());
    AC.ui.aviso(t('Idioma: {nome}.', { nome: AC.i18n.IDIOMAS[codigo].nome }));
  }

  /* ---------- Tema e tamanho do texto ---------- */

  const consultaEscuro = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function temaEfetivo() {
    const pref = AC.armazenamento.estado.preferencias.tema;
    if (pref === 'claro' || pref === 'escuro') return pref;
    return consultaEscuro && consultaEscuro.matches ? 'escuro' : 'claro';
  }

  function aplicarPreferencias() {
    const tema = temaEfetivo();
    document.documentElement.setAttribute('data-tema', tema);
    document.documentElement.style.setProperty('--escala', AC.armazenamento.estado.preferencias.escala || 1);
    const botao = document.getElementById('botao-tema');
    if (botao) botao.textContent = tema === 'escuro' ? t('Usar tema claro') : t('Usar tema escuro');
  }

  /* ---------- Menu no celular ---------- */

  function fecharMenu() {
    const nav = document.getElementById('navegacao');
    const botao = document.getElementById('botao-menu');
    if (nav) nav.classList.remove('aberta');
    if (botao) botao.setAttribute('aria-expanded', 'false');
  }

  /* ---------- Situação do salvamento ---------- */

  function atualizarSituacao() {
    const zona = document.getElementById('situacao-salvamento');
    if (!zona) return;
    const s = AC.armazenamento.situacao();
    let texto;
    if (!s.local && s.nuvem !== 'ativa') texto = t('Armazenamento bloqueado: faça uma cópia em Preferências antes de fechar.');
    else if (s.nuvem === 'ativa') texto = t('Progresso salvo na sua conta Claude.');
    else if (s.nuvem === 'conectando') texto = t('Conectando à sua conta Claude...');
    else if (s.nuvem === 'erro') texto = t('Progresso salvo neste navegador. A conta Claude não respondeu.');
    else texto = t('Progresso salvo neste navegador.');
    if (zona.textContent !== texto) zona.textContent = texto;
  }

  /* ---------- Tempo de estudo ---------- */

  const INTERVALO = 15000;
  let ultimaAtividade = Date.now();

  function registrarAtividade() { ultimaAtividade = Date.now(); }

  function contarTempo() {
    if (!AC.armazenamento.estado.perfil) return;
    if (document.visibilityState !== 'visible') return;
    if (Date.now() - ultimaAtividade > 60000) return;
    AC.progresso.registrarTempo(INTERVALO, AC.app.aulaAtual);
  }

  /* ---------- Inicialização ---------- */

  function iniciar() {
    const estado = AC.armazenamento.iniciar();
    AC.i18n.definir(estado.preferencias.idioma || AC.i18n.idiomaDoNavegador());
    aplicarIdiomaNaPagina();

    document.getElementById('botao-menu').addEventListener('click', () => {
      const nav = document.getElementById('navegacao');
      const aberto = nav.classList.toggle('aberta');
      document.getElementById('botao-menu').setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
    document.getElementById('botao-tema').addEventListener('click', () => {
      const novo = temaEfetivo() === 'escuro' ? 'claro' : 'escuro';
      AC.armazenamento.alterar((e) => { e.preferencias.tema = novo; }, { silencioso: true });
      aplicarPreferencias();
    });
    document.querySelectorAll('.seletor-idioma button[data-idioma]').forEach((b) => {
      b.addEventListener('click', () => { if (b.dataset.idioma !== AC.i18n.idioma) mudarIdioma(b.dataset.idioma); });
    });
    document.getElementById('pular-link').addEventListener('click', (e) => {
      e.preventDefault();
      const alvo = main().querySelector('h1') || main();
      alvo.focus();
    });
    if (consultaEscuro && consultaEscuro.addEventListener) {
      consultaEscuro.addEventListener('change', () => { if (AC.armazenamento.estado.preferencias.tema === 'auto') aplicarPreferencias(); });
    }

    window.addEventListener('hashchange', renderizar);
    AC.armazenamento.ouvir((est, origem) => {
      atualizarSituacao();
      if (origem === 'nuvem' || origem === 'importacao') {
        if (est.preferencias.idioma && est.preferencias.idioma !== AC.i18n.idioma) AC.i18n.definir(est.preferencias.idioma);
        aplicarIdiomaNaPagina();
        renderizar();
        if (origem === 'nuvem') AC.ui.aviso(t('Progresso carregado da sua conta Claude.'));
      }
    });

    ['pointerdown', 'keydown', 'scroll', 'touchstart', 'wheel'].forEach((ev) => window.addEventListener(ev, registrarAtividade, { passive: true }));
    setInterval(contarTempo, INTERVALO);

    renderizar();
    atualizarSituacao();
    AC.armazenamento.conectarNuvem().finally(atualizarSituacao);
  }

  AC.app = { iniciar, irPara, renderizar, aplicarPreferencias, mudarIdioma, aulaAtual: null };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})(globalThis.AC = globalThis.AC || {});
