/* Tela de boas-vindas: cria o perfil local na primeira visita. */
(function (AC) {
  'use strict';
  const { el } = AC.ui;
  const t = (chave, params) => AC.i18n.t(chave, params);

  function render(main) {
    const campo = el('input', { type: 'text', id: 'nome-perfil', maxlength: '40', autocomplete: 'given-name', required: true });
    const erro = el('p', { class: 'erro-campo', id: 'nome-erro', 'aria-live': 'polite' });
    const form = el('form', { novalidate: true },
      el('div', { class: 'campo' },
        el('label', { for: 'nome-perfil', text: t('Como você quer ser chamado?') }),
        campo,
        el('p', { class: 'ajuda', text: t('O nome aparece só para você, no painel.') }),
        erro),
      el('button', { type: 'submit', class: 'botao botao-primario', text: t('Começar') }));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = campo.value.trim();
      if (!nome) {
        erro.textContent = t('Escreva um nome para continuar.');
        campo.setAttribute('aria-invalid', 'true');
        campo.setAttribute('aria-describedby', 'nome-erro');
        campo.focus();
        return;
      }
      AC.armazenamento.alterar((est) => {
        est.perfil = { nome, criadoEm: new Date().toISOString() };
        if (!est.preferencias.idioma) est.preferencias.idioma = AC.i18n.idioma;
      });
      AC.app.irPara('painel');
    });

    main.replaceChildren(el('section', { class: 'tela tela-estreita' },
      el('div', { class: 'cabecalho-tela' },
        el('p', { class: 'sobretitulo', text: t('Plataforma pessoal de estudos') }),
        el('h1', { text: t('Aprenda C, do zero'), tabindex: '-1' }),
        el('p', { class: 'linha-fina', text: t('Duas trilhas que começam em "o que é um programa?": a linguagem C, em quinze módulos, e Elixir, em vinte e um. Você avança mostrando que aprendeu: cada aula termina em exercícios, e cada módulo, em um desafio e uma avaliação.') })),
      el('div', { class: 'painel' }, form),
      el('p', { class: 'texto-secundario', text: t('Seu progresso fica guardado neste navegador e, quando a plataforma é aberta pelo claude.ai, também na sua conta. Nada é enviado para outros sites.') }),
      el('p', { class: 'texto-secundario' }, t('Prefere outro idioma?'), ' ', el('a', { href: '#idiomas', text: t('Escolha o idioma') }))));
    return { titulo: t('Boas-vindas') };
  }

  AC.telas = AC.telas || {};
  AC.telas['boas-vindas'] = { render };
})(globalThis.AC = globalThis.AC || {});
