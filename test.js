// node test.js
const fs = require('fs'), assert = require('assert');
const src = fs.readFileSync(__dirname + '/index.html', 'utf8').split('<script>')[1].split('</script>')[0];
new Function(src); // sintaxe do jogo inteiro
const logica = src.split('const cv =')[0];
const {gerar, distancias, moverEstatuas} = new Function(logica + 'return {gerar, distancias, moverEstatuas}')();
for (let i = 0; i < 500; i++) {
  const n = 9 + (i % 11) * 2, g = gerar(n), d = distancias(g, 1, 1);
  assert(d[n-2][n-2] < Infinity, 'saida inalcancavel');
  const est = [{x: n-2, y: n-2}];
  moverEstatuas(g, est, 1, 1, 100);
  assert(!g[est[0].y][est[0].x] && d[est[0].y][est[0].x] >= 3, 'estatua em posicao invalida');
}
console.log('ok');
