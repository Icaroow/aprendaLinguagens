/*
 * cpu.js — um computador de brinquedo para o Módulo 1.
 *
 * É uma simplificação deliberada: 16 células de memória, dois registradores
 * de dados (A e B), o contador de programa (PC) e o registrador de instrução
 * (IR). Instruções e dados ficam na mesma memória, como nos computadores
 * reais (arquitetura de von Neumann). Cada instrução passa por três fases:
 * buscar, decodificar e executar.
 *
 * As funções são puras: recebem um estado e devolvem um novo estado.
 */
(function (AC) {
  'use strict';

  const TAMANHO_MEMORIA = 16;
  const LIMITE_INSTRUCOES = 300;

  const ins = (op, reg, arg) => ({ op, reg: reg || null, arg: arg === undefined ? null : arg });
  const t = (chave, params) => AC.i18n.t(chave, params);

  /* Nomes das instruções em cada idioma (o computador é de brinquedo; os nomes são didáticos). */
  const MNEMONICOS = {
    pt: { CARREGA: 'CARREGA', GUARDA: 'GUARDA', SOMA: 'SOMA', SUBTRAI: 'SUBTRAI', MOSTRA: 'MOSTRA', SALTA: 'SALTA', SALTA_SE_ZERO: 'SALTA SE A=0,', PARA: 'PARA' },
    en: { CARREGA: 'LOAD', GUARDA: 'STORE', SOMA: 'ADD', SUBTRAI: 'SUB', MOSTRA: 'OUT', SALTA: 'JUMP', SALTA_SE_ZERO: 'JUMP IF A=0,', PARA: 'HALT' },
  };

  /** Texto de uma instrução, como aparece na memória do simulador. */
  function textoInstrucao(i) {
    const m = MNEMONICOS[AC.i18n.idioma] || MNEMONICOS.pt;
    switch (i.op) {
      case 'CARREGA': return `${m.CARREGA} ${i.reg}, [${i.arg}]`;
      case 'GUARDA': return `${m.GUARDA} ${i.reg}, [${i.arg}]`;
      case 'SOMA': return `${m.SOMA} A, B`;
      case 'SUBTRAI': return `${m.SUBTRAI} A, B`;
      case 'MOSTRA': return `${m.MOSTRA} ${i.reg}`;
      case 'SALTA': return `${m.SALTA} ${i.arg}`;
      case 'SALTA_SE_ZERO': return `${m.SALTA_SE_ZERO} ${i.arg}`;
      case 'PARA': return m.PARA;
      default: return '?';
    }
  }

  /** O que a instrução significa (fase de decodificação). */
  function significado(i) {
    const p = { reg: i.reg, end: i.arg };
    switch (i.op) {
      case 'CARREGA': return t('copiar para o registrador {reg} o valor guardado no endereço {end}', p);
      case 'GUARDA': return t('copiar o valor do registrador {reg} para o endereço {end} da memória', p);
      case 'SOMA': return t('somar A e B e guardar o resultado em A');
      case 'SUBTRAI': return t('calcular A menos B e guardar o resultado em A');
      case 'MOSTRA': return t('mostrar na saída o valor do registrador {reg}', p);
      case 'SALTA': return t('mudar o PC para {end}, para que a próxima instrução venha de lá', p);
      case 'SALTA_SE_ZERO': return t('se A valer 0, mudar o PC para {end}; senão, seguir em frente', p);
      case 'PARA': return t('encerrar o programa');
      default: return t('instrução desconhecida');
    }
  }

  function memoriaVazia() {
    return new Array(TAMANHO_MEMORIA).fill(0);
  }

  const PROGRAMAS = {
    somar: {
      nome: 'Somar dois números',
      descricao: 'Lê dois números da memória, soma, guarda o resultado e o mostra.',
      memoria: (() => {
        const m = memoriaVazia();
        m[0] = ins('CARREGA', 'A', 10);
        m[1] = ins('CARREGA', 'B', 11);
        m[2] = ins('SOMA');
        m[3] = ins('GUARDA', 'A', 12);
        m[4] = ins('MOSTRA', 'A');
        m[5] = ins('PARA');
        m[10] = 7;
        m[11] = 5;
        return m;
      })(),
    },
    contagem: {
      nome: 'Contagem regressiva',
      descricao: 'Mostra 3, 2 e 1, repetindo instruções com um salto.',
      memoria: (() => {
        const m = memoriaVazia();
        m[0] = ins('CARREGA', 'A', 10);
        m[1] = ins('CARREGA', 'B', 11);
        m[2] = ins('MOSTRA', 'A');
        m[3] = ins('SUBTRAI');
        m[4] = ins('SALTA_SE_ZERO', null, 6);
        m[5] = ins('SALTA', null, 2);
        m[6] = ins('PARA');
        m[10] = 3;
        m[11] = 1;
        return m;
      })(),
    },
    desafio: {
      nome: 'Programa do desafio',
      descricao: 'O programa do desafio do Módulo 1.',
      memoria: (() => {
        const m = memoriaVazia();
        m[0] = ins('CARREGA', 'A', 10);
        m[1] = ins('CARREGA', 'B', 11);
        m[2] = ins('SUBTRAI');
        m[3] = ins('GUARDA', 'A', 12);
        m[4] = ins('SOMA');
        m[5] = ins('SOMA');
        m[6] = ins('GUARDA', 'A', 13);
        m[7] = ins('MOSTRA', 'A');
        m[8] = ins('PARA');
        m[10] = 9;
        m[11] = 4;
        return m;
      })(),
    },
  };

  function criarEstado(nomePrograma) {
    const p = PROGRAMAS[nomePrograma];
    if (!p) throw new Error(`Programa desconhecido: ${nomePrograma}`);
    return {
      programa: nomePrograma,
      memoria: p.memoria.map((c) => (typeof c === 'object' ? Object.assign({}, c) : c)),
      A: 0,
      B: 0,
      PC: 0,
      IR: null,
      fase: 'buscar',
      saida: [],
      parado: false,
      instrucoes: 0,
      mudou: [],
      mensagem: t('Pronto para começar. A primeira fase é buscar a instrução no endereço indicado pelo PC (0).'),
    };
  }

  const ehInstrucao = (c) => c !== null && typeof c === 'object';

  /** Avança uma fase (buscar → decodificar → executar → buscar...). */
  function proximaFase(anterior) {
    if (anterior.parado) return anterior;
    const s = Object.assign({}, anterior, { memoria: anterior.memoria.slice(), saida: anterior.saida.slice(), mudou: [] });

    if (s.fase === 'buscar') {
      if (s.instrucoes >= LIMITE_INSTRUCOES) {
        s.parado = true;
        s.mensagem = t('O simulador parou depois de {n} instruções para evitar um laço sem fim.', { n: LIMITE_INSTRUCOES });
        return s;
      }
      const endereco = s.PC;
      const celula = s.memoria[endereco];
      if (endereco < 0 || endereco >= TAMANHO_MEMORIA || !ehInstrucao(celula)) {
        s.parado = true;
        s.mensagem = t('Erro: no endereço {end} não há uma instrução, só o número {valor}. A CPU não sabe distinguir dado de instrução; quem garante isso é o programa.', { end: endereco, valor: celula });
        return s;
      }
      s.IR = Object.assign({}, celula);
      s.PC = endereco + 1;
      s.instrucoes += 1;
      s.fase = 'decodificar';
      s.mudou = ['IR', 'PC'];
      s.mensagem = t('Busca: a CPU lê o endereço {end} (indicado pelo PC) e copia "{ins}" para o IR. O PC avança para {pc}.', { end: endereco, ins: textoInstrucao(celula), pc: s.PC });
      return s;
    }

    if (s.fase === 'decodificar') {
      s.fase = 'executar';
      s.mensagem = t('Decodificação: "{ins}" significa {sig}.', { ins: textoInstrucao(s.IR), sig: significado(s.IR) });
      return s;
    }

    // Fase de execução
    const i = s.IR;
    s.fase = 'buscar';
    switch (i.op) {
      case 'CARREGA': {
        const valor = s.memoria[i.arg];
        s[i.reg] = ehInstrucao(valor) ? 0 : valor;
        s.mudou = [i.reg];
        s.mensagem = t('Execução: {reg} recebe {valor}, o valor do endereço {end}.', { reg: i.reg, valor: s[i.reg], end: i.arg });
        break;
      }
      case 'GUARDA':
        s.memoria[i.arg] = s[i.reg];
        s.mudou = [`m${i.arg}`];
        s.mensagem = t('Execução: o endereço {end} recebe {valor}, o valor de {reg}.', { end: i.arg, valor: s[i.reg], reg: i.reg });
        break;
      case 'SOMA': {
        const antes = s.A;
        s.A = s.A + s.B;
        s.mudou = ['A'];
        s.mensagem = t('Execução: A recebe {a} + {b} = {r}.', { a: antes, b: s.B, r: s.A });
        break;
      }
      case 'SUBTRAI': {
        const antes = s.A;
        s.A = s.A - s.B;
        s.mudou = ['A'];
        s.mensagem = t('Execução: A recebe {a} − {b} = {r}.', { a: antes, b: s.B, r: s.A });
        break;
      }
      case 'MOSTRA':
        s.saida.push(s[i.reg]);
        s.mudou = ['saida'];
        s.mensagem = t('Execução: o valor {valor} aparece na saída.', { valor: s[i.reg] });
        break;
      case 'SALTA':
        s.PC = i.arg;
        s.mudou = ['PC'];
        s.mensagem = t('Execução: o PC passa a valer {end}. A próxima busca será nesse endereço.', { end: i.arg });
        break;
      case 'SALTA_SE_ZERO':
        if (s.A === 0) {
          s.PC = i.arg;
          s.mudou = ['PC'];
          s.mensagem = t('Execução: A vale 0, então o PC passa a valer {end}.', { end: i.arg });
        } else {
          s.mensagem = t('Execução: A vale {a}, não 0. O PC continua em {pc}.', { a: s.A, pc: s.PC });
        }
        break;
      case 'PARA':
        s.parado = true;
        s.mensagem = t('Fim: o programa terminou depois de {n} instruções.', { n: s.instrucoes });
        break;
      default:
        s.parado = true;
        s.mensagem = t('Erro: instrução desconhecida.');
    }
    return s;
  }

  /** Avança até concluir a instrução atual (fim da fase de execução). */
  function proximaInstrucao(s) {
    let atual = proximaFase(s);
    while (!atual.parado && atual.fase !== 'buscar') atual = proximaFase(atual);
    return atual;
  }

  function executarTudo(s) {
    let atual = s;
    while (!atual.parado) atual = proximaInstrucao(atual);
    return atual;
  }

  AC.cpu = { PROGRAMAS, TAMANHO_MEMORIA, criarEstado, proximaFase, proximaInstrucao, executarTudo, textoInstrucao, significado, ehInstrucao };
})(globalThis.AC = globalThis.AC || {});
