/*
 * Verifica o código da trilha Elixir executando-o no Elixir de verdade.
 *
 *  - Blocos "elixir" com defmodule são compilados (e ficam disponíveis para
 *    os exemplos seguintes da mesma aula); os demais têm a sintaxe conferida.
 *  - Sessões do IEx (lang "iex") são executadas linha a linha, e o que cada
 *    linha mostra precisa bater com o que está escrito na aula. Para erros,
 *    basta bater o nome da exceção, como "** (ArithmeticError)".
 *  - O campo "verificacao" dos exercícios é uma sessão do IEx escondida, que
 *    confere o gabarito.
 *  - Blocos marcados com verificar: false (erros mostrados de propósito, que
 *    travariam o programa) são pulados.
 *  - Blocos "python" precisam rodar sem erro no python3.
 *
 * Requer Elixir instalado. Rodar: node testes/elixir.cjs
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { carregar } = require('./carregar');

const AC = carregar();

const ENTIDADES = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&#39;': "'" };
const desescapar = (s) => s.replace(/&(lt|gt|amp|quot|#39);/g, (m) => ENTIDADES[m]);
const semTags = (s) => desescapar(s.replace(/<[^>]*>/g, ''));

/** Blocos de código de um trecho de HTML, na ordem em que aparecem. */
function blocos(html) {
  const re = /<figure class="codigo[^"]*" data-lang="([\w-]+)"( data-verificar="nao")?>[\s\S]*?<pre tabindex="0"><code>([\s\S]*?)<\/code><\/pre><\/figure>/g;
  return [...String(html || '').matchAll(re)].map((m) => ({ lang: m[1], verificar: !m[2], codigo: semTags(m[3]) }));
}

/** Separa uma sessão do IEx em entradas (com continuação "...>") e saídas esperadas. */
function sessao(texto) {
  const entradas = [];
  texto.split('\n').forEach((linha) => {
    const p = linha.match(/^iex(?:\(\d+\))?> ?(.*)$/);
    const c = linha.match(/^\.\.\.(?:\(\d+\))?> ?(.*)$/);
    if (p) entradas.push({ codigo: p[1], esperado: [] });
    else if (c && entradas.length) entradas[entradas.length - 1].codigo += `\n${c[1]}`;
    else if (entradas.length) entradas[entradas.length - 1].esperado.push(linha);
  });
  return entradas.map((e) => ({ codigo: e.codigo, esperado: e.esperado.join('\n').trim() }));
}

/* ---------- Unidades a verificar: aulas, exercícios, avaliação e desafios ---------- */

const unidades = [];
const pythons = [];

function adicionar(id, htmls, verificacao) {
  const lista = htmls.flatMap(blocos).filter((b) => b.verificar);
  lista.filter((b) => b.lang === 'python').forEach((b) => pythons.push({ id, codigo: b.codigo }));
  const partes = lista.filter((b) => b.lang === 'elixir' || b.lang === 'iex');
  if (verificacao) partes.push({ lang: 'iex', codigo: verificacao, verificar: true });
  if (partes.length) unidades.push({ id, partes });
}

function textosDoExercicio(ex) {
  return [ex.enunciado, ex.explicacao, ...(ex.dicas || []),
    ...(ex.opcoes || []).flatMap((o) => [o.texto, o.feedback]),
    ...(ex.afirmacoes || []).flatMap((a) => [a.texto, a.explicacao])];
}

Object.keys(AC.i18n.IDIOMAS).forEach((idioma) => {
  const C = AC.conteudos[idioma];
  const elixir = C.curriculos.elixir;
  Object.values(elixir.modulos).forEach((m) => {
    m.aulas.filter((aulaId) => C.aulas[aulaId]).forEach((aulaId) => {
      const aula = C.aulas[aulaId];
      adicionar(`${idioma}/${aulaId}`, Object.values(aula.secoes).map((v) => (typeof v === 'string' ? v : v && v.texto)));
      aula.secoes.exercicios.concat([aula.secoes.desafio.exercicio]).forEach((exId) => {
        const ex = C.exercicios[exId];
        adicionar(`${idioma}/${exId}`, textosDoExercicio(ex), ex.verificacao);
      });
    });
    const desafio = C.desafiosModulo[m.id];
    if (desafio) {
      adicionar(`${idioma}/${m.id}-desafio`, [desafio.introducao, desafio.programa, desafio.conferir]);
      desafio.exercicios.forEach((exId) => {
        const ex = C.exercicios[exId];
        adicionar(`${idioma}/${exId}`, textosDoExercicio(ex), ex.verificacao);
      });
    }
    const av = C.avaliacoes[m.id];
    if (av) av.banco.forEach((q) => adicionar(`${idioma}/${q.id}`, [q.enunciado, q.explicacao, ...(q.opcoes || []).map((o) => o.texto)], q.verificacao));
  });
});

