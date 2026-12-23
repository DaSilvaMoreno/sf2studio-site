// Demonstração do painel do Trakvion (sem som): seções, transporte, tom e mixer
{
  const el = id => document.getElementById(id), T = 200, COMP = 60 / 72 * 4, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // nome, sigla, compassos, cor (as mesmas do app)
  const V = '#7d93c9', P = '#9c86c2', R = '#d39a5e';
  const partes = [['Intro', 'I', 4, '#4fa89a'], ['Verso 1', 'V1', 8, V], ['Pré-refrão', 'PR', 4, P], ['Refrão', 'R', 8, R], ['Verso 2', 'V2', 8, V], ['Pré-refrão', 'PR', 4, P], ['Refrão', 'R', 8, R], ['Ponte', 'P', 4, '#c07f96'], ['Refrão', 'R', 8, R], ['Final', 'F', 4, '#8f8f8f']];
  // nome, fader em dB, força, fora do tom, escondido em tela pequena
  const canais = [['Click', -10.4, .62, 1], ['Guia', -13.6, .6, 1], ['Bateria', 1.2, .84], ['Baixo', -2.4, .84], ['Teclado', -7.2, .86, 0, 1], ['Pad', -16, .9, 0, 1], ['Violão', -4, .84, 0, 1], ['Voz', 2.2, .86], ['Master', 0, .92]];
  const ini = []; partes.reduce((s, p) => (ini.push(s * COMP), s + p[2]), 0);
  let pos = 21.8, fila = null, tocando = false, antes = 0, tom = 2, fade = 1, sumindo = false, atual = -1;
  const onda = el('onda'), tela = onda.querySelector('canvas'), aviso = t => { el('aviso').textContent = t; };
  partes.forEach(([nome, sigla, n, cor], i) => {
    const b = document.createElement('button'), s = document.createElement('span'); b.type = 'button'; b.style.cssText = `--n:${n};--p:${cor}`; b.setAttribute('aria-label', 'Saltar para ' + nome); s.textContent = sigla; b.append(s);
    b.onclick = () => { if (!tocando) { pos = ini[i]; mostra(); return; } fila = i; for (const o of onda.querySelectorAll('button')) o.toggleAttribute('data-fila', o === b); aviso(`Próxima parte: ${nome}. O salto acontece no fim do compasso.`); };
    onda.insertBefore(b, el('agulha'));
  });
  const texto = v => v <= -40 ? '−∞ dB' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1).replace('.', ',') + ' dB';
  const mesa = canais.map(([nome, db, forca, semTom, some]) => {
    const d = document.createElement('div'), master = nome === 'Master'; d.className = 'canal' + (master ? ' master' : some ? ' some' : '');
    d.innerHTML = (master ? '' : `<div class="sm"><button type="button" data-s aria-pressed="false" aria-label="Solo ${nome}">S</button><button type="button" data-m aria-pressed="false" aria-label="Mudo ${nome}">M</button></div><button type="button" class="tm" aria-pressed="${!!semTom}">${semTom ? 'Sem tom' : 'Tom'}</button>`) + `<output>${texto(db)}</output><div class="fader"><input type="range" min="-40" max="10" step="0.1" value="${db}" aria-label="Volume ${nome}"><div class="med"><i></i></div></div><b>${nome}</b>`;
    const c = { nome, forca, d, v: 0, r: .5, faixa: d.querySelector('input'), med: d.querySelector('i'), s: d.querySelector('[data-s]'), m: d.querySelector('[data-m]') };
    c.faixa.oninput = () => { d.querySelector('output').textContent = texto(+c.faixa.value); };
    for (const b of [c.s, c.m]) if (b) b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    const t = d.querySelector('.tm'); if (t) t.onclick = () => { const on = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', on); t.textContent = on ? 'Sem tom' : 'Tom'; };
    el('mesa').append(d); return c;
  });
  const on = b => b?.getAttribute('aria-pressed') === 'true';
  const niveis = dt => {
    const solo = mesa.some(c => on(c.s)), batida = pos / (COMP / 4) % 1, p = partes[Math.max(0, atual)][0], fim = ini[atual + 1] ?? T; let soma = 0;
    for (const c of mesa) {
      let a = 0;
      if (tocando || calmo && !antes) {
        c.r += (Math.random() - .5) * .3; c.r = Math.min(1, Math.max(.2, c.r));
        a = c.nome === 'Click' ? Math.max(0, 1 - batida * 3) : c.nome === 'Guia' ? (fim - pos < COMP ? .7 + c.r * .3 : 0) : c.nome === 'Bateria' ? .55 + .45 * Math.max(0, 1 - batida * 2.2) : .72 + c.r * .28;
        if (c.nome === 'Voz' && (p === 'Intro' || p === 'Final') || c.nome === 'Bateria' && p === 'Ponte' || c.nome === 'Baixo' && p === 'Intro') a = 0;
        if (c.nome === 'Master') a = soma ? .82 + c.r * .18 : 0;
        if (on(c.m) || solo && c.s && !on(c.s) || +c.faixa.value <= -40) a = 0;
        if (c.s && a) soma++;
      }
      const alvo = a ? Math.max(0, Math.min(1, c.forca * (.6 + .4 * a) * (c.nome === 'Master' ? fade : 1) + (+c.faixa.value - +c.faixa.defaultValue) / 55)) : 0;
      c.v = alvo > c.v ? alvo : Math.max(alvo, c.v - dt * 1.1); c.med.style.clipPath = `inset(${(1 - c.v) * 100}% 0 0 0)`;
    }
  };
  const desenha = () => {
    const w = tela.clientWidth, h = tela.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (tela.width !== Math.round(w * d)) { tela.width = Math.round(w * d); tela.height = Math.round(h * d); }
    const c = tela.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
    const n = Math.floor(w / 5); for (let i = 0; i < n; i++) { const t = i / n * T, a = (.62 + .3 * Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1)) * (t > T - 3 ? .3 : 1), y = h * .64; c.fillStyle = t <= pos ? '#55dda0' : 'rgb(85 221 160 / .38)'; c.fillRect(i * w / n, y - a * h * .33, 2, a * h * .66); }
  };
  const mostra = () => {
    el('agulha').style.left = pos / T * 100 + '%'; el('tempo').textContent = `${Math.floor(pos / 60)}:${String(Math.floor(pos % 60)).padStart(2, '0')},${Math.floor(pos * 10 % 10)}`;
    const i = ini.findLastIndex(x => x <= pos + .001); if (i !== atual) { atual = i; el('parte').textContent = partes[i][0]; el('parte').style.color = partes[i][3]; } desenha();
  };
  const quadro = t => {
    const dt = Math.min(.1, (t - antes) / 1000); antes = t;
    if (tocando) {
      const n = pos + dt;
      if (fila !== null && Math.floor(n / COMP) !== Math.floor(pos / COMP)) { pos = ini[fila]; aviso(`Saltou para ${partes[fila][0]} no tempo certo.`); fila = null; for (const o of onda.querySelectorAll('button')) o.removeAttribute('data-fila'); } else pos = n >= T ? 0 : n;
      if (sumindo && (fade -= dt / 4) <= 0) { sumindo = false; fade = 1; estado(false); }
      mostra();
    }
    niveis(dt); if (tocando || mesa.some(c => c.v > 0)) requestAnimationFrame(quadro); else antes = 0;
  };
  const estado = v => { const parado = !tocando && !antes; tocando = v; el('toca').setAttribute('aria-label', v ? 'Pausar' : 'Tocar'); el('toca').querySelector('path').setAttribute('d', v ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4v16l13-8z'); if (v && parado) requestAnimationFrame(t => { antes = t; quadro(t); }); };
  el('toca').onclick = () => { sumindo = false; fade = 1; estado(!tocando); };
  el('volta').onclick = () => { pos = 0; mostra(); };
  el('fade').onclick = () => { if (tocando) { sumindo = true; aviso('Fade de saída: o Master desce em 4 segundos.'); } };
  const muda = n => { tom = Math.max(-6, Math.min(6, tom + n)); el('tom').textContent = (tom > 0 ? '+' : tom < 0 ? '−' : '') + Math.abs(tom); };
  el('menos').onclick = () => muda(-1); el('mais').onclick = () => muda(1);
  addEventListener('resize', desenha);
  // Com as animações do sistema desligadas, começa parado: é só apertar tocar
  mostra(); niveis(0); estado(!calmo);
}
