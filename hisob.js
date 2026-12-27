// visit counter: arrival, button presses, how far the page was read. No name, phone or IP address is kept.
(() => {
  const URL_ = 'https://br-red-unit-bgj6ln3u-hisob.compute.c-9.eu-central-1.aws.neon.tech/', q = new URLSearchParams(location.search);
  const id = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => (b % 36).toString(36)).join('');
  let kim, own, fresh = true;
  try {
    if (q.has('men')) localStorage.setItem('own', q.get('men') === '0' ? '' : '1'); // the owner opens /?men once and is no longer counted
    own = localStorage.getItem('own'); kim = localStorage.getItem('kim') || id(); localStorage.setItem('kim', kim);
    fresh = Date.now() - (+localStorage.getItem('oxirgi') || 0) > 18e5; localStorage.setItem('oxirgi', Date.now());
  } catch { kim = id(); }
  if (own || navigator.webdriver || !/(^|\.)aliqoshiq\.uz$/.test(location.hostname)) return;
  const ua = navigator.userAgent, r = document.referrer, m = q.get('utm_source') || (/instagram/i.test(ua + r) ? 'Instagram' : /telegram|t\.me/i.test(ua + r) || window.TelegramWebviewProxy ? 'Telegram' : /google\./.test(r) ? 'Google' : /yandex|ya\.ru/.test(r) ? 'Yandex' : /facebook|fbav/i.test(ua + r) ? 'Facebook' : r && !r.includes(location.hostname) ? new URL(r).hostname : '');
  const base = { kim, manba: m, qurilma: /iphone|ipad/i.test(ua) ? 'iPhone' : /android/i.test(ua) ? 'Android' : 'Kompyuter' };
  const send = (d) => { try { const b = JSON.stringify({ ...base, til: document.documentElement.lang, ...d }); if (!navigator.sendBeacon || !navigator.sendBeacon(URL_, b)) fetch(URL_, { method: 'POST', body: b, keepalive: true, mode: 'no-cors' }); } catch {} };
  if (fresh) send({ tur: 'kirdi', joy: Intl.DateTimeFormat().resolvedOptions().timeZone });

  const name = (a) => { const h = a.href; return /t\.me\/iamyuldashevs/.test(h) ? 'Telegram yozish' : /t\.me/.test(h) ? 'Telegram kanal' : /wa\.me/.test(h) ? 'WhatsApp' : /^tel:/.test(h) ? 'Telefon' : /instagram/.test(h) ? 'Instagram' : /^mailto:/.test(h) ? 'Pochta' : /google|goo\.gl/.test(h) ? 'Google xarita' : /yandex/.test(h) ? 'Yandex xarita' : ''; };
  addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]'), l = e.target.closest?.('[data-lang]'), n = a ? name(a) : l ? 'Til ' + l.dataset.lang : '';
    if (n) send({ tur: 'tugma', nima: n, joy: (a || l).closest('section')?.id || 'menyu' });
  }, true);

  const parts = [...document.querySelectorAll('section[id]')]; let far = 0, seen = 0, since = document.hidden ? 0 : Date.now(), sent = '';
  const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) far = Math.max(far, parts.indexOf(e.target)); }), { rootMargin: '-50% 0px -49% 0px' });
  parts.forEach((p) => io.observe(p));
  const left = () => { if (since) { seen += Date.now() - since; since = 0; } const s = Math.round(seen / 1000), k = far + ':' + s; if (s > 0 && k !== sent) { sent = k; send({ tur: 'ketdi', nima: parts[far].id, son: s }); } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) left(); else since = Date.now(); }); addEventListener('pagehide', left);
})();