/* ---------- Script em Elixir ---------- */

const literal = (s) => JSON.stringify(s).replace(/#\{/g, '\\#{');

const corpo = unidades.map((u) => {
  const partes = u.partes.map((p) => {
    if (p.lang === 'elixir') return `{:elixir, ${literal(p.codigo)}}`;
    const entradas = sessao(p.codigo).map((e) => `{${literal(e.codigo)}, ${literal(e.esperado)}}`).join(', ');
    return `{:iex, [${entradas}]}`;
  }).join(',\n      ');
  return `  {${literal(u.id)}, [\n      ${partes}\n  ]}`;
}).join(',\n');

const script = `
Application.ensure_all_started(:ex_unit)
Code.put_compiler_option(:ignore_module_conflict, true)

defmodule Verificador do
  def avaliar(codigo, vinculos) do
    {resultado, saida} =
      ExUnit.CaptureIO.with_io(fn ->
        try do
          {valor, novos} = Code.eval_string(codigo, vinculos)
          {:ok, valor, novos}
        rescue
          e -> {:erro, e}
        end
      end)
    {resultado, saida}
  end

  def normalizar(texto), do: texto |> String.split("\\n") |> Enum.map(&String.trim_trailing/1) |> Enum.join("\\n") |> String.trim()

  def sessao(entradas, id) do
    Enum.reduce(entradas, {[], []}, fn {codigo, esperado}, {vinculos, falhas} ->
      case avaliar(codigo, vinculos) do
        {{:ok, valor, novos}, saida} ->
          obtido = normalizar(saida <> inspect(valor, pretty: true, width: 80))
          cond do
            esperado == "" -> {novos, falhas}
            obtido == normalizar(esperado) -> {novos, falhas}
            # Funções anônimas aparecem como #Function<...>, com números que mudam a cada execução.
            String.starts_with?(esperado, "#Function<") and String.starts_with?(obtido, "#Function<") -> {novos, falhas}
            true -> {novos, ["#{id}: #{codigo}\\n    esperado: #{esperado}\\n    obtido:   #{obtido}" | falhas]}
          end

        {{:erro, e}, _saida} ->
          nome = "** (#{inspect(e.__struct__)})"
          if String.starts_with?(esperado, nome) do
            {vinculos, falhas}
          else
            {vinculos, ["#{id}: #{codigo}\\n    esperado: #{esperado}\\n    exceção:  #{nome} #{Exception.message(e)}" | falhas]}
          end
      end
    end)
    |> elem(1)
  end

  def unidade({id, partes}) do
    Enum.flat_map(partes, fn
      {:elixir, codigo} ->
        try do
          if String.contains?(codigo, "defmodule") do
            ExUnit.CaptureIO.capture_io(:stderr, fn -> Code.compile_string(codigo) end)
          else
            Code.string_to_quoted!(codigo)
          end
          []
        rescue
          e -> ["#{id}: bloco elixir não compila: #{Exception.message(e)}\\n#{codigo}"]
        end

      {:iex, entradas} ->
        sessao(entradas, id)
    end)
  end
end

unidades = [
${corpo}
]

falhas = Enum.flat_map(unidades, &Verificador.unidade/1)
Enum.each(falhas, &IO.puts("FALHA " <> &1))
IO.puts("UNIDADES #{length(unidades)} FALHAS #{length(falhas)}")
`;

const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'verificar-elixir-'));
const arquivo = path.join(pasta, 'verificar.exs');
fs.writeFileSync(arquivo, script);

let saida;
try {
  saida = execFileSync('elixir', [arquivo], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 26 });
} catch (erro) {
  console.error(erro.stdout || '', erro.stderr || '');
  console.error(`O script gerado está em ${arquivo}`);
  process.exit(1);
}
process.stdout.write(saida);

let falhasPython = 0;
pythons.forEach((p) => {
  try {
    execFileSync('python3', ['-I', '-c', p.codigo], { stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (erro) {
    falhasPython += 1;
    console.log(`FALHA ${p.id}: bloco python não roda\n${p.codigo}\n${erro.stderr}`);
  }
});
console.log(`PYTHON ${pythons.length} FALHAS ${falhasPython}`);

const m = saida.match(/UNIDADES (\d+) FALHAS (\d+)/);
const sessoes = unidades.reduce((s, u) => s + u.partes.filter((p) => p.lang === 'iex').length, 0);
console.log(`${sessoes} sessões do IEx e ${unidades.reduce((s, u) => s + u.partes.filter((p) => p.lang === 'elixir').length, 0)} blocos de código conferidos.`);
if (!m || Number(m[2]) > 0 || falhasPython > 0) process.exit(1);
