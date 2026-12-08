/*
 * Extrai do código todos os textos traduzíveis: chamadas t('...') e
 * traduzir('...'), atributos data-i18n do index.html e textos usados como
 * dados (conquistas e nomes dos tipos de exercício).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { RAIZ } = require('./carregar');

function arquivosJs(pasta) {
  return fs.readdirSync(pasta, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(pasta, d.name);
    if (d.isDirectory()) return arquivosJs(p);
    return d.name.endsWith('.js') ? [p] : [];
  });
}

function desescapar(s) {
  return s.replace(/\\'/g, "'").replace(/\\\\/g, '\\');
}

function extrair(AC) {
  const chaves = new Map();
  const add = (k, origem) => { if (!chaves.has(k)) chaves.set(k, origem); };
  const arquivos = arquivosJs(path.join(RAIZ, 'js')).filter((f) => !f.includes(`${path.sep}i18n${path.sep}`) && !f.endsWith(`nucleo${path.sep}i18n.js`));
  arquivos.forEach((f) => {
    const fonte = fs.readFileSync(f, 'utf8');
    for (const m of fonte.matchAll(/\b(?:t|traduzir)\(\s*'((?:[^'\\]|\\.)*)'/g)) add(desescapar(m[1]), path.relative(RAIZ, f));
  });
  const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
  for (const m of html.matchAll(/data-i18n(?:-aria)?="([^"]+)"/g)) add(m[1], 'index.html');
  AC.progresso.CONQUISTAS.forEach((c) => { add(c.titulo, 'conquistas'); add(c.criterio, 'conquistas'); });
  Object.values(AC.correcao.NOMES_TIPOS).forEach((n) => add(n, 'correcao'));
  return chaves;
}

module.exports = { extrair };

if (require.main === module) {
  const AC = require('./carregar').carregar();
  const chaves = extrair(AC);
  const faltando = [...chaves.keys()].filter((k) => !Object.prototype.hasOwnProperty.call(AC.i18n.dicionarios.en, k));
  console.log(`${chaves.size} textos; ${faltando.length} sem tradução em inglês`);
  if (process.argv.includes('--listar')) faltando.forEach((k) => console.log(JSON.stringify(k)));
}
