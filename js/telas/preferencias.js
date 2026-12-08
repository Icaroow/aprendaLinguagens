/* Preferências: nome, idioma, tema, tamanho do texto, onde os dados ficam, cópia de segurança e restauração. */
(function (AC) {
  'use strict';
  const { el, dialogo, aviso } = AC.ui;
  const loja = AC.armazenamento;
  const t = (chave, params) => AC.i18n.t(chave, params);

  function grupoRadios(nome, legenda, opcoes, atual, aoMudar) {
    return el('fieldset', { class: 'campo', style: 'border:0;padding:0' },
      el('legend', { class: 'rotulo', text: legenda }),
      el('div', { class: 'escolhas' }, opcoes.map(([valor, rotulo, lang]) => {
        const input = el('input', { type: 'radio', name: nome, value: String(valor), checked: String(atual) === String(valor) });
        input.addEventListener('change', () => aoMudar(valor));
        return el('label', { lang: lang || null }, input, rotulo);
      })));
  }

  function descricaoSalvamento() {
    const s = loja.situacao();
    const local = s.local
      ? t('Seu progresso está salvo neste navegador.')
      : t('Este navegador bloqueou o armazenamento local: o progresso só dura enquanto a página estiver aberta. Faça uma cópia antes de fechar.');
    const nuvem = {
      ativa: () => t('Ele também está salvo na sua conta Claude, de forma privada: só você vê, e ele acompanha você em outros aparelhos.'),
      conectando: () => t('Conectando à sua conta Claude...'),
      erro: () => s.mensagem,
      inativa: () => t('Abrindo a plataforma direto do arquivo, os dados ficam só neste navegador. Limpar os dados do navegador apaga o progresso, então faça cópias de vez em quando.'),
    }[s.nuvem];
    return `${local} ${nuvem ? nuvem() : ''}`;
  }

  async function baixar(texto, nome) {
    const claude = globalThis.claude;
    if (claude && typeof claude.use === 'function') {
      const downloads = await claude.use('downloads');
      if (!downloads) return 'indisponivel';
      try {
        await downloads.save({ filename: nome, data: texto });
        return 'salvo';
      } catch (e) {
        return e && e.code === 'declined' ? 'recusado' : 'indisponivel';
      }
    }
    const url = URL.createObjectURL(new Blob([texto], { type: 'application/json' }));
    const a = el('a', { href: url, download: nome });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return 'salvo';
  }

  function render(main) {
    const estado = loja.estado;

    // Nome
    const campoNome = el('input', { type: 'text', id: 'pref-nome', maxlength: '40', value: estado.perfil ? estado.perfil.nome : '' });
    const formNome = el('form', { novalidate: true },
      el('div', { class: 'campo' }, el('label', { for: 'pref-nome', text: t('Seu nome') }), campoNome),
      el('button', { type: 'submit', class: 'botao', text: t('Salvar nome') }));
    formNome.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = campoNome.value.trim();
      if (!nome) { aviso(t('Escreva um nome antes de salvar.')); return; }
      loja.alterar((est) => { est.perfil = Object.assign({}, est.perfil, { nome }); }, { silencioso: true });
      aviso(t('Nome salvo.'));
    });

    // Idioma e aparência
    const idiomas = Object.values(AC.i18n.IDIOMAS).map((i) => [i.codigo, i.nome, i.html]);
    const idioma = grupoRadios('pref-idioma', t('Idioma'), idiomas, AC.i18n.idioma, (v) => AC.app.mudarIdioma(v));
    const tema = grupoRadios('pref-tema', t('Tema'), [['auto', t('Igual ao sistema')], ['claro', t('Claro')], ['escuro', t('Escuro')]], estado.preferencias.tema, (v) => {
      loja.alterar((est) => { est.preferencias.tema = v; }, { silencioso: true });
      AC.app.aplicarPreferencias();
    });
    const escala = grupoRadios('pref-escala', t('Tamanho do texto'), [[1, t('Normal')], [1.125, t('Grande')], [1.25, t('Maior')]], estado.preferencias.escala, (v) => {
      loja.alterar((est) => { est.preferencias.escala = v; }, { silencioso: true });
      AC.app.aplicarPreferencias();
    });

    // Cópia de segurança
    const situacao = el('p', { text: descricaoSalvamento() });
    const textoCopia = el('textarea', { id: 'texto-copia', readonly: true, hidden: true, 'aria-label': t('Texto da cópia') });
    const retornoCopia = el('p', { class: 'texto-secundario', 'aria-live': 'polite' });
    const nomeArquivo = t('aprenda-c-copia-{dia}.json', { dia: AC.util.diaLocal() });

    const bBaixar = el('button', { type: 'button', class: 'botao', text: t('Baixar arquivo da cópia') });
    bBaixar.addEventListener('click', async () => {
      const r = await baixar(loja.exportar(), nomeArquivo);
      if (r === 'salvo') retornoCopia.textContent = t('Cópia salva como {arquivo}.', { arquivo: nomeArquivo });
      else if (r === 'recusado') retornoCopia.textContent = t('O download foi cancelado.');
      else {
        retornoCopia.textContent = t('Este ambiente não permite baixar arquivos. Use "Copiar o texto da cópia" e cole num arquivo .json.');
        bBaixar.hidden = true;
      }
    });
    const bCopiar = el('button', { type: 'button', class: 'botao', text: t('Copiar o texto da cópia') });
    bCopiar.addEventListener('click', async () => {
      const texto = loja.exportar();
      try {
        await navigator.clipboard.writeText(texto);
        retornoCopia.textContent = t('Texto copiado. Cole num arquivo de texto e salve com a extensão .json.');
      } catch (e) {
        textoCopia.value = texto;
        textoCopia.hidden = false;
        textoCopia.focus();
        textoCopia.select();
        retornoCopia.textContent = t('Não foi possível copiar automaticamente. O texto está selecionado na caixa abaixo: copie-o manualmente.');
      }
    });

    // Restauração
    const arquivo = el('input', { type: 'file', id: 'arquivo-copia', accept: '.json,application/json' });
    const colado = el('textarea', { id: 'texto-restaurar', placeholder: t('Ou cole aqui o texto de uma cópia') });
    const erroRestaurar = el('p', { class: 'erro-campo', 'aria-live': 'polite' });
    const bRestaurar = el('button', { type: 'button', class: 'botao', text: t('Restaurar esta cópia') });
    bRestaurar.addEventListener('click', async () => {
      erroRestaurar.textContent = '';
      let texto = colado.value.trim();
      if (!texto && arquivo.files && arquivo.files[0]) texto = await arquivo.files[0].text();
      if (!texto) { erroRestaurar.textContent = t('Escolha um arquivo ou cole o texto de uma cópia.'); return; }
      const ok = await dialogo({
        titulo: t('Substituir o progresso atual?'),
        mensagem: `<p>${t('Todo o progresso atual será trocado pelo da cópia. Se quiser guardar o atual, faça uma cópia dele antes.')}</p>`,
        cancelar: t('Cancelar'),
        confirmar: t('Substituir'),
        perigo: true,
      });
      if (!ok) return;
      try {
        loja.importar(texto);
        AC.app.aplicarPreferencias();
        aviso(t('Cópia restaurada.'));
        AC.app.irPara('painel');
      } catch (e) {
        erroRestaurar.textContent = e.message;
      }
    });

    // Apagar tudo
    const bApagar = el('button', { type: 'button', class: 'botao botao-perigo', text: t('Apagar todo o progresso') });
    bApagar.addEventListener('click', async () => {
      const ok = await dialogo({
        titulo: t('Apagar todo o progresso?'),
        mensagem: `<p>${t('Exercícios, avaliações, anotações e conquistas serão apagados deste navegador e da sua conta. Não há como desfazer.')}</p>`,
        cancelar: t('Manter meu progresso'),
        confirmar: t('Apagar tudo'),
        perigo: true,
      });
      if (!ok) return;
      loja.apagarTudo();
      AC.app.aplicarPreferencias();
      AC.app.irPara('boas-vindas');
    });

    main.replaceChildren(el('div', { class: 'tela tela-estreita' },
      el('div', { class: 'cabecalho-tela' }, el('h1', { tabindex: '-1', text: t('Preferências') })),
      el('section', { class: 'painel', 'aria-labelledby': 'p-perfil' }, el('h2', { id: 'p-perfil', text: t('Perfil') }), formNome),
      el('section', { class: 'painel', 'aria-labelledby': 'p-aparencia' }, el('h2', { id: 'p-aparencia', text: t('Aparência') }), idioma, tema, escala),
      el('section', { class: 'painel', 'aria-labelledby': 'p-dados' },
        el('h2', { id: 'p-dados', text: t('Seus dados') }),
        situacao,
        el('h3', { text: t('Fazer uma cópia') }),
        el('p', { class: 'texto-secundario', text: t('Um arquivo com todo o seu progresso, para guardar ou levar para outro navegador.') }),
        el('div', { class: 'botoes' }, bBaixar, bCopiar),
        retornoCopia,
        textoCopia,
        el('h3', { text: t('Restaurar uma cópia') }),
        el('div', { class: 'campo' }, el('label', { for: 'arquivo-copia', text: t('Arquivo da cópia') }), arquivo),
        el('div', { class: 'campo' }, el('label', { for: 'texto-restaurar', text: t('Texto da cópia') }), colado),
        erroRestaurar,
        el('div', { class: 'botoes' }, bRestaurar),
        el('h3', { text: t('Começar do zero') }),
        el('div', { class: 'botoes' }, bApagar))));
    return { titulo: t('Preferências') };
  }

  AC.telas = AC.telas || {};
  AC.telas.preferencias = { render };
})(globalThis.AC = globalThis.AC || {});
