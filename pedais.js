{
  for (const b of document.querySelectorAll('.fila button')) b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
  const botoes = document.querySelectorAll('#filtros button');
  for (const b of botoes) b.onclick = () => {
    for (const o of botoes) o.setAttribute('aria-pressed', o === b);
    for (const li of document.querySelectorAll('#lista li')) li.hidden = b.dataset.c !== '' && li.dataset.c !== b.dataset.c;
  };
}
