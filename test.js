// node test.js
const fs = require('fs'), assert = require('assert');
const src = fs.readFileSync(__dirname + '/index.html', 'utf8').split('<script>').pop().split('</script>')[0];
new Function(src); // sintaxe do jogo inteiro
const logica = src.split('const cv =')[0];
const {gerar, distancias, moverEstatuas} = new Function(logica + 'return {gerar, distancias, moverEstatuas}')();
for (let i = 0; i < 500; i++) {
  const n = 9 + (i % 11) * 2, g = gerar(n), d = distancias(g, 1, 1);
  assert(d[n-2][n-2] < Infinity, 'saida inalcancavel');
  for (let y = 1; y < n-1; y += 2) for (let x = 1; x < n-1; x += 2)
    assert([g[y][x+1], g[y][x-1], g[y+1][x], g[y-1][x]].filter(v => !v).length > 1, 'beco sem saida');
  const est = [{x: n-2, y: n-2}];
  moverEstatuas(g, est, 1, 1, 5000);
  assert(est[0].x === 1 && est[0].y === 1, 'estatua nao alcancou o jogador');
}
console.log('ok');
