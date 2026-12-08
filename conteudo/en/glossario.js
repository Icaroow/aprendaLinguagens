/*
 * en/glossario.js — the glossary in English. Same ids and lessons as
 * conteudo/glossario.js.
 */
(function (AC) {
  'use strict';

  const termos = {
    computacao: ['Computing', 'Processing information by following precise rules: data comes in, gets transformed, and a result comes out.', 'm01-a01'],
    algoritmo: ['Algorithm', 'A finite sequence of precise, unambiguous steps that solves a problem.', 'm01-a01'],
    programa: ['Program', 'An algorithm written in a language a computer can run, either directly or after being translated.', 'm01-a01'],
    programacao: ['Programming', 'The work of understanding a problem, designing a solution, writing it as a program, testing it and fixing it.', 'm01-a01'],
    entrada: ['Input', 'Data a program receives from the outside world: what is typed, read from a file, picked up by a sensor.', 'm01-a01'],
    processamento: ['Processing', 'The operations a program performs on its input data to reach the result.', 'm01-a01'],
    saida: ['Output', 'The result a program delivers: text on the screen, a saved file, a sound, a signal to another device.', 'm01-a01'],
    hardware: ['Hardware', 'The physical part of a computer: processor, memory, motherboard, drives, keyboard, screen.', 'm01-a02'],
    software: ['Software', 'Programs: sets of instructions and data that tell the hardware what to do.', 'm01-a02'],
    firmware: ['Firmware', 'Software stored on a chip in the device itself, such as the motherboard\'s UEFI, which starts the computer.', 'm01-a02'],
    periferico: ['Peripheral', 'A device connected to the computer for data input or output: keyboard, mouse, monitor, printer.', 'm01-a02'],
    driver: ['Driver', 'Software that teaches the operating system how to control a specific piece of hardware.', 'm01-a02'],
    arquitetura: ['Processor architecture', 'The instruction set a family of processors understands, such as x86-64 (PCs) and ARM (phones and recent Macs).', 'm01-a02'],
    cpu: ['CPU (processor)', 'Central processing unit: the component that fetches, decodes and executes program instructions.', 'm01-a03'],
    registrador: ['Register', 'A small storage slot inside the CPU, the fastest in the computer, used for the operations in progress.', 'm01-a03'],
    ula: ['ALU', 'Arithmetic logic unit: the part of the CPU that does arithmetic and comparisons.', 'm01-a03'],
    pc: ['Program counter (PC)', 'The register that holds the address of the next instruction to fetch from memory.', 'm01-a03'],
    clock: ['Clock', 'The signal that sets the CPU\'s pace. 3 GHz means 3 billion cycles per second.', 'm01-a03'],
    nucleo: ['Core', 'A complete execution unit inside a processor. With several cores, several instructions truly run at the same time.', 'm01-a03'],
    ram: ['RAM', 'Main memory: it holds running programs and their data. It is fast and volatile.', 'm01-a03'],
    volatil: ['Volatile', 'Losing its contents when the power is switched off, as RAM does.', 'm01-a03'],
    endereco: ['Memory address', 'A number that identifies each location in memory, like a house number on a street.', 'm01-a03'],
    armazenamento: ['Storage', 'A device that keeps data permanently, even when switched off: SSD, hard drive, USB stick.', 'm01-a03'],
    cache: ['Cache memory', 'Small, very fast memory inside or near the CPU that keeps copies of the most frequently used data.', 'm01-a03'],
    bit: ['Bit', 'The smallest unit of information: it is either 0 or 1.', 'm01-a03'],
    byte: ['Byte', 'A group of 8 bits. It is the unit used to measure memory and files.', 'm01-a03'],
    so: ['Operating system', 'Software that manages the hardware and provides services to programs: Windows, macOS, Linux, Android, iOS.', 'm01-a04'],
    kernel: ['Kernel', 'The central part of the operating system, which directly controls the processor, memory and devices.', 'm01-a04'],
    processo: ['Process', 'A running program, with its own memory area and its own state.', 'm01-a04'],
    escalonador: ['Scheduler', 'The part of the operating system that decides which process uses the CPU at each moment.', 'm01-a04'],
    'sistema-arquivos': ['File system', 'The way the operating system organizes files and folders in storage.', 'm01-a04'],
    caminho: ['Path', 'A file\'s address in the folder tree, such as /home/ana/hello.c or C:\\Users\\ana\\hello.c.', 'm01-a04'],
    'chamada-sistema': ['System call', 'A request a program makes to the operating system, for example to write to the screen or open a file.', 'm01-a04'],
    'codigo-maquina': ['Machine code', 'Binary instructions the processor executes directly. Each architecture has its own.', 'm01-a05'],
    assembly: ['Assembly', 'The text form of machine code, with short names for each instruction (mov, add). It is also specific to each architecture.', 'm01-a05'],
    'alto-nivel': ['High-level language', 'A language closer to human reasoning than to the hardware, such as C, Python and Java.', 'm01-a05'],
    'baixo-nivel': ['Low-level language', 'A language close to the hardware: machine code and assembly.', 'm01-a05'],
    sintaxe: ['Syntax', 'The writing rules of a language: which symbols to use and in what order.', 'm01-a05'],
    semantica: ['Semantics', 'The meaning of what was written: what the program actually does.', 'm01-a05'],
    'erro-logica': ['Logic error', 'An error where the program is valid and runs, but does something other than what was intended.', 'm01-a05'],
    'codigo-fonte': ['Source code', 'The text of a program written in a programming language, such as a .c file.', 'm01-a06'],
    compilador: ['Compiler', 'A program that translates all of the source code into machine code, producing an executable. Examples: GCC and Clang.', 'm01-a06'],
    interpretador: ['Interpreter', 'A program that reads code and runs it as it reads, without producing a separate executable.', 'm01-a06'],
    executavel: ['Executable', 'A file with machine code ready for the operating system to load and run.', 'm01-a06'],
    bytecode: ['Bytecode', 'Intermediate code, simpler than source code, run by a virtual machine (like Java\'s) or an interpreter.', 'm01-a06'],
    preprocessador: ['Preprocessor', 'The first stage of compiling C: it handles the lines that start with #, such as #include.', 'm01-a07'],
    montador: ['Assembler', 'A program that translates assembly into machine code, producing an object file.', 'm01-a07'],
    ligador: ['Linker', 'A program that combines object files and libraries into a single executable.', 'm01-a07'],
    objeto: ['Object file', 'A file (.o) with the machine code for one part of the program, not yet complete enough to run on its own.', 'm01-a07'],
    'biblioteca-padrao': ['Standard library', 'The set of functions that comes with every C implementation, such as printf, scanf and malloc.', 'm01-a07'],
    'codigo-saida': ['Exit code', 'A number a program hands to the operating system when it ends. By convention, 0 means success.', 'm01-a07'],
    main: ['main', 'The function where a C program starts running.', 'm01-a08'],
    cabecalho: ['Header file', 'A .h file with declarations of functions and types, included with #include. Example: stdio.h.', 'm01-a08'],
    printf: ['printf', 'A standard library function that writes formatted text to standard output, usually the terminal.', 'm01-a08'],
    'sequencia-escape': ['Escape sequence', 'A combination starting with \\ that stands for a special character inside text, such as \\n (newline).', 'm01-a08'],
    'padrao-c': ['C language standard', 'The ISO document that defines the language. Versions: C89/C90, C99, C11, C17 and C23.', 'm01-a08'],
  };

  Object.entries(termos).forEach(([id, [termo, definicao, aula]]) => {
    AC.conteudos.en.glossario[id] = { id, termo, definicao, aula };
  });
})(globalThis.AC = globalThis.AC || {});
