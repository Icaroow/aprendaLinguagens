/* Module 1, lesson 3 — Inside the computer: CPU, memory and storage */
(function (AC) {
  'use strict';
  const { termo: t, nota, widget } = AC.h.para('en');

  AC.util.registrarAula({
    id: 'm01-a03',
    modulo: 'm01',
    numero: 3,
    titulo: 'Inside the computer: CPU, memory and storage',
    minutos: 30,
    backes: null,
    secoes: {
      objetivo: `
        <p>You will understand the role of the processor, RAM and storage, and follow, step by step, how a CPU
        runs a program. This lesson is the foundation for everything that comes later about memory and pointers
        in C.</p>`,

      conceito: `
        <p>The <strong>${t('cpu', 'CPU')}</strong> (processor) executes instructions. Inside it are the
        ${t('registrador', 'registers')}, small and very fast storage slots; the
        ${t('ula', 'ALU')}, which does arithmetic and comparisons; and the control unit, which coordinates
        everything. The pace is set by the ${t('clock', 'clock')}: a 3 GHz processor performs 3 billion cycles
        per second. Today's processors have several ${t('nucleo', 'cores')}, each able to execute instructions on
        its own.</p>

        <p><strong>${t('ram', 'RAM')}</strong> holds the programs that are running and the data they use. It is
        fast but ${t('volatil', 'volatile')}: power off, contents gone. Picture RAM as a very long street of
        numbered boxes. Each box holds 1 ${t('byte', 'byte')} and its number is its
        ${t('endereco', 'address')}. This idea of an address will come back in a big way when you study
        pointers.</p>

        <p><strong>${t('armazenamento', 'Storage')}</strong> (SSD, hard drive, USB stick) keeps files
        permanently. It is much larger and much slower than RAM.</p>

        <p>All of this is measured in bits and bytes. A ${t('bit', 'bit')} is either 0 or 1; a byte has 8 bits.
        Larger amounts use prefixes: kilobyte (KB), megabyte (MB), gigabyte (GB), terabyte (TB).</p>

        ${nota('atencao', `<p>There is a historical ambiguity: 1 KB can mean 1000 bytes (the International
        System of Units) or 1024 bytes. To avoid confusion, the KiB (kibibyte) was created, which is exactly
        1024 bytes. You will see where 1024 comes from in Module 8, when you study the binary system.</p>`)}`,

      funcionamento: `
        <p>The CPU endlessly repeats a three-phase cycle called the <strong>fetch-decode-execute
        cycle</strong>:</p>
        <ol>
          <li><strong>Fetch</strong>: the CPU reads from memory the instruction at the address held in the
          ${t('pc', 'program counter (PC)')}, copies that instruction into an internal register and moves the PC
          on to the next one.</li>
          <li><strong>Decode</strong>: the control unit works out what the instruction asks for: add, copy,
          compare, jump.</li>
          <li><strong>Execute</strong>: the operation happens, and the result goes to a register or to
          memory.</li>
        </ol>
        <p>Notice one fundamental detail: instructions and data live in the same memory. The CPU only knows that
        something is an instruction because the PC pointed there. This model is called the von Neumann
        architecture and, with refinements, is still used today.</p>

        <p>Memories form a hierarchy: the faster, the smaller and more expensive.</p>
        <div class="tabela-rolavel"><table>
          <caption>Memory hierarchy (rough orders of magnitude)</caption>
          <thead><tr><th scope="col">Where</th><th scope="col">Typical size</th><th scope="col">Access time</th><th scope="col">Lost at power-off?</th></tr></thead>
          <tbody>
            <tr><th scope="row">Registers</th><td>A few dozen, 8 bytes each</td><td>Under 1 nanosecond</td><td>Yes</td></tr>
            <tr><th scope="row">${t('cache', 'Cache')}</th><td>From KB to tens of MB</td><td>1 to 10 nanoseconds</td><td>Yes</td></tr>
            <tr><th scope="row">RAM</th><td>8 to 64 GB</td><td>About 100 nanoseconds</td><td>Yes</td></tr>
            <tr><th scope="row">SSD</th><td>256 GB to a few TB</td><td>Tens of microseconds</td><td>No</td></tr>
            <tr><th scope="row">Hard disk drive</th><td>Several TB</td><td>A few milliseconds</td><td>No</td></tr>
          </tbody>
        </table></div>
        <p>A nanosecond is a billionth of a second. From register to hard drive, the time difference is a factor
        of millions. That is why a program has to be in RAM to run: reading each instruction from the drive
        would be far too slow.</p>`,

      exemplosSimples: `
        <p>A kitchen analogy helps the roles stick:</p>
        <ul>
          <li>The <strong>CPU</strong> is the cook: it does the operations, one at a time, very quickly.</li>
          <li>The <strong>registers</strong> are the hands: they hold what is being used right now.</li>
          <li><strong>RAM</strong> is the countertop: quick to reach, but limited and wiped clean at the end of the day.</li>
          <li><strong>Storage</strong> is the pantry: it holds a lot and nothing gets lost, but fetching something from it takes time.</li>
        </ul>
        <p>Every analogy has limits. This one does not show, for example, that the "recipe" (the program) also
        sits on the countertop, alongside the ingredients (the data).</p>`,

      exemplosPraticos: `
        <p><strong>Opening a program.</strong> The program is stored on the SSD. When you open it, the operating
        system copies its instructions into RAM, and only then does the CPU start executing them. That is why
        opening a large program takes a moment, while using it afterwards is fast.</p>

        <p><strong>Lost work.</strong> You type for an hour without saving and the power goes out. The text was
        only in RAM, which is volatile. "Saving" means copying from RAM to storage.</p>

        <p><strong>Lots of open tabs.</strong> Each browser tab takes up RAM. When RAM runs out, the operating
        system starts using part of the drive as an extension of memory, and everything slows down, because the
        drive is much slower than RAM.</p>`,

      visualizacao: `
        <p>This is a toy computer, deliberately simplified: 16 memory addresses, two data registers (A and B),
        the PC and the IR (instruction register, which holds the current instruction). The instructions use short
        English names. Step through it phase by phase and watch what changes at each step.</p>
        ${widget('cpu', { programas: 'somar,contagem' })}`,

      errosComuns: `
        <ul>
          <li><strong>Confusing memory with storage.</strong> "A phone with 128 GB of memory" is talking about
          storage. The RAM in the same phone is usually 4 to 12 GB.</li>
          <li><strong>Thinking the CPU stores your files.</strong> In its registers it only keeps what it is using
          at that instant.</li>
          <li><strong>Thinking more GHz always means faster.</strong> The number of cores, the cache size and how
          many instructions fit in each cycle matter as much as the clock.</li>
          <li><strong>Thinking RAM keeps things forever.</strong> It is volatile; whatever needs to survive has to
          go to storage.</li>
        </ul>`,

      exercicios: ['m01-a03-e01', 'm01-a03-e02', 'm01-a03-e03', 'm01-a03-e04'],

      desafio: {
        exercicio: 'm01-a03-d1',
        texto: `<p>Use the simulator in the Visualization section, but only after you answer: the goal is to
        predict the result before you see it. Predicting and then checking is exactly the "desk check" you will
        practice in Module 2.</p>`,
      },

      resumo: `
        <ul>
          <li>The CPU executes instructions in fetch, decode and execute cycles.</li>
          <li>The PC holds the address of the next instruction; registers hold the values in use.</li>
          <li>RAM holds running programs and their data; every byte has an address; it is volatile.</li>
          <li>Storage is permanent, larger and much slower than RAM.</li>
          <li>Instructions and data share the same memory.</li>
        </ul>`,
    },
  }, [
    {
      id: 'm01-a03-e01',
      tipo: 'multipla',
      conceito: 'RAM volatility',
      dificuldade: 1,
      enunciado: '<p>You were typing an assignment without saving and the power went out. Why was the text lost?</p>',
      opcoes: [
        { texto: 'The text was only in RAM, which loses its contents without power.', correta: true },
        { texto: 'The SSD erased the file when it switched off.', feedback: 'The SSD is not volatile. And the text never even reached it, because it was not saved.' },
        { texto: 'The CPU erases everything it has processed.', feedback: 'The CPU is not where the text was being kept.' },
        { texto: 'The operating system deleted the text for safety.', feedback: 'Nothing was deleted. The text simply never went to storage.' },
      ],
      dicas: [
        'Where does a document live while you are editing it?',
        'Which memory is volatile?',
        'Saving means copying from RAM to where?',
      ],
      explicacao: '<p>While you edit, the text lives in RAM. Without saving, it was never copied to storage, and RAM loses everything when the power goes.</p>',
    },
    {
      id: 'm01-a03-e02',
      tipo: 'lacunas',
      conceito: 'CPU cycle',
      dificuldade: 1,
      enunciado: '<p>Complete the three phases of the CPU cycle.</p>',
      formato: 'html',
      modelo: '<p>First the CPU {{0}} the instruction from memory. Then it {{1}} it to work out what it asks for. Finally, it {{2}} it.</p>',
      lacunas: [
        { aceitas: ['fetches'], opcoes: ['fetches', 'decodes', 'executes', 'stores', 'compiles'] },
        { aceitas: ['decodes'], opcoes: ['fetches', 'decodes', 'executes', 'stores', 'compiles'] },
        { aceitas: ['executes'], opcoes: ['fetches', 'decodes', 'executes', 'stores', 'compiles'] },
      ],
      dicas: [
        'The name of the cycle already lists the three phases.',
        'Before it can understand an instruction, the CPU has to have it in hand.',
        'Compiling is not the CPU\'s job while a program runs.',
      ],
      explicacao: '<p>Fetches, decodes and executes. This cycle repeats billions of times per second.</p>',
    },
    {
      id: 'm01-a03-e03',
      tipo: 'vf',
      conceito: 'Components and units',
      dificuldade: 2,
      enunciado: '<p>Mark true or false.</p>',
      afirmacoes: [
        { texto: 'A byte is made up of 8 bits.', valor: true, explicacao: 'That is the definition used by practically every computer today.' },
        { texto: 'The program counter (PC) holds the address of the next instruction to fetch.', valor: true, explicacao: 'That is how the CPU knows where it is in the program.' },
        { texto: 'An SSD is faster than RAM.', valor: false, explicacao: 'RAM is hundreds of times faster.' },
        { texto: 'Registers are located inside the CPU.', valor: true, explicacao: 'That is why they are the fastest.' },
      ],
      dicas: [
        'Remember the memory hierarchy table.',
        'The PC points to where the next fetch will happen.',
        'Only one statement is false.',
      ],
      explicacao: '<p>Only the third one is false: RAM is much faster than an SSD.</p>',
    },
    {
      id: 'm01-a03-e04',
      tipo: 'ordenar',
      conceito: 'Memory hierarchy',
      dificuldade: 2,
      enunciado: '<p>Order from the fastest memory to the slowest.</p>',
      itens: ['Registers', 'Cache memory', 'RAM', 'SSD', 'Hard disk drive'],
      dicas: [
        'The closer to the CPU, the faster.',
        'The cache exists precisely to avoid trips to RAM.',
        'Among the storage devices, the one with moving parts is the slowest.',
      ],
      explicacao: '<p>Registers, cache, RAM, SSD and hard disk. Speed drops and capacity grows the farther you get from the CPU.</p>',
    },
    {
      id: 'm01-a03-d1',
      tipo: 'lacunas',
      conceito: 'Executing instructions',
      dificuldade: 3,
      enunciado: `<p>In the simulator, the program "Add two numbers" starts like this: addresses 0 to 5 hold the
        instructions <code>LOAD A, [10]</code>, <code>LOAD B, [11]</code>, <code>ADD A, B</code>,
        <code>STORE A, [12]</code>, <code>OUT A</code> and <code>HALT</code>; address 10 holds 7 and address 11
        holds 5. Before running it, predict:</p>`,
      formato: 'html',
      modelo: '<p>At the end, address 12 holds the value {{0}}. Counting the HALT, the CPU executed {{1}} instructions.</p>',
      lacunas: [
        { aceitas: ['12', 'twelve'] },
        { aceitas: ['6', 'six'] },
      ],
      dicas: [
        'Track only the values of A and B, instruction by instruction.',
        'STORE A, [12] copies into address 12 whatever value A holds at that moment.',
        'Count every instruction fetched from memory, from address 0 up to the HALT.',
      ],
      explicacao: '<p>A gets 7, B gets 5, A becomes 12 and that value goes to address 12. That is six instructions: the five that do work and the HALT. Now check it in the simulator, phase by phase.</p>',
    },
  ], 'en');
})(globalThis.AC);
