// Anonymous usage counts via GoatCounter (no cookies, no IDs, no personal data; see the privacy note).
// Testers (advent.html?test=jingle) and the practice calendar are not counted, so test runs don't skew the numbers.
const testing = () => { try { return localStorage.getItem('bbTester') === '1' || new URLSearchParams(location.search).get('preview') === '1'; } catch { return false; } };
if (!testing() && !document.querySelector('script[data-goatcounter]')) {
  const s = document.createElement('script');
  s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://buzzword-bingo.goatcounter.com/count';
  document.head.appendChild(s);
}
// track('door-chat') → an event in the GoatCounter dashboard. Never pass names, codes or free text.
export function track(name) {
  if (testing()) return;
  const send = () => window.goatcounter?.count?.({ path: String(name).slice(0, 60), title: String(name), event: true });
  if (window.goatcounter?.count) send(); else setTimeout(send, 2500);
}
// Share buttons (WhatsApp, LinkedIn, X…) on both pages.
document.addEventListener('click', e => { const a = e.target.closest?.('[data-net]'); if (a) track(`share-${a.dataset.net}`); }, true);
