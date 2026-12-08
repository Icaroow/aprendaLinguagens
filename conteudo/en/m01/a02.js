/* Module 1, lesson 2 — Hardware and software */
(function (AC) {
  'use strict';
  const { termo: t, nota } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'm01-a02',
    modulo: 'm01',
    numero: 2,
    titulo: 'Hardware and software',
    minutos: 20,
    backes: null,
    secoes: {
      objetivo: `
        <p>You will tell hardware apart from software, recognize the main kinds of device and understand the
        layers that sit between you and the circuitry: applications, operating system, firmware and hardware.</p>`,

      conceito: `
        <p><strong>${t('hardware', 'Hardware')}</strong> is everything physical in the computer: processor,
        memory, motherboard, drive, keyboard, screen, cables. You can touch it.</p>

        <p><strong>${t('software', 'Software')}</strong> is the programs: instructions that tell the hardware what
        to do. The browser, the operating system and a game are software. You cannot touch it, but it is stored
        in the hardware in the form of bits.</p>

        <p>In between sits <strong>${t('firmware', 'firmware')}</strong>: software stored on a chip in the device
        itself. The motherboard firmware (called UEFI on today's computers, BIOS on older ones) is the first
        program to run when you switch the computer on; it tests the hardware and loads the operating
        system.</p>

        <p>The devices connected to the computer are its ${t('periferico', 'peripherals')}:</p>
        <ul>
          <li><strong>input</strong> devices: keyboard, mouse, microphone, camera, scanner;</li>
          <li><strong>output</strong> devices: monitor, speaker, printer;</li>
          <li><strong>input and output</strong> devices: touchscreen, USB stick, network card.</li>
        </ul>`,

      funcionamento: `
        <p>Ordinary programs do not talk to the hardware directly. They ask the operating system for services,
        and it talks to each device through a ${t('driver', 'driver')}: a piece of software that knows how to
        control that specific model of keyboard, graphics card or printer.</p>

        <p>Follow the path of a key press:</p>
        <ol>
          <li>The keyboard (hardware) produces an electrical signal that identifies the key.</li>
          <li>The keyboard driver, part of the operating system, translates the signal into "the letter a was
          typed".</li>
          <li>The operating system hands that information to the program in the foreground.</li>
          <li>The program decides what to do (insert the letter into the text, for example) and asks the
          operating system to redraw the screen.</li>
          <li>The video driver turns that request into signals for the graphics card, which lights up the
          pixels.</li>
        </ol>
        <p>This split into layers is what lets the same text editor work with thousands of different keyboard
        models: the editor only knows the operating system, and each driver takes care of its own
        device.</p>`,

      exemplosSimples: `
        <p>On your phone:</p>
        <ul>
          <li>Hardware: screen, battery, camera, processor, memory, antenna.</li>
          <li>Software: Android or iOS (the operating system), a messaging app, your bank's app.</li>
          <li>Firmware: the startup program and the one running inside the modem that talks to the carrier.</li>
        </ul>
        <p>A photo saved on your phone is not software: it is data. Software is instructions; data is what the
        instructions work on. Both, however, are stored the same way: as bits.</p>`,

      exemplosPraticos: `
        <p><strong>Slow computer: hardware or software?</strong> Often it is software: too many programs running
        at once, a stuck process hogging the processor. Sometimes it is hardware: too little memory for what you
        use, an old drive. Knowing the difference saves you from replacing parts for nothing.</p>

        <p><strong>Why won't a Windows program open on a phone?</strong> For two reasons. The program asks
        Windows for services, and Android offers different ones. And, as a rule, the program was translated into
        the instructions of a different ${t('arquitetura', 'processor architecture')}: PCs usually use x86-64, and
        phones use ARM. The instructions of one are not the instructions of the other.</p>

        ${nota('curiosidade', `<p>Macs with Apple chips (M1 onward) use ARM processors. To run older programs
        built for x86-64, Apple created Rosetta 2, which translates those instructions into ARM. It is a great
        demonstration that the same program has to be "spoken" in each processor's own language.</p>`)}`,

      visualizacao: `
        <figure class="diagrama-fig">
          <svg class="diagrama" viewBox="0 0 640 236" role="img" aria-labelledby="a02d-t a02d-d">
            <title id="a02d-t">Layers between you and the circuitry</title>
            <desc id="a02d-d">Four stacked bands, from top to bottom: applications, operating system with kernel and drivers, firmware and hardware.</desc>
            <rect class="d-caixa" x="20" y="12" width="600" height="46" rx="6"/>
            <rect class="d-caixa d-destaque" x="20" y="66" width="600" height="46" rx="6"/>
            <rect class="d-caixa" x="20" y="120" width="600" height="46" rx="6"/>
            <rect class="d-caixa" x="20" y="174" width="600" height="46" rx="6"/>
            <text class="d-texto d-forte" x="38" y="40">Applications</text>
            <text class="d-texto-2" x="604" y="40" text-anchor="end">browser, editor, games, this site</text>
            <text class="d-texto d-forte" x="38" y="94">Operating system</text>
            <text class="d-texto-2" x="604" y="94" text-anchor="end">kernel and drivers</text>
            <text class="d-texto d-forte" x="38" y="148">Firmware</text>
            <text class="d-texto-2" x="604" y="148" text-anchor="end">UEFI: starts the computer</text>
            <text class="d-texto d-forte" x="38" y="202">Hardware</text>
            <text class="d-texto-2" x="604" y="202" text-anchor="end">processor, memory, drives, keyboard, screen</text>
          </svg>
          <figcaption>Each layer uses the services of the layer below. Applications ask the operating system; it controls the hardware through drivers.</figcaption>
        </figure>`,

      errosComuns: `
        <ul>
          <li><strong>Thinking software is only what you install.</strong> The operating system, drivers and
          firmware are software too.</li>
          <li><strong>Calling data software.</strong> Photos, music and documents are data. Software is what opens,
          edits and displays that data.</li>
          <li><strong>Thinking a driver is a part.</strong> A driver is software; the part is the device it
          controls.</li>
          <li><strong>Assuming every program runs on any device.</strong> It depends on the operating system and
          the processor architecture it was built for.</li>
        </ul>`,

      exercicios: ['m01-a02-e01', 'm01-a02-e02', 'm01-a02-e03', 'm01-a02-e04'],

      desafio: {
        exercicio: 'm01-a02-d1',
        texto: '<p>Put together what you learned about layers and architectures to explain a common situation.</p>',
      },

      resumo: `
        <ul>
          <li>Hardware is the physical part; software is the instructions; firmware is software stored on a chip in the device.</li>
          <li>Peripherals can be input devices, output devices or both.</li>
          <li>Applications ask the operating system for services, and it controls the hardware through drivers.</li>
          <li>A program depends on the operating system and the processor architecture it was built for.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a02-e01',
      tipo: 'multipla',
      conceito: 'Hardware and software',
      dificuldade: 1,
      enunciado: '<p>Which of these is hardware?</p>',
      opcoes: [
        { texto: 'RAM', correta: true },
        { texto: 'Operating system', feedback: 'The operating system is a program, so it is software.' },
        { texto: 'Web browser', feedback: 'The browser is an application: software.' },
        { texto: 'Video driver', feedback: 'The driver is the software that controls the graphics card. The card is hardware; the driver is not.' },
      ],
      dicas: [
        'Hardware is what you can touch.',
        'Three of the options are programs.',
        'A driver controls a part, but it is not the part.',
      ],
      explicacao: '<p>RAM is a physical component, so it is hardware. The operating system, the browser and the driver are programs.</p>',
    },
    {
      id: 'm01-a02-e02',
      tipo: 'vf',
      conceito: 'Layers and peripherals',
      dificuldade: 2,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'Firmware is software stored on a chip in the device itself.', valor: true, explicacao: 'Like the motherboard\'s UEFI.' },
        { texto: 'A speaker is an input device.', valor: false, explicacao: 'It produces sound: it is an output device.' },
        { texto: 'Ordinary applications reach the hardware by asking the operating system for services.', valor: true, explicacao: 'The operating system bridges the gap through drivers.' },
        { texto: 'A photo saved on the computer is software.', valor: false, explicacao: 'It is data. Software is instructions.' },
      ],
      dicas: [
        'Think about which way information flows in each peripheral.',
        'Remember the difference between instructions and data.',
        'Two statements are true.',
      ],
      explicacao: '<p>True, false, true, false. The speaker is an output device and the photo is data.</p>',
    },
    {
      id: 'm01-a02-e03',
      tipo: 'lacunas',
      conceito: 'Path of a key press',
      dificuldade: 2,
      enunciado: '<p>Complete the path of a key press.</p>',
      formato: 'html',
      modelo: '<p>The {{0}} produces an electrical signal. The keyboard {{1}}, part of the operating system, translates that signal into a letter. The {{2}} in use decides what to do with it.</p>',
      lacunas: [
        { aceitas: ['keyboard'], opcoes: ['keyboard', 'driver', 'application', 'monitor', 'firmware'] },
        { aceitas: ['driver'], opcoes: ['keyboard', 'driver', 'application', 'monitor', 'firmware'] },
        { aceitas: ['application'], opcoes: ['keyboard', 'driver', 'application', 'monitor', 'firmware'] },
      ],
      dicas: [
        'The path starts in the hardware and ends in the program you are using.',
        'What knows how to translate the signals of a specific device is a specialized piece of software.',
        'The monitor and the firmware do not appear on this path.',
      ],
      explicacao: '<p>Keyboard (hardware) → driver (operating system software) → application (which decides what to do with the letter).</p>',
    },
    {
      id: 'm01-a02-e04',
      tipo: 'ordenar',
      conceito: 'Layers of the computer',
      dificuldade: 2,
      enunciado: '<p>Order the layers from the one closest to you to the one closest to the circuitry.</p>',
      itens: ['Applications', 'Operating system', 'Firmware', 'Hardware'],
      dicas: [
        'You interact directly with applications.',
        'The hardware is the physical foundation of everything.',
        'Firmware is stored in the hardware and is what starts the operating system.',
      ],
      explicacao: '<p>Applications, operating system, firmware and hardware. Each layer uses the services of the one below it.</p>',
    },
    {
      id: 'm01-a02-d1',
      tipo: 'multipla',
      conceito: 'Software, operating system and architecture',
      dificuldade: 3,
      enunciado: '<p>You have a game installed on a Windows PC. You copy the game\'s file to an Android phone and try to open it. It does not work. What is the most precise explanation?</p>',
      opcoes: [
        { texto: 'The phone has less memory than the PC.', feedback: 'That may well be true, but it does not explain it: even with plenty of memory, the file would not open.' },
        { texto: 'The game asks Windows for services and was translated for a different processor architecture, so neither the services nor the instructions exist on the phone.', correta: true },
        { texto: 'Games do not work on phones.', feedback: 'There are plenty of phone games; they are built for the phone\'s system and processor.' },
        { texto: 'The file got corrupted while copying.', feedback: 'Even a perfect copy would not work. The problem is what the program was built for.' },
      ],
      dicas: [
        'Think of the two things a program depends on.',
        'One of them is the operating system it asks for services.',
        'The other is the processor whose instructions it uses.',
      ],
      explicacao: '<p>A program depends on the operating system (whose services it calls) and on the processor architecture (whose instructions it contains). Windows on x86-64 and Android on ARM differ in both.</p>',
    },
  ], 'en');
})(globalThis.AC);
