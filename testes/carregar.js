/*
 * Carrega no Node os arquivos que não dependem da tela, na mesma ordem do
 * index.html. Usado pelos testes de unidade e de conteúdo.
 */
'use strict';
const path = require('path');

const RAIZ = path.join(__dirname, '..');

const ARQUIVOS = [
  'js/nucleo/util.js',
  'js/nucleo/i18n.js',
  'js/i18n/en.js',
  'js/nucleo/destaque.js',
  'js/nucleo/trilhas.js',
  'conteudo/curriculo.js',
  'conteudo/glossario.js',
  'conteudo/m01/a01.js',
  'conteudo/m01/a02.js',
  'conteudo/m01/a03.js',
  'conteudo/m01/a04.js',
  'conteudo/m01/a05.js',
  'conteudo/m01/a06.js',
  'conteudo/m01/a07.js',
  'conteudo/m01/a08.js',
  'conteudo/m01/avaliacao.js',
  'conteudo/m01/desafio.js',
  'conteudo/elixir/curriculo.js',
  'conteudo/elixir/glossario.js',
  'conteudo/elixir/ex00/a01.js',
  'conteudo/elixir/ex00/a02.js',
  'conteudo/elixir/ex00/a03.js',
  'conteudo/elixir/ex00/a04.js',
  'conteudo/elixir/ex00/a05.js',
  'conteudo/elixir/ex00/a06.js',
  'conteudo/elixir/ex00/a07.js',
  'conteudo/elixir/ex00/a08.js',
  'conteudo/elixir/ex00/avaliacao.js',
  'conteudo/elixir/ex00/desafio.js',
  'conteudo/en/curriculo.js',
  'conteudo/en/glossario.js',
  'conteudo/en/m01/a01.js',
  'conteudo/en/m01/a02.js',
  'conteudo/en/m01/a03.js',
  'conteudo/en/m01/a04.js',
  'conteudo/en/m01/a05.js',
  'conteudo/en/m01/a06.js',
  'conteudo/en/m01/a07.js',
  'conteudo/en/m01/a08.js',
  'conteudo/en/m01/avaliacao.js',
  'conteudo/en/m01/desafio.js',
  'conteudo/en/elixir/curriculo.js',
  'conteudo/en/elixir/glossario.js',
  'conteudo/en/elixir/ex00/a01.js',
  'conteudo/en/elixir/ex00/a02.js',
  'conteudo/en/elixir/ex00/a03.js',
  'conteudo/en/elixir/ex00/a04.js',
  'conteudo/en/elixir/ex00/a05.js',
  'conteudo/en/elixir/ex00/a06.js',
  'conteudo/en/elixir/ex00/a07.js',
  'conteudo/en/elixir/ex00/a08.js',
  'conteudo/en/elixir/ex00/avaliacao.js',
  'conteudo/en/elixir/ex00/desafio.js',
  'js/nucleo/correcao.js',
  'js/nucleo/armazenamento.js',
  'js/nucleo/progresso.js',
  'js/nucleo/cpu.js',
];

/** localStorage de mentira, guardado em memória. */
function criarLocalStorage() {
  const dados = new Map();
  return {
    getItem: (k) => (dados.has(k) ? dados.get(k) : null),
    setItem: (k, v) => { dados.set(k, String(v)); },
    removeItem: (k) => { dados.delete(k); },
    clear: () => dados.clear(),
  };
}

function carregar() {
  if (!globalThis.localStorage) globalThis.localStorage = criarLocalStorage();
  if (!globalThis.AC || !globalThis.AC.cpu) {
    ARQUIVOS.forEach((arq) => require(path.join(RAIZ, arq)));
  }
  return globalThis.AC;
}

module.exports = { carregar, criarLocalStorage, ARQUIVOS, RAIZ };
