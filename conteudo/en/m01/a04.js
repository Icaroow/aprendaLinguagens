/* Module 1, lesson 4 — Operating systems */
(function (AC) {
  'use strict';
  const { termo: t, nota, codigo } = AC.h.para('en');

  // Time slices in the diagram: which process uses the CPU in each slice.
  const fatias = ['n', 'm', 'e', 'n', 'm', 'e', 'n', 'e', 'm', 'n', 'e', 'm'];
  const linhaY = { n: 34, m: 84, e: 134 };
  const blocos = fatias
    .map((p, i) => `<rect class="d-bloco" x="${140 + i * 40}" y="${linhaY[p]}" width="36" height="30" rx="3"/>`)
    .join('');

  AC.util.registrarAula({
    id: 'm01-a04',
    modulo: 'm01',
    numero: 4,
    titulo: 'Operating systems',
    minutos: 25,
    backes: null,
    secoes: {
      objetivo: `
        <p>You will understand what an operating system does, the difference between a program and a process,
        how several programs seem to run at the same time, and how files are organized and located.</p>`,

      conceito: `
        <p>The <strong>${t('so', 'operating system')}</strong> (OS) is the software that manages the hardware and
        provides services to other programs. Examples: Windows, macOS, Linux (in distributions such as Ubuntu,
        Debian and Fedora), Android and iOS. The central part of the OS, which directly controls the processor,
        memory and devices, is the ${t('kernel', 'kernel')}.</p>

        <p>Its main jobs:</p>
        <ul>
          <li><strong>Managing processes.</strong> A ${t('processo', 'process')} is a running program. The text
          editor's file on the drive is a program; the editor open on your screen is a process.</li>
          <li><strong>Managing memory.</strong> Each process gets its own area of RAM, and the OS stops one from
          intruding on another's area.</li>
          <li><strong>Managing files.</strong> The ${t('sistema-arquivos', 'file system')} organizes storage into
          folders (also called directories) and files.</li>
          <li><strong>Managing devices.</strong> Through drivers, as you saw in lesson 2.</li>
          <li><strong>Providing an interface.</strong> Graphical (windows, icons) or text-based (the
          terminal).</li>
        </ul>`,

      funcionamento: `
        <p><strong>Multitasking.</strong> A CPU core executes one instruction from one process at a time. Even so,
        you listen to music while you browse. The secret is the OS ${t('escalonador', 'scheduler')}, which gives
        each process a time slice of a few milliseconds and switches between them so quickly that everything
        seems simultaneous. With several cores, some processes truly run at the same time, and the scheduler
        shares out the rest.</p>

        <p><strong>System calls.</strong> Ordinary programs are not allowed to touch the hardware directly. When a
        C program writes to the screen, it makes a request to the OS, called a
        ${t('chamada-sistema', 'system call')}. It is the OS that actually does the writing.</p>

        <p><strong>Memory protection.</strong> If a process tries to access memory that is not its own, the OS
        terminates it. In C you will meet this error as a <em>segmentation fault</em>. It looks scary, but it is
        the OS doing its job: protecting the other processes.</p>

        <p><strong>File paths.</strong> Every file has a ${t('caminho', 'path')} that says which folder it is
        in:</p>
        ${codigo(`
          Linux and macOS:  /home/ana/projects/hello.c
          Windows:          C:\\Users\\ana\\projects\\hello.c`, { lang: 'texto', titulo: 'The same file on different systems' })}
        <p>On Linux and macOS there is a single root, <code>/</code>, and folders are separated by slashes. On
        Windows each drive has a letter and folders are separated by backslashes.</p>`,

      exemplosSimples: `
        <p>You can see your computer's processes right now:</p>
        <ul>
          <li>Windows: Task Manager (shortcut <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>).</li>
          <li>macOS: the Activity Monitor app.</li>
          <li>Linux: the <code>top</code> command in the terminal, or your distribution's system monitor.</li>
        </ul>
        <p>Notice there are far more processes than open windows. Many are services of the OS itself, and
        browsers usually use several processes, one for each group of tabs.</p>`,

      exemplosPraticos: `
        <p><strong>A frozen program.</strong> When a program stops responding, ending it from the Task Manager
        works because the OS has authority over every process: it stops the process and reclaims the memory it
        was using.</p>

        <p><strong>The same program opened twice.</strong> Opening the editor twice, each with a document,
        usually creates two processes from a single program. Each process has its own memory, which is why one
        document does not interfere with the other.</p>

        ${nota('curiosidade', `<p>Android uses a Linux kernel. Linux also runs most of the internet's servers
        and the world's supercomputers. And it is written, for the most part, in C.</p>`)}`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 210" role="img" aria-labelledby="a04d-t a04d-d">
            <title id="a04d-t">One core, three processes</title>
            <desc id="a04d-d">A timeline with three processes: browser, music and editor. In each time slice only one of them uses the CPU, and the scheduler switches between them.</desc>
            <defs><marker id="a04d-p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="d-ponta" d="M0 0L10 5L0 10z"/></marker></defs>
            <text class="d-texto d-forte" x="20" y="54">Browser</text>
            <text class="d-texto d-forte" x="20" y="104">Music</text>
            <text class="d-texto d-forte" x="20" y="154">Editor</text>
            <line class="d-guia" x1="136" y1="49" x2="624" y2="49"/>
            <line class="d-guia" x1="136" y1="99" x2="624" y2="99"/>
            <line class="d-guia" x1="136" y1="149" x2="624" y2="149"/>
            ${blocos}
            <path class="d-seta" d="M140 186H620" marker-end="url(#a04d-p)"/>
            <text class="d-texto-2" x="140" y="204">time (each block: a few milliseconds)</text>
          </svg>
          <figcaption>In each time slice only one process uses the core. The switching is so fast that, to you, all three seem to run together.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Thinking the operating system is the graphical interface.</strong> The interface is just one
          part; many Linux servers have no graphical interface at all.</li>
          <li><strong>Using program and process as synonyms.</strong> A program is the file with the instructions;
          a process is that program running. One program can give rise to several processes.</li>
          <li><strong>Thinking a "segmentation fault" is a hardware defect.</strong> It is the OS ending a process
          that tried to access memory that does not belong to it. The error is in the program.</li>
          <li><strong>Mixing up path separators between systems.</strong> <code>C:\\Users</code> only makes sense
          on Windows; <code>/home</code>, on Linux.</li>
        </ul>`,

      exercicios: ['m01-a04-e01', 'm01-a04-e02', 'm01-a04-e03', 'm01-a04-e04'],

      desafio: {
        exercicio: 'm01-a04-d1',
        texto: '<p>Apply the difference between a program and a process to a concrete situation.</p>',
      },

      resumo: `
        <ul>
          <li>The OS manages processes, memory, files and devices, and provides an interface.</li>
          <li>A process is a running program; one program can give rise to several processes.</li>
          <li>The scheduler takes turns giving processes the CPU, creating the illusion of simultaneity.</li>
          <li>Programs ask the OS for services through system calls.</li>
          <li>The OS protects each process's memory; in C, breaking that rule causes a segmentation fault.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a04-e01',
      tipo: 'multipla',
      conceito: 'Program and process',
      dificuldade: 1,
      enunciado: '<p>What is the difference between a program and a process?</p>',
      opcoes: [
        { texto: 'A program is the file with the instructions; a process is that program running, with its own memory area.', correta: true },
        { texto: 'They are synonyms.', feedback: 'They are different things: one sits idle on the drive, the other is running.' },
        { texto: 'A process is the file; a program is the execution.', feedback: 'It is the other way around.' },
        { texto: 'A process is a concept that only exists on Linux.', feedback: 'Every modern operating system works with processes.' },
      ],
      dicas: [
        'One of them exists even when the computer is off.',
        'The other only exists while it is running.',
        'How many processes does opening the same program twice create?',
      ],
      explicacao: '<p>The program is the file in storage. The process is that program loaded into memory and running, with its own state.</p>',
    },
    {
      id: 'm01-a04-e02',
      tipo: 'vf',
      conceito: 'What the operating system does',
      dificuldade: 2,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'With a single core, the impression of several programs running at once comes from the OS switching the CPU between them very quickly.', valor: true, explicacao: 'That is the scheduler\'s job.' },
        { texto: 'Android uses a Linux kernel.', valor: true, explicacao: 'Yes, Google built the rest of the system on top of it.' },
        { texto: 'Every operating system needs a graphical interface.', valor: false, explicacao: 'Many servers run with a terminal only.' },
        { texto: 'When a program tries to access memory that does not belong to it, the OS can terminate it.', valor: true, explicacao: 'That is memory protection.' },
      ],
      dicas: [
        'Reread the part about multitasking.',
        'Think of internet servers: does anyone need to see windows on them?',
        'Three statements are true.',
      ],
      explicacao: '<p>True, true, false, true. The graphical interface is optional.</p>',
    },
    {
      id: 'm01-a04-e03',
      tipo: 'lacunas',
      conceito: 'What the operating system does',
      dificuldade: 2,
      enunciado: '<p>Complete the operating system\'s jobs.</p>',
      formato: 'html',
      modelo: '<p>The OS shares the {{0}} time among processes, keeps each one\'s {{1}} separate, organizes {{2}} into folders and controls devices through {{3}}.</p>',
      lacunas: [
        { aceitas: ['CPU'], opcoes: ['CPU', 'memory', 'files', 'drivers', 'compilers'] },
        { aceitas: ['memory'], opcoes: ['CPU', 'memory', 'files', 'drivers', 'compilers'] },
        { aceitas: ['files'], opcoes: ['CPU', 'memory', 'files', 'drivers', 'compilers'] },
        { aceitas: ['drivers'], opcoes: ['CPU', 'memory', 'files', 'drivers', 'compilers'] },
      ],
      dicas: [
        'One job is about time, another about space.',
        'Folders organize what?',
        'Compilers are not a tool the OS uses to control devices.',
      ],
      explicacao: '<p>CPU, memory, files and drivers: the four areas the OS manages.</p>',
    },
    {
      id: 'm01-a04-e04',
      tipo: 'multipla',
      conceito: 'File paths',
      dificuldade: 1,
      enunciado: '<p>In the path <code>/home/ana/projects/hello.c</code>, what is <code>hello.c</code>?</p>',
      opcoes: [
        { texto: 'The file name.', correta: true },
        { texto: 'The folder the file is in.', feedback: 'The folder is projects, just before it.' },
        { texto: 'The user name.', feedback: 'The user appears in /home/ana.' },
        { texto: 'The drive the file is on.', feedback: 'On Linux, drives do not appear as letters in the path.' },
      ],
      dicas: [
        'A path goes from the most general to the most specific.',
        'The last piece is the thing you are looking for.',
        'The .c extension marks a C source code file.',
      ],
      explicacao: '<p>The last component of the path is the file name: <code>hello.c</code>. Before it come the folders: <code>/</code>, <code>home</code>, <code>ana</code> and <code>projects</code>.</p>',
    },
    {
      id: 'm01-a04-d1',
      tipo: 'multipla',
      conceito: 'Program and process',
      dificuldade: 3,
      enunciado: '<p>An editor opens each new window as a new process. You open the editor twice, with different documents. How many editor programs and how many editor processes are there?</p>',
      opcoes: [
        { texto: '1 program and 2 processes.', correta: true },
        { texto: '2 programs and 2 processes.', feedback: 'There is still only one editor file on the drive.' },
        { texto: '2 programs and 1 process.', feedback: 'You swapped them: what multiplies when you open it again is the execution.' },
        { texto: '1 program and 1 process.', feedback: 'The question says each window is a new process.' },
      ],
      dicas: [
        'How many editor files are there on the drive?',
        'Each separate execution is a process.',
        'The question says each window becomes a process.',
      ],
      explicacao: '<p>There is a single program (the editor\'s file) and two executions of it, each with its own memory: two processes. Some applications reuse one process for several windows, which is why the question spelled out the behavior.</p>',
    },
  ], 'en');
})(globalThis.AC);
