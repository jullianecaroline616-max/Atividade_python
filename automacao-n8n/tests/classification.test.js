const assert = require('node:assert/strict');

function classify(days) {
  if (days <= 3) return 'Alta';
  if (days <= 7) return 'Média';
  return 'Baixa';
}

const cases = [
  [-5, 'Alta', 'tarefa vencida'],
  [0, 'Alta', 'prazo hoje'],
  [3, 'Alta', 'prazo em três dias'],
  [4, 'Média', 'prazo em quatro dias'],
  [7, 'Média', 'prazo em sete dias'],
  [8, 'Baixa', 'prazo em oito dias'],
  [30, 'Baixa', 'prazo distante'],
];

for (const [days, expected, label] of cases) {
  assert.equal(classify(days), expected, label);
  process.stdout.write('OK: ' + label + ' => ' + expected + '\n');
}

process.stdout.write('Todos os ' + cases.length + ' testes passaram.\n');
