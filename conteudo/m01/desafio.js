/* Desafio do Módulo 1 — Seja a CPU */
(function (AC) {
  'use strict';

  AC.conteudos.pt.desafiosModulo.m01 = {
    modulo: 'm01',
    titulo: 'Seja a CPU',
    introducao: `
      <p>Neste desafio você faz o trabalho do processador. Abaixo está a memória do computador de brinquedo da
      aula 3, com um programa novo. Acompanhe as instruções uma a uma, no papel, anotando os valores de A, B,
      do PC e da memória. Esse método, executar à mão anotando cada mudança, se chama <strong>teste de
      mesa</strong>, e você vai usá-lo durante todo o curso.</p>
      <p>O simulador do programa fica disponível depois da sua primeira tentativa, para você conferir.</p>`,
    memoria: [
      ['0', 'CARREGA A, [10]'],
      ['1', 'CARREGA B, [11]'],
      ['2', 'SUBTRAI A, B'],
      ['3', 'GUARDA A, [12]'],
      ['4', 'SOMA A, B'],
      ['5', 'SOMA A, B'],
      ['6', 'GUARDA A, [13]'],
      ['7', 'MOSTRA A'],
      ['8', 'PARA'],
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
    conceito: 'Ciclo da CPU e teste de mesa',
    dificuldade: 4,
    enunciado: '<p>Execute o programa à mão e complete com números.</p>',
    formato: 'html',
    modelo: `<p>Ao final da execução, o endereço 12 guarda {{0}} e o endereço 13 guarda {{1}}.</p>
      <p>O valor mostrado na saída é {{2}}.</p>
      <p>Contando com o PARA, a CPU executou {{3}} instruções.</p>`,
    lacunas: [
      { aceitas: ['5', 'cinco'] },
      { aceitas: ['13', 'treze'] },
      { aceitas: ['13', 'treze'] },
      { aceitas: ['9', 'nove'] },
    ],
    dicas: [
      'Monte uma tabela com as colunas Instrução, A, B e Memória alterada, e preencha uma linha por instrução.',
      'SUBTRAI A, B faz A = A − B, e B não muda. Depois da instrução 2, A vale 9 − 4.',
      'Depois da instrução 3, A vale 5. As duas instruções SOMA acrescentam B duas vezes a esse valor.',
    ],
    explicacao: `
      <div class="tabela-rolavel"><table>
        <caption>Teste de mesa do programa</caption>
        <thead><tr><th scope="col">Endereço</th><th scope="col">Instrução</th><th scope="col">A</th><th scope="col">B</th><th scope="col">Efeito</th></tr></thead>
        <tbody>
          <tr><td>0</td><td>CARREGA A, [10]</td><td>9</td><td>0</td><td>A recebe 9</td></tr>
          <tr><td>1</td><td>CARREGA B, [11]</td><td>9</td><td>4</td><td>B recebe 4</td></tr>
          <tr><td>2</td><td>SUBTRAI A, B</td><td>5</td><td>4</td><td>A = 9 − 4</td></tr>
          <tr><td>3</td><td>GUARDA A, [12]</td><td>5</td><td>4</td><td>endereço 12 recebe 5</td></tr>
          <tr><td>4</td><td>SOMA A, B</td><td>9</td><td>4</td><td>A = 5 + 4</td></tr>
          <tr><td>5</td><td>SOMA A, B</td><td>13</td><td>4</td><td>A = 9 + 4</td></tr>
          <tr><td>6</td><td>GUARDA A, [13]</td><td>13</td><td>4</td><td>endereço 13 recebe 13</td></tr>
          <tr><td>7</td><td>MOSTRA A</td><td>13</td><td>4</td><td>saída: 13</td></tr>
          <tr><td>8</td><td>PARA</td><td>13</td><td>4</td><td>fim</td></tr>
        </tbody>
      </table></div>
      <p>São 9 instruções executadas, do endereço 0 ao 8. Repare que o endereço 12 guardou um valor intermediário
      (5), que continuou disponível mesmo depois que A mudou: é para isso que serve gravar na memória.</p>`,
  });
})(globalThis.AC);
