/*
 * en/elixir/glossario.js — terms introduced in Elixir Module 00. Same ids and
 * lessons as conteudo/elixir/glossario.js.
 */
(function (AC) {
  'use strict';

  const termos = {
    'maquina-virtual': ['Virtual machine', 'A program that runs intermediate code (bytecode) instead of processor instructions, like the BEAM and the JVM.', 'ex00-a01'],
    beam: ['BEAM', 'The Erlang virtual machine, where Elixir also runs. It runs bytecode and provides lightweight processes, isolation and distribution.', 'ex00-a01'],
    iex: ['IEx', 'Elixir\'s interactive shell: it evaluates one expression at a time and shows the result.', 'ex00-a01'],
    pseudocodigo: ['Pseudocode', 'A description of an algorithm in structured text, close to human language, independent of any programming language.', 'ex00-a02'],
    fluxograma: ['Flowchart', 'A drawing of an algorithm with symbols joined by arrows: oval, rectangle, diamond and parallelogram.', 'ex00-a02'],
    'teste-de-mesa': ['Desk check', 'Running an algorithm by hand, step by step, writing down the value of everything after each step.', 'ex00-a02'],
    'caso-limite': ['Edge case', 'An input at the boundary of what an algorithm accepts, like the empty list or zero, where bugs tend to show up.', 'ex00-a02'],
    'valor-logico': ['Boolean value', 'True or false. In Elixir, the atoms true and false.', 'ex00-a03'],
    'tabela-verdade': ['Truth table', 'A table with every combination of boolean values in an expression and the result of each one.', 'ex00-a03'],
    'curto-circuito': ['Short-circuit', 'Stopping the evaluation of a boolean expression once the result is decided: false and ... and true or ... skip the right side.', 'ex00-a03'],
    'pensamento-computacional': ['Computational thinking', 'A way of solving problems with decomposition, pattern recognition, abstraction and algorithms.', 'ex00-a03'],
    decomposicao: ['Decomposition', 'Breaking a big problem into smaller parts that are easier to solve.', 'ex00-a03'],
    abstracao: ['Abstraction', 'Leaving out the details that do not matter for the question you want to answer.', 'ex00-a03'],
    'tipo-de-dado': ['Data type', 'What a value can be and which operations make sense on it: integer, float, text, list...', 'ex00-a04'],
    variavel: ['Variable', 'A name that refers to a value. In Elixir, the value never changes; the name can be rebound to another value.', 'ex00-a04'],
    vinculacao: ['Binding', 'Tying a name to a value. In Elixir, it takes the place of assignment in imperative languages: the value is not changed.', 'ex00-a04'],
    'tipagem-dinamica': ['Dynamic typing', 'The type belongs to the value and is checked while the program runs; the same name can refer to values of different types.', 'ex00-a04'],
    'ponto-flutuante': ['Floating point (float)', 'A number with decimal places stored in binary, with limited precision: 0.1 + 0.2 is not exactly 0.3.', 'ex00-a04'],
    atomo: ['Atom', 'A constant whose name is its own value, like :ok and :error. true, false and nil are atoms too.', 'ex00-a04'],
    'estrutura-de-controle': ['Control structure', 'A way of deciding the order of steps: sequence, decision or repetition.', 'ex00-a05'],
    laco: ['Loop (repetition)', 'A structure that runs the same steps several times. In Elixir, done with Enum or recursion.', 'ex00-a05'],
    acumulador: ['Accumulator', 'A value carried from one step to the next in a repetition, like the running total in Enum.reduce.', 'ex00-a05'],
    'funcao-anonima': ['Anonymous function', 'A function with no name, written fn parameters -> body end, that can be bound to a name or passed as an argument.', 'ex00-a05'],
    paradigma: ['Programming paradigm', 'A style of organizing thought and code, such as imperative, object-oriented and functional.', 'ex00-a06'],
    'programacao-imperativa': ['Imperative programming', 'A paradigm in which a program is a sequence of commands that change state through assignments.', 'ex00-a06'],
    estado: ['State', 'The set of values a program holds at a given moment.', 'ex00-a06'],
    'objeto-oo': ['Object', 'In object orientation, a unit that bundles data (state) and behavior (methods).', 'ex00-a06'],
    encapsulamento: ['Encapsulation', 'Hiding an object\'s internal details behind its methods.', 'ex00-a06'],
    'programacao-declarativa': ['Declarative programming', 'A style in which you say what you want rather than how to do it, as in SQL and functional programming.', 'ex00-a06'],
    'programacao-funcional': ['Functional programming', 'A paradigm that builds programs from functions that take and return immutable values, keeping side effects apart.', 'ex00-a07'],
    imutabilidade: ['Immutability', 'The property of a value that never changes once created; "changing" it means creating a new value.', 'ex00-a07'],
    'funcao-pura': ['Pure function', 'A function that always returns the same result for the same inputs and has no side effects.', 'ex00-a07'],
    'efeito-colateral': ['Side effect', 'Something a function does besides returning a value: printing, writing a file, reading the clock, changing data.', 'ex00-a07'],
    'transparencia-referencial': ['Referential transparency', 'Being able to replace a function call with its result without changing the program. It holds for pure functions.', 'ex00-a07'],
    'funcao-de-ordem-superior': ['Higher-order function', 'A function that takes or returns other functions, like Enum.map.', 'ex00-a07'],
    'operador-pipe': ['Pipe operator (|>)', 'Passes the value on its left as the first argument of the function on its right: x |> f(a) is f(x, a).', 'ex00-a07'],
    recursao: ['Recursion', 'A technique in which a function calls itself with a smaller problem until it reaches a base case.', 'ex00-a08'],
    'caso-base': ['Base case', 'The input of a recursive function that is solved without another call, like factorial(0) or the empty list.', 'ex00-a08'],
    'pilha-de-chamadas': ['Call stack', 'Where the function calls still waiting for a result are kept, along with what is left to do in each.', 'ex00-a08'],
    'recursao-de-cauda': ['Tail recursion', 'Recursion in which the call is the last thing the function does; the BEAM does not need to keep anything on the stack.', 'ex00-a08'],
  };

  Object.entries(termos).forEach(([id, [termo, definicao, aula]]) => {
    if (AC.conteudos.en.glossario[id]) throw new Error(`Duplicate glossary term: ${id}`);
    AC.conteudos.en.glossario[id] = { id, termo, definicao, aula };
  });
})(globalThis.AC = globalThis.AC || {});
