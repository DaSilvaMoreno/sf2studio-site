// Ampliar as fotos
{
  const z = document.createElement('dialog'), im = new Image();
  z.id = 'zoom'; z.setAttribute('aria-label', 'Foto ampliada'); z.append(im); document.body.append(z);
  z.onclick = () => z.close();
  for (const b of document.querySelectorAll('.foto')) b.onclick = () => { const i = b.querySelector('img'); im.src = i.src; im.alt = i.alt; z.showModal(); };
}
