/* Package picker and Photo & Film gallery.
   The site publishes no euro prices, so the total stays "in the quote".
   Sending reuses the website chat; the mailto link remains if the chat is absent. */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-offer]').forEach(root => {
    const picks = [...root.querySelectorAll('[data-offer-key]')];
    const list = root.querySelector('[data-offer-list]');
    const total = root.querySelector('[data-offer-total]');
    const send = root.querySelector('[data-offer-send]');
    const empty = root.dataset.empty || '';
    const quoted = root.dataset.quoted || '';
    const subject = root.dataset.subject || 'JL Solutions';
    if (!picks.length || !list || !total || !send) return;

    const paint = () => {
      const chosen = picks.filter(button => button.getAttribute('aria-pressed') === 'true');
      list.replaceChildren();
      if (!chosen.length) {
        const item = document.createElement('li');
        item.textContent = empty;
        list.append(item);
        total.textContent = quoted;
        send.dataset.enquiry = 'all';
        send.dataset.offerNote = '';
      } else {
        chosen.forEach(button => {
          const item = document.createElement('li');
          const name = document.createElement('span');
          name.textContent = button.querySelector('b')?.textContent || '';
          const price = document.createElement('em');
          price.textContent = quoted;
          item.append(name, price);
          list.append(item);
        });
        total.textContent = quoted;
        send.dataset.enquiry = chosen.length === 1 ? chosen[0].dataset.offerKey : 'all';
        send.dataset.offerNote = chosen.map(button => button.querySelector('b')?.textContent || '').filter(Boolean).join(', ');
      }
      const body = send.dataset.offerNote
        ? root.dataset.mailLead + ' ' + send.dataset.offerNote + '\n\n' + (root.dataset.mailNote || '')
        : (root.dataset.mailNote || '');
      send.href = 'mailto:jonyngo@jlsolutions.info?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    };

    picks.forEach(button => {
      button.addEventListener('click', () => {
        button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
        paint();
      });
    });
    paint();
  });

  if (reduce) return;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!fine) return;
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      card.style.setProperty('--tilt-x', (y * -7).toFixed(2) + 'deg');
      card.style.setProperty('--tilt-y', (x * 8).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    });
  });
})();
