(() => {
  // Lists elements that overflow their box or leave the card, and the card's margins in the frame.
  const card = document.querySelector('.card').getBoundingClientRect();
  const bad = [];
  for (const el of document.querySelectorAll('.card *')) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const label = el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ').join('.') : '') + ' "' + (el.textContent || '').trim().slice(0, 30) + '"';
    if (r.left < card.left - 0.5 || r.right > card.right + 0.5 || r.top < card.top - 0.5 || r.bottom > card.bottom + 0.5) bad.push('outside card: ' + label);
    if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible') bad.push('clipped x: ' + label);
    if (el.scrollHeight > el.clientHeight + 1 && getComputedStyle(el).overflow !== 'visible') bad.push('clipped y: ' + label);
  }
  const c = document.querySelector('.card');
  if (c.scrollHeight > c.clientHeight + 1) bad.push('card content taller than card: ' + c.scrollHeight + ' > ' + c.clientHeight);
  return JSON.stringify({ margins: { left: card.left, top: card.top, right: 1600 - card.right, bottom: 900 - card.bottom }, bad });
})()