/*
 * i18n.js — idiomas da plataforma.
 *
 * Textos da interface: o português é o texto-fonte. Cada texto passa por
 * t('texto em português', { parametros }), que devolve a tradução do idioma
 * ativo (registrada em js/i18n/<idioma>.js) ou, sem tradução, o próprio
 * português. Parâmetros entram no lugar de {nome}.
 *
 * Conteúdo das aulas: cada idioma tem seu próprio registro em AC.conteudos,
 * com os mesmos ids. AC.conteudo sempre aponta para o registro do idioma
 * ativo, então o progresso (guardado por id) vale para todos os idiomas.
 */
(function (AC) {
  'use strict';

  const IDIOMAS = {
    pt: { codigo: 'pt', nome: 'Português (Brasil)', nomeCurto: 'Português', html: 'pt-BR', locale: 'pt-BR' },
    en: { codigo: 'en', nome: 'English', nomeCurto: 'English', html: 'en', locale: 'en-US' },
  };

  const dicionarios = { pt: {}, en: {} };
  let atual = 'pt';

  function t(chave, params) {
    const d = dicionarios[atual];
    let texto = d && Object.prototype.hasOwnProperty.call(d, chave) ? d[chave] : chave;
    if (params) {
      texto = texto.replace(/\{(\w+)\}/g, (marca, nome) =>
        (params[nome] !== undefined && params[nome] !== null ? String(params[nome]) : marca));
    }
    return texto;
  }

  function registrar(idioma, traducoes) {
    if (!dicionarios[idioma]) throw new Error(`Idioma desconhecido: ${idioma}`);
    Object.assign(dicionarios[idioma], traducoes);
  }

  function definir(idioma) {
    atual = IDIOMAS[idioma] ? idioma : 'pt';
    return atual;
  }

  /** Idioma sugerido pelo navegador (inglês se o navegador estiver em inglês; senão, português). */
  function idiomaDoNavegador() {
    const nav = (globalThis.navigator && (globalThis.navigator.language || '')) || '';
    return /^en\b/i.test(nav) ? 'en' : 'pt';
  }

  /* ---------- Conteúdo separado por idioma ---------- */

  const CAMPOS = ['curriculos', 'glossario', 'aulas', 'exercicios', 'avaliacoes', 'desafiosModulo'];
  const novoRegistro = () => ({ curriculos: {}, glossario: {}, aulas: {}, exercicios: {}, avaliacoes: {}, desafiosModulo: {} });

  AC.conteudos = { pt: novoRegistro(), en: novoRegistro() };
  const conteudoAtivo = {};
  CAMPOS.forEach((campo) => {
    Object.defineProperty(conteudoAtivo, campo, { enumerable: true, get: () => AC.conteudos[atual][campo] });
  });
  AC.conteudo = conteudoAtivo;

  AC.i18n = {
    t,
    registrar,
    definir,
    idiomaDoNavegador,
    IDIOMAS,
    dicionarios,
    get idioma() { return atual; },
    get locale() { return IDIOMAS[atual].locale; },
  };
})(globalThis.AC = globalThis.AC || {});
