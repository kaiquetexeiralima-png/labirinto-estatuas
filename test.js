// node test.js
const fs = require('fs'), assert = require('assert');
const src = fs.readFileSync(__dirname + '/index.html', 'utf8').split('<script>').pop().split('</script>')[0];
new Function(src); // sintaxe do jogo inteiro
const logica = src.split('const cv =')[0];
const {gerar, abrirJanelas, distancias, moverEstatuas} = new Function(logica + 'return {gerar, abrirJanelas, distancias, moverEstatuas}')();
for (let i = 0; i < 500; i++) {
  const n = 9 + (i % 11) * 2, g = gerar(n), d = distancias(g, 1, 1);
  assert(d[n-2][n-2] < Infinity, 'saida inalcancavel');
  for (let y = 1; y < n-1; y += 2) for (let x = 1; x < n-1; x += 2)
    assert([g[y][x+1], g[y][x-1], g[y+1][x], g[y-1][x]].filter(v => !v).length > 1, 'beco sem saida');
  abrirJanelas(g, 3);
  const jan = []; g.forEach((l, y) => l.forEach((v, x) => { if (v === 2) jan.push([x, y]); }));
  assert(jan.length === 3, 'faltou janela');
  for (const [x, y] of jan) assert((!g[y][x-1] && !g[y][x+1]) || (!g[y-1][x] && !g[y+1][x]), 'janela sem passagem');
  const vigia = [{x: n-2, y: n-2}];
  for (let k = 0; k < 200; k++) { moverEstatuas(g, vigia, 1, 1, 1); assert(!g[vigia[0].y][vigia[0].x], 'estatua atravessou parede ou janela'); }
  moverEstatuas(g, vigia, ...jan[0], 5000);
  assert(vigia[0].x === jan[0][0] && vigia[0].y === jan[0][1], 'janela virou esconderijo');
  const est = [{x: n-2, y: n-2}];
  moverEstatuas(g, est, 1, 1, 5000);
  assert(est[0].x === 1 && est[0].y === 1, 'estatua nao alcancou o jogador');
}
console.log('ok');
