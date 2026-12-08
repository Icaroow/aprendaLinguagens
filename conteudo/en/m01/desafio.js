/* Module 1 challenge — Be the CPU */
(function (AC) {
  'use strict';

  AC.conteudos.en.desafiosModulo.m01 = {
    modulo: 'm01',
    titulo: 'Be the CPU',
    introducao: `
      <p>In this challenge you do the processor's job. Below is the memory of the toy computer from lesson 3,
      holding a new program. Follow the instructions one by one, on paper, writing down the values of A, B, the
      PC and memory. This method, running a program by hand and noting every change, is called a <strong>desk
      check</strong>, and you will use it throughout the course.</p>
      <p>The simulator for this program becomes available after your first attempt, so you can check your
      work.</p>`,
    memoria: [
      ['0', 'LOAD A, [10]'],
      ['1', 'LOAD B, [11]'],
      ['2', 'SUB A, B'],
      ['3', 'STORE A, [12]'],
      ['4', 'ADD A, B'],
      ['5', 'ADD A, B'],
      ['6', 'STORE A, [13]'],
      ['7', 'OUT A'],
      ['8', 'HALT'],
      ['10', '9'],
      ['11', '4'],
      ['12', '0'],
      ['13', '0'],
    ],
    exercicios: ['m01-dm-e1'],
  };

  AC.util.registrarExercicio({
    id: 'm01-dm-e1',
    aula: null,
    modulo: 'm01',
    tipo: 'lacunas',
    conceito: 'CPU cycle and desk checking',
    dificuldade: 4,
    enunciado: '<p>Run the program by hand and fill in the numbers.</p>',
    formato: 'html',
    modelo: `<p>When execution ends, address 12 holds {{0}} and address 13 holds {{1}}.</p>
      <p>The value shown in the output is {{2}}.</p>
      <p>Counting the HALT, the CPU executed {{3}} instructions.</p>`,
    lacunas: [
      { aceitas: ['5', 'five'] },
      { aceitas: ['13', 'thirteen'] },
      { aceitas: ['13', 'thirteen'] },
      { aceitas: ['9', 'nine'] },
    ],
    dicas: [
      'Draw a table with the columns Instruction, A, B and Memory changed, and fill in one row per instruction.',
      'SUB A, B computes A = A − B, and B does not change. After instruction 2, A is 9 − 4.',
      'After instruction 3, A is 5. The two ADD instructions add B to that value twice.',
    ],
    explicacao: `
      <div class="tabela-rolavel"><table>
        <caption>Desk check of the program</caption>
        <thead><tr><th scope="col">Address</th><th scope="col">Instruction</th><th scope="col">A</th><th scope="col">B</th><th scope="col">Effect</th></tr></thead>
        <tbody>
          <tr><td>0</td><td>LOAD A, [10]</td><td>9</td><td>0</td><td>A gets 9</td></tr>
          <tr><td>1</td><td>LOAD B, [11]</td><td>9</td><td>4</td><td>B gets 4</td></tr>
          <tr><td>2</td><td>SUB A, B</td><td>5</td><td>4</td><td>A = 9 − 4</td></tr>
          <tr><td>3</td><td>STORE A, [12]</td><td>5</td><td>4</td><td>address 12 gets 5</td></tr>
          <tr><td>4</td><td>ADD A, B</td><td>9</td><td>4</td><td>A = 5 + 4</td></tr>
          <tr><td>5</td><td>ADD A, B</td><td>13</td><td>4</td><td>A = 9 + 4</td></tr>
          <tr><td>6</td><td>STORE A, [13]</td><td>13</td><td>4</td><td>address 13 gets 13</td></tr>
          <tr><td>7</td><td>OUT A</td><td>13</td><td>4</td><td>output: 13</td></tr>
          <tr><td>8</td><td>HALT</td><td>13</td><td>4</td><td>end</td></tr>
        </tbody>
      </table></div>
      <p>That is 9 instructions executed, from address 0 to 8. Notice that address 12 kept an intermediate value
      (5), which stayed available even after A changed: that is what writing to memory is for.</p>`,
  }, 'en');
})(globalThis.AC);
