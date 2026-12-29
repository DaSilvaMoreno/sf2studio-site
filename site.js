// Ampliar as fotos
{
  const z = document.createElement('dialog'), im = new Image();
  z.id = 'zoom'; z.setAttribute('aria-label', 'Foto ampliada'); z.append(im); document.body.append(z);
  z.onclick = () => z.close();
  for (const b of document.querySelectorAll('.foto')) b.onclick = () => { const i = b.querySelector('img'); im.src = i.src; im.alt = i.alt; z.showModal(); };
}
// Caixa de sugestões
for (const f of document.querySelectorAll('.sugerir')) f.onsubmit = async e => {
  e.preventDefault();
  const [t, c, isca] = f.querySelectorAll('textarea, input'), b = f.querySelector('button'), r = f.querySelector('.retorno');
  b.disabled = true; r.textContent = 'Enviando…';
  try {
    const q = await fetch(f.dataset.servidor, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ app: f.dataset.app, texto: t.value, contato: c.value, site: isca.value }) });
    const v = await q.json();
    if (q.ok) { f.reset(); r.textContent = 'Sugestão enviada. Obrigado! Eu vou ler com atenção.'; }
    else r.textContent = v.erro + '.';
  } catch { r.textContent = 'Não consegui enviar. Confira a internet e tente de novo. Seu texto continua aqui.'; }
  b.disabled = false;
};
