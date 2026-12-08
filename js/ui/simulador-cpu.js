/*
 * simulador-cpu.js — interface do computador de brinquedo (núcleo em js/nucleo/cpu.js).
 * Mostra registradores, memória, saída e a explicação de cada fase.
 */
(function (AC) {
  'use strict';

  const { el } = AC.ui;
  const cpu = AC.cpu;
  const t = (chave, params) => AC.i18n.t(chave, params);
  const FASES = [['buscar', () => t('Busca')], ['decodificar', () => t('Decodificação')], ['executar', () => t('Execução')]];
  const NOMES = {
    somar: () => t('Somar dois números'),
    contagem: () => t('Contagem regressiva'),
    desafio: () => t('Programa do desafio'),
  };
  const DESCRICOES = {
    somar: () => t('Lê dois números da memória, soma, guarda o resultado e o mostra.'),
    contagem: () => t('Mostra 3, 2 e 1, repetindo instruções com um salto.'),
    desafio: () => t('O programa do desafio do Módulo 1.'),
  };

  function bits(valor) {
    if (!Number.isInteger(valor) || valor < 0 || valor > 255) {
      return el('span', { class: 'texto-secundario', text: t('fora de 0 a 255') });
    }
    const estados = [];
    for (let b = 7; b >= 0; b--) estados.push(((valor >> b) & 1) === 1);
    return AC.ui.lampadas(estados, t('{valor} em binário: {bits}', { valor, bits: valor.toString(2).padStart(8, '0') }));
  }

  /**
   * Monta o simulador. opcoes.programas: lista de nomes de programas que o
   * seletor oferece (o primeiro começa carregado).
   */
  function montar(container, opcoes) {
    const nomes = (opcoes.programas || ['somar']).filter((n) => cpu.PROGRAMAS[n]);
    let estado = cpu.criarEstado(nomes[0]);
    let ultimaFase = null;
    const idBase = `sim-${Math.random().toString(36).slice(2, 8)}`;

    const seletor = el('select', { id: `${idBase}-programa` }, nomes.map((n) => el('option', { value: n, text: NOMES[n]() })));
    const descricao = el('p', { class: 'texto-secundario', style: 'margin:0' });
    const regs = el('div', { class: 'sim-regs' });
    const faixaFases = el('div', { class: 'sim-fase', 'aria-label': t('Fase executada por último') });
    const memoria = el('ul', { class: 'sim-memoria', 'aria-label': t('Memória') });
    const saida = el('output', { 'aria-label': t('Saída do programa') });
    const mensagem = el('p', { class: 'sim-mensagem', 'aria-live': 'polite' });

    const bFase = el('button', { type: 'button', class: 'botao botao-primario', text: t('Próxima fase') });
    const bInstrucao = el('button', { type: 'button', class: 'botao', text: t('Próxima instrução') });
    const bTudo = el('button', { type: 'button', class: 'botao', text: t('Executar até o fim') });
    const bReiniciar = el('button', { type: 'button', class: 'botao botao-discreto', text: t('Reiniciar') });

    const raiz = el('div', { class: 'simulador', role: 'group', 'aria-label': t('Simulador de CPU') },
      el('div', { class: 'sim-topo' },
        nomes.length > 1 ? el('label', { for: `${idBase}-programa` }, t('Programa'), seletor) : el('p', { style: 'margin:0;font-weight:600', text: NOMES[nomes[0]]() }),
        descricao),
      el('div', { class: 'sim-corpo' },
        el('div', { class: 'sim-bloco' }, el('h4', { text: 'CPU' }), regs, faixaFases),
        el('div', { class: 'sim-bloco' }, el('h4', { text: t('Memória RAM (16 endereços)') }), memoria)),
      el('div', { class: 'sim-saida' }, el('span', { text: t('Saída') }), saida),
      mensagem,
      el('div', { class: 'botoes sim-controles' }, bFase, bInstrucao, bTudo, bReiniciar),
      el('p', { class: 'sim-legenda', text: t('A célula com a barra colorida é a que o PC aponta. Contornos coloridos marcam o que acabou de mudar. As lâmpadas mostram A e B em binário, assunto do Módulo 8.') }));

    function reg(nome, valor, extra, mudou) {
      return el('div', { class: 'sim-reg' + (mudou ? ' mudou' : '') },
        el('span', { class: 'nome', text: nome }),
        el('span', { class: 'valor', text: valor }),
        extra ? el('span', { class: 'bits' }, extra) : null);
    }

    function desenhar() {
      const m = estado.mudou;
      descricao.textContent = DESCRICOES[estado.programa]();
      regs.replaceChildren(
        reg('A', String(estado.A), bits(estado.A), m.includes('A')),
        reg('B', String(estado.B), bits(estado.B), m.includes('B')),
        reg('PC', String(estado.PC), null, m.includes('PC')),
        reg('IR', estado.IR ? cpu.textoInstrucao(estado.IR) : t('vazio'), null, m.includes('IR')));
      faixaFases.replaceChildren(...FASES.map(([id, rotulo]) => el('span', { class: ultimaFase === id ? 'atual' : '', text: rotulo() })));
      memoria.replaceChildren(...estado.memoria.map((c, end) => {
        const instrucao = cpu.ehInstrucao(c);
        const classes = [instrucao ? 'instrucao' : 'dado'];
        if (end === estado.PC && !estado.parado) classes.push('apontada');
        if (m.includes(`m${end}`)) classes.push('mudou');
        return el('li', { class: classes.join(' ') },
          el('span', { class: 'end', text: String(end) }),
          el('span', { class: 'conteudo', text: instrucao ? cpu.textoInstrucao(c) : String(c) }));
      }));
      saida.textContent = estado.saida.join('  ');
      if (m.includes('saida')) saida.classList.add('mudou'); else saida.classList.remove('mudou');
      mensagem.textContent = estado.mensagem;
      [bFase, bInstrucao, bTudo].forEach((b) => { b.disabled = estado.parado; });
    }

    function avancar(fn) {
      const antes = estado.fase;
      estado = fn(estado);
      ultimaFase = fn === cpu.proximaFase ? antes : 'executar';
      if (estado.parado && fn !== cpu.proximaFase) ultimaFase = 'executar';
      desenhar();
      if (estado.parado) bReiniciar.focus();
    }

    bFase.addEventListener('click', () => avancar(cpu.proximaFase));
    bInstrucao.addEventListener('click', () => avancar(cpu.proximaInstrucao));
    bTudo.addEventListener('click', () => avancar(cpu.executarTudo));
    bReiniciar.addEventListener('click', () => {
      estado = cpu.criarEstado(seletor.value || nomes[0]);
      ultimaFase = null;
      desenhar();
      bFase.focus();
    });
    seletor.addEventListener('change', () => {
      estado = cpu.criarEstado(seletor.value);
      ultimaFase = null;
      desenhar();
    });

    desenhar();
    container.replaceChildren(raiz);
  }

  AC.ui.simuladorCpu = { montar };
})(globalThis.AC = globalThis.AC || {});
