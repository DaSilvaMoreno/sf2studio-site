// Teclado de demonstração: som simples do navegador e o espectro ao vivo
{
  const nomes = ['Dó', 'Dó♯', 'Ré', 'Ré♯', 'Mi', 'Fá', 'Fá♯', 'Sol', 'Sol♯', 'Lá', 'Lá♯', 'Si'], caixa = document.getElementById('teclas'), tela = document.getElementById('raios');
  const N = 72, alt = new Float32Array(N), pico = new Float32Array(N), vozes = new Map(), teclaDe = {}, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ctx, an, dados, rodando = false;
  const letras = 'awsedftgyhujkolp';
  const brancas = []; for (let m = 48; m <= 76; m++) if (!nomes[m % 12].includes('♯')) brancas.push(m);
  // No celular só aparecem as 8 primeiras brancas
  const mede = () => { const n = innerWidth <= 620 ? 8 : brancas.length; for (const p of caixa.querySelectorAll('.preta')) p.style.cssText = `left:calc(6px + (100% - 12px) * ${p.dataset.x / n});width:${58 / n}%`; };
  let ib = 0;
  for (let m = 48; m <= 76; m++) {
    const preta = nomes[m % 12].includes('♯'), b = document.createElement('button');
    b.type = 'button'; b.dataset.m = m; b.className = preta ? 'preta' : 'branca'; b.setAttribute('aria-label', nomes[m % 12]);
    if (preta) b.dataset.x = ib; else { ib++; b.textContent = nomes[m % 12]; }
    if (m > 60) b.classList.add('extra');
    caixa.append(b); if (letras[m - 48]) teclaDe[letras[m - 48]] = m;
  }
  mede(); addEventListener('resize', () => { mede(); desenha(); });
  const liga = m => {
    if (vozes.has(m)) return;
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); an = ctx.createAnalyser(); an.fftSize = 8192; an.smoothingTimeConstant = .6; an.connect(ctx.destination); dados = new Float32Array(an.frequencyBinCount); }
    ctx.resume();
    const g = ctx.createGain(), t = ctx.currentTime, hz = 440 * 2 ** ((m - 69) / 12), os = [];
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .008); g.gain.setTargetAtTime(.03, t + .01, .9); g.connect(an);
    for (let h = 1; h <= 7; h++) { const o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.value = hz * h * (1 + .0004 * h * h); a.gain.value = 1 / h ** 1.5; o.connect(a).connect(g); o.start(); os.push(o); }
    vozes.set(m, { g, os }); caixa.querySelector(`[data-m="${m}"]`).classList.add('on');
    if (!rodando) { rodando = true; requestAnimationFrame(quadro); }
  };
  const solta = m => {
    const v = vozes.get(m); if (!v) return; vozes.delete(m);
    const t = ctx.currentTime; v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, .12); for (const o of v.os) o.stop(t + 1);
    caixa.querySelector(`[data-m="${m}"]`).classList.remove('on');
  };
  const dedos = new Map(), naTecla = e => { const b = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('#teclas button'); return b ? +b.dataset.m : null; };
  caixa.addEventListener('pointerdown', e => { const m = naTecla(e); if (m === null) return; dedos.set(e.pointerId, m); liga(m); });
  addEventListener('pointermove', e => { if (!dedos.has(e.pointerId)) return; const m = naTecla(e), a = dedos.get(e.pointerId); if (m !== a) { if (a !== null) solta(a); if (m !== null) liga(m); dedos.set(e.pointerId, m); } });
  for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, e => { const m = dedos.get(e.pointerId); if (m != null) solta(m); dedos.delete(e.pointerId); });
  caixa.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); liga(+e.target.dataset.m); } });
  caixa.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') solta(+e.target.dataset.m); });
  addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const m = teclaDe[e.key.toLowerCase()]; if (m) liga(m); });
  addEventListener('keyup', e => { const m = teclaDe[e.key.toLowerCase()]; if (m) solta(m); });
  addEventListener('blur', () => { for (const m of [...vozes.keys()]) solta(m); });
  const desenha = () => {
    const w = tela.clientWidth, h = tela.clientHeight, d = Math.min(devicePixelRatio || 1, 2); tela.width = w * d; tela.height = h * d;
    const c = tela.getContext('2d'); c.scale(d, d); const s = w / N;
    for (let i = 0; i < N; i++) { c.fillStyle = '#0c1214'; const y = Math.max(3, alt[i] * h * .95); c.fillRect(i * s + s * .16, h - y, s * .68, y); if (pico[i] > alt[i] + .01) { c.fillStyle = '#fff'; c.fillRect(i * s + s * .16, h - pico[i] * h * .95 - 3, s * .68, 3); } }
  };
  const quadro = () => {
    an.getFloatFrequencyData(dados); const hzBin = ctx.sampleRate / an.fftSize; let vivo = vozes.size > 0;
    for (let i = 0; i < N; i++) {
      const a = 60 * 130 ** (i / N) / hzBin, b = 60 * 130 ** ((i + 1) / N) / hzBin; let db = -120;
      for (let k = Math.floor(a); k <= Math.max(Math.floor(a), Math.floor(b)); k++) db = Math.max(db, dados[k]);
      const v = Math.min(1, Math.max(0, (db + 80) / 62));
      alt[i] = v > alt[i] ? v : Math.max(v, alt[i] - .03); pico[i] = Math.max(alt[i], pico[i] - .006); if (pico[i] > .005) vivo = true;
    }
    desenha(); if (vivo) requestAnimationFrame(quadro); else rodando = false;
  };
  // Antes do primeiro toque: a forma de um acorde de Dó maior
  for (const m of [48, 60, 64, 67]) for (let h = 1; h <= 7; h++) { const i = Math.floor(Math.log(440 * 2 ** ((m - 69) / 12) * h / 60) / Math.log(130) * N); for (let k = -2; k <= 2; k++) if (alt[i + k] !== undefined) alt[i + k] = pico[i + k] = Math.max(alt[i + k], (.95 - h * .09) * [1, .55, .22][Math.abs(k)]); }
  desenha();
}
