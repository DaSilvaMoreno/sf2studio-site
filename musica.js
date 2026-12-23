// Mapa da música: clicar numa parte agenda o salto para o fim do compasso
{
  const partes = [['Intro', 4, '#8fd3ff'], ['Verso 1', 8, '#c9b6ff'], ['Refrão', 8, '#ffb35c'], ['Verso 2', 8, '#c9b6ff'], ['Refrão', 8, '#ffb35c'], ['Ponte', 4, '#ff9fb2'], ['Final', 4, '#8fd3ff']];
  const pistas = [['Click', '#fff'], ['Guia', '#ffd08a'], ['Bateria', '#50d997'], ['Baixo', '#50d997'], ['Teclado', '#50d997'], ['Voz', '#50d997']];
  const el = id => document.getElementById(id), caixa = el('partes'), total = partes.reduce((s, p) => s + p[1], 0), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pos = 6.2, fila = null, antes = 0, atual = -1; const ini = []; partes.reduce((s, p) => (ini.push(s), s + p[1]), 0);
  const curto = innerWidth < 620;
  partes.forEach(([n, c, cor], i) => {
    const b = document.createElement('button'); b.type = 'button'; b.style.cssText = `--n:${c};--p:${cor}`; b.setAttribute('aria-label', 'Saltar para ' + n);
    b.textContent = curto ? n[0] + (n.match(/\d/) || [''])[0] : n;
    b.onclick = () => { fila = i; parte(); for (const o of caixa.children) o.toggleAttribute('data-fila', o === b); el('aviso').textContent = `Próxima parte: ${n}`; };
    caixa.append(b);
  });
  let sem = 7; const rnd = () => (sem = sem * 16807 % 2147483647) / 2147483647;
  for (const [nome, cor] of pistas) {
    const d = document.createElement('div'); d.className = 'pista'; let s = '';
    for (let i = 0; i < 176; i++) {
      const comp = i / 4, p = partes[ini.findLastIndex(x => x <= comp)][0]; let a = .25 + rnd() * .6;
      if (nome === 'Click') a = i % 4 ? .3 : .75; if (nome === 'Guia') a = ini.some(x => comp >= x - 1 && comp < x) ? .3 + rnd() * .5 : .04;
      if (nome === 'Voz' && (p === 'Intro' || p === 'Final')) a = .04; if (nome === 'Bateria' && p === 'Ponte') a = .06; if (nome === 'Baixo' && p === 'Intro') a = .04; if (p === 'Refrão' && nome !== 'Click' && nome !== 'Guia') a = Math.min(1, a + .2);
      s += `<rect x="${i + .18}" y="${50 - a * 48}" width=".64" height="${a * 96}"/>`;
    }
    d.innerHTML = `<svg viewBox="0 0 176 100" preserveAspectRatio="none" fill="${cor}" aria-hidden="true">${s}</svg><span>${nome}</span>`; el('pistas').insertBefore(d, el('agulha'));
  }
  const mostra = () => { el('agulha').style.left = pos / total * 100 + '%'; const i = ini.findLastIndex(x => x <= pos); if (i !== atual) { atual = i; el('parte').textContent = partes[i][0]; } };
  const anda = t => {
    const dt = Math.min(.1, (t - antes) / 1000); antes = t; const n = pos + dt * .55;
    if (fila !== null && Math.floor(n) !== Math.floor(pos)) { pos = ini[fila]; fila = null; for (const o of caixa.children) o.removeAttribute('data-fila'); el('aviso').textContent = 'Saltou no tempo certo.'; } else pos = n >= total ? 0 : n;
    mostra(); requestAnimationFrame(anda);
  };
  // Com as animações do sistema desligadas, a música só anda depois do primeiro clique
  let andando = false; const parte = () => { if (!andando) { andando = true; requestAnimationFrame(t => { antes = t; anda(t); }); } };
  mostra(); if (!calmo) parte();
}
