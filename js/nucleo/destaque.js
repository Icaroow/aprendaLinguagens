/*
 * destaque.js — realce de sintaxe (C, Elixir, sessões do IEx e pseudocódigo)
 * e funções auxiliares usadas para escrever o conteúdo das aulas (blocos de
 * código, saídas, termos, notas, execução passo a passo).
 */
(function (AC) {
  'use strict';

  const { escapar } = AC.util;

  const PALAVRAS = new Set([
    'auto', 'break', 'case', 'const', 'continue', 'default', 'do', 'else', 'enum', 'extern',
    'for', 'goto', 'if', 'inline', 'register', 'restrict', 'return', 'sizeof', 'static',
    'struct', 'switch', 'typedef', 'union', 'volatile', 'while', 'alignas', 'alignof',
    'constexpr', 'nullptr', 'static_assert', 'thread_local', 'typeof', 'true', 'false',
    '_Alignas', '_Alignof', '_Atomic', '_Generic', '_Noreturn', '_Static_assert', '_Thread_local',
  ]);

  const TIPOS = new Set([
    'void', 'char', 'short', 'int', 'long', 'float', 'double', 'signed', 'unsigned', 'bool',
    '_Bool', '_Complex', 'size_t', 'FILE', 'int8_t', 'int16_t', 'int32_t', 'int64_t',
    'uint8_t', 'uint16_t', 'uint32_t', 'uint64_t',
  ]);

  function span(classe, texto) {
    return `<span class="sx-${classe}">${escapar(texto)}</span>`;
  }

  /**
   * Realça código C. Percorre o texto uma vez, reconhecendo comentários,
   * diretivas do pré-processador, textos entre aspas, números, palavras
   * reservadas, tipos e nomes de funções (nome seguido de parêntese).
   */
  function realcarC(codigo) {
    let saida = '';
    let i = 0;
    const n = codigo.length;
    let inicioDeLinha = true;

    while (i < n) {
      const c = codigo[i];
      const resto = codigo.slice(i);

      if (c === '\n') {
        saida += '\n';
        i++;
        inicioDeLinha = true;
        continue;
      }
      if (c === ' ' || c === '\t') {
        saida += c;
        i++;
        continue;
      }
      if (inicioDeLinha && c === '#') {
        // Diretiva: até o fim da linha, separando um eventual <cabeçalho>.
        const fim = codigo.indexOf('\n', i);
        const linha = codigo.slice(i, fim === -1 ? n : fim);
        const m = linha.match(/^(#\s*\w+)(\s*)(<[^>]*>|"[^"]*")?(.*)$/);
        if (m) {
          saida += span('pre', m[1]) + m[2] + (m[3] ? span('texto', m[3]) : '') + escapar(m[4]);
        } else {
          saida += span('pre', linha);
        }
        i += linha.length;
        inicioDeLinha = false;
        continue;
      }
      inicioDeLinha = false;

      if (resto.startsWith('//')) {
        const fim = codigo.indexOf('\n', i);
        const trecho = codigo.slice(i, fim === -1 ? n : fim);
        saida += span('comentario', trecho);
        i += trecho.length;
        continue;
      }
      if (resto.startsWith('/*')) {
        const fim = codigo.indexOf('*/', i + 2);
        const trecho = codigo.slice(i, fim === -1 ? n : fim + 2);
        saida += span('comentario', trecho);
        i += trecho.length;
        continue;
      }
      if (c === '"' || c === "'") {
        let j = i + 1;
        while (j < n && codigo[j] !== c && codigo[j] !== '\n') {
          if (codigo[j] === '\\') j++;
          j++;
        }
        const trecho = codigo.slice(i, Math.min(j + 1, n));
        saida += span('texto', trecho);
        i += trecho.length;
        continue;
      }
      const numero = resto.match(/^(0[xX][0-9a-fA-F']+|0[bB][01']+|\d[\d']*(\.\d+)?([eE][+-]?\d+)?)[uUlLfF]*/);
      if (numero && !/[A-Za-z_]/.test(codigo[i - 1] || '')) {
        saida += span('numero', numero[0]);
        i += numero[0].length;
        continue;
      }
      const ident = resto.match(/^[A-Za-z_]\w*/);
      if (ident) {
        const palavra = ident[0];
        const depois = codigo.slice(i + palavra.length).match(/^\s*\(/);
        if (TIPOS.has(palavra)) saida += span('tipo', palavra);
        else if (PALAVRAS.has(palavra)) saida += span('palavra', palavra);
        else if (depois) saida += span('funcao', palavra);
        else saida += escapar(palavra);
        i += palavra.length;
        continue;
      }
      saida += escapar(c);
      i++;
    }
    return saida;
  }


  /* ---------- Elixir ---------- */

  const PALAVRAS_EX = new Set([
    'def', 'defp', 'defmodule', 'defmacro', 'defstruct', 'defprotocol', 'defimpl', 'do', 'end', 'fn',
    'case', 'cond', 'if', 'else', 'unless', 'when', 'with', 'for', 'and', 'or', 'not', 'in',
    'true', 'false', 'nil', 'receive', 'after', 'try', 'rescue', 'catch', 'raise',
    'import', 'alias', 'require', 'use', 'quote', 'unquote',
  ]);

  /**
   * Realça código Elixir: comentários (#), textos entre aspas (com #{...}),
   * átomos (:ok e chaves como do:), números, palavras reservadas, nomes de
   * módulos (Enum, String) e chamadas de função.
   */
  function realcarElixir(codigo) {
    let saida = '';
    let i = 0;
    const n = codigo.length;
    while (i < n) {
      const c = codigo[i];
      const resto = codigo.slice(i);
      const anterior = codigo[i - 1] || '';
      if (c === '#') {
        const fim = codigo.indexOf('\n', i);
        const trecho = codigo.slice(i, fim === -1 ? n : fim);
        saida += span('comentario', trecho);
        i += trecho.length;
        continue;
      }
      if (c === '"') {
        let j = i + 1;
        let profundidade = 0;
        while (j < n) {
          if (codigo[j] === '\\') { j += 2; continue; }
          if (codigo[j] === '#' && codigo[j + 1] === '{') { profundidade++; j += 2; continue; }
          if (codigo[j] === '}' && profundidade > 0) { profundidade--; j++; continue; }
          if (codigo[j] === '"' && profundidade === 0) break;
          j++;
        }
        const trecho = codigo.slice(i, Math.min(j + 1, n));
        saida += span('texto', trecho);
        i += trecho.length;
        continue;
      }
      const atomo = resto.match(/^:[A-Za-z_][\w]*[?!]?/);
      if (atomo && anterior !== ':' && !/[\w]/.test(anterior)) {
        saida += span('atomo', atomo[0]);
        i += atomo[0].length;
        continue;
      }
      const numero = resto.match(/^\d[\d_]*(\.\d[\d_]*)?([eE][+-]?\d+)?/);
      if (numero && !/[A-Za-z_]/.test(anterior)) {
        saida += span('numero', numero[0]);
        i += numero[0].length;
        continue;
      }
      const ident = resto.match(/^[A-Za-z_]\w*[?!]?/);
      if (ident) {
        const palavra = ident[0];
        const depois = codigo.slice(i + palavra.length);
        if (/^:\s/.test(depois) || /^:$/.test(depois)) {
          // Chave de keyword list ou de mapa: do:, else:, balance:
          saida += span('atomo', `${palavra}:`);
          i += palavra.length + 1;
          continue;
        }
        if (/^[A-Z]/.test(palavra)) saida += span('tipo', palavra);
        else if (PALAVRAS_EX.has(palavra) && anterior !== '.') saida += span('palavra', palavra);
        else if (/^\s*\(/.test(depois) || /^\.\(/.test(depois)) saida += span('funcao', palavra);
        else saida += escapar(palavra);
        i += palavra.length;
        continue;
      }
      saida += escapar(c);
      i++;
    }
    return saida;
  }

  /** Sessão do IEx: linhas com "iex>" ou "...>" são entradas; as outras, o que o IEx respondeu. */
  function realcarIex(texto) {
    return texto.split('\n').map((linha) => {
      const m = linha.match(/^((?:iex|\.\.\.)(?:\(\d+\))?>)( ?)(.*)$/);
      if (m) return span('prompt', m[1]) + m[2] + realcarElixir(m[3]);
      return linha ? span('resposta', linha) : '';
    }).join('\n');
  }

  /** Pseudocódigo: palavras em maiúsculas (SE, ENTÃO, ENQUANTO) são as palavras-chave. */
  function realcarPseudo(texto) {
    return escapar(texto)
      .replace(/(&quot;[^&\n]*&quot;)/g, '<span class="sx-texto">$1</span>')
      .replace(/(^|[^\w&#;])(\d+(?:[.,]\d+)?)(?![\w;])/g, '$1<span class="sx-numero">$2</span>')
      .replace(/(^|[^\p{L}])(\p{Lu}{2,}(?:[ _]\p{Lu}{2,})*)(?![\p{L}])/gu, '$1<span class="sx-palavra">$2</span>');
  }

  /** Realce pelo nome da linguagem; texto puro para o que não tem realce próprio. */
  function realcar(fonte, lang) {
    if (lang === 'elixir' || lang === 'expr') return realcarElixir(fonte);
    if (lang === 'iex') return realcarIex(fonte);
    if (lang === 'pseudo') return realcarPseudo(fonte);
    if (!lang || lang === 'c') return realcarC(fonte);
    return escapar(fonte);
  }

  /* ---------- Ajudantes de autoria (geram HTML para as aulas) ---------- */

  /**
   * Bloco de código. Remove a indentação comum e linhas vazias das pontas.
   * lang: 'c' (padrão), 'elixir', 'iex', 'pseudo', 'python', 'texto' ou 'asm'.
   * verificar: false marca um exemplo que não deve ser executado pelos testes
   * (por exemplo, um erro mostrado de propósito que travaria o programa).
   */
  function codigo(fonte, opcoes) {
    const op = opcoes || {};
    const lang = op.lang || 'c';
    const texto = removerIndentacao(fonte);
    const corpo = realcar(texto, lang);
    const legenda = op.titulo ? `<figcaption>${escapar(op.titulo)}</figcaption>` : '';
    const classe = lang === 'asm' ? 'codigo codigo-asm' : lang === 'iex' ? 'codigo codigo-iex' : 'codigo';
    const verificar = op.verificar === false ? ' data-verificar="nao"' : '';
    return `<figure class="${classe}" data-lang="${escapar(lang)}"${verificar}>${legenda}<pre tabindex="0"><code>${corpo}</code></pre></figure>`;
  }

  /**
   * Execução passo a passo. Sem JavaScript, mostra a lista inteira; na aula,
   * vira um componente com Anterior e Próximo (ver js/ui/passos.js).
   * Cada passo: { codigo, lang, html }.
   */
  function passos(titulo, lista) {
    const itens = lista.map((p) => {
      const lang = p.lang || 'expr';
      const bloco = p.codigo
        ? `<pre class="passo-codigo" data-lang="${escapar(lang)}"><code>${realcar(removerIndentacao(p.codigo), lang)}</code></pre>`
        : '';
      return `<li class="passo">${bloco}<div class="passo-texto">${p.html || ''}</div></li>`;
    }).join('');
    return `<figure class="passos" data-widget="passos"><figcaption>${escapar(titulo)}</figcaption><ol class="passos-lista">${itens}</ol></figure>`;
  }

  /* Rótulos padrão de cada idioma, usados quando o conteúdo não dá um título. */
  const ROTULOS = {
    pt: { saida: 'Saída do programa', atencao: 'Atenção', dica: 'Dica', atualizacao: 'Atualização', curiosidade: 'Curiosidade', nota: 'Nota' },
    en: { saida: 'Program output', atencao: 'Watch out', dica: 'Tip', atualizacao: 'Update', curiosidade: 'Did you know?', nota: 'Note' },
  };

  /** Saída que um programa mostra no terminal. */
  function saida(texto, titulo, idioma) {
    const legenda = escapar(titulo || ROTULOS[idioma || 'pt'].saida);
    return `<figure class="saida"><figcaption>${legenda}</figcaption><pre tabindex="0">${escapar(removerIndentacao(texto))}</pre></figure>`;
  }

  /** Termo do glossário: vira um botão com a definição. */
  function termo(id, texto) {
    return `<span class="termo" data-termo="${escapar(id)}">${texto}</span>`;
  }

  /** Caixa de destaque: 'atencao', 'dica', 'atualizacao' (mudanças de padrão ou do livro). */
  function nota(tipo, html, titulo, idioma) {
    const rotulos = ROTULOS[idioma || 'pt'];
    const t = titulo || rotulos[tipo] || rotulos.nota;
    return `<aside class="nota nota-${tipo}"><p class="nota-titulo">${escapar(t)}</p>${html}</aside>`;
  }

  /** Ponto onde a tela da aula monta um componente interativo. */
  function widget(nome, atributos) {
    const attrs = Object.entries(atributos || {})
      .map(([k, v]) => ` data-${k}="${escapar(v)}"`)
      .join('');
    return `<div class="widget" data-widget="${escapar(nome)}"${attrs}></div>`;
  }

  function removerIndentacao(texto) {
    const linhas = String(texto).replace(/\t/g, '    ').split('\n');
    while (linhas.length && linhas[0].trim() === '') linhas.shift();
    while (linhas.length && linhas[linhas.length - 1].trim() === '') linhas.pop();
    const recuos = linhas.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
    const menor = recuos.length ? Math.min(...recuos) : 0;
    return linhas.map((l) => l.slice(menor)).join('\n');
  }

  AC.destaque = { realcarC, realcarElixir, realcarIex, realcarPseudo, realcar, removerIndentacao };
  /** Ajudantes com os rótulos padrão de um idioma: AC.h.para('en').nota('dica', ...). */
  function para(idioma) {
    return {
      codigo,
      saida: (texto, titulo) => saida(texto, titulo, idioma),
      termo,
      nota: (tipo, html, titulo) => nota(tipo, html, titulo, idioma),
      widget,
      passos,
    };
  }

  AC.h = Object.assign(para('pt'), { para });
})(globalThis.AC = globalThis.AC || {});
