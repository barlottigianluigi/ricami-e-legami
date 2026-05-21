// Shared chrome: ribbon, utility, header, mainnav, footer
// Injects into placeholder divs by data-chrome attribute.
// Usage: <div data-chrome="head"></div>  and  <div data-chrome="foot"></div>

(function() {
  const head = `
<div class="ribbon">
  Saldi privati · fino al <em>−70%</em>
  <span class="timer" id="timer">02 g · 14 h · 22 m · 00 s</span>
</div>
<div class="utility">
  <div class="utility-left">Spedizione in Italia · EUR € · IT</div>
  <div class="utility-right">
    <a href="#">Servizio clienti</a>
    <a href="#">Trova il tuo ordine</a>
    <a href="#">Programma fedeltà</a>
  </div>
</div>
<header class="header">
  <div class="header-left">
    <button class="iconbtn"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><line x1="2" y1="4" x2="14" y2="4"/><line x1="2" y1="8" x2="14" y2="8"/><line x1="2" y1="12" x2="14" y2="12"/></svg> Menu</button>
    <button class="iconbtn"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="7" cy="7" r="4.5"/><line x1="10.5" y1="10.5" x2="14" y2="14"/></svg> Cerca</button>
  </div>
  <a href="Ricami &amp; Legami.html" class="brand-mark">Ricami <span class="amp">&amp;</span> Legami</a>
  <div class="header-right">
    <a href="#">Accedi</a>
    <a href="#" aria-label="Wishlist"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" style="width:14px;height:14px;vertical-align:-2px"><path d="M8 13.5s-5-3.2-5-7a3 3 0 0 1 5-2.2A3 3 0 0 1 13 6.5c0 3.8-5 7-5 7Z"/></svg></a>
    <a href="Carrello.html" class="bag">Borsa <span class="count" id="bag-count">2</span></a>
  </div>
</header>
<nav class="mainnav">
  <a href="#">Novità</a>
  <a href="#">Designer</a>
  <a href="#">Abbigliamento</a>
  <a href="#">Scarpe</a>
  <a href="Borse.html">Borse</a>
  <a href="#">Accessori</a>
  <a href="#">Gioielli</a>
  <a href="#">Beauty</a>
  <a href="#" class="sale">Sale −70%</a>
  <a href="#">The Edit</a>
</nav>`;

  const foot = `
<section class="services">
  <div class="service"><div class="icon">i</div><div class="title">Spedizione gratuita</div><div class="copy">Sopra € 200, in tutta Italia</div></div>
  <div class="service"><div class="icon">ii</div><div class="title">Resi gratuiti</div><div class="copy">Entro 30 giorni dall'acquisto</div></div>
  <div class="service"><div class="icon">iii</div><div class="title">Autenticità garantita</div><div class="copy">Ogni capo verificato</div></div>
  <div class="service"><div class="icon">iv</div><div class="title">Servizio clienti</div><div class="copy">Lun–Sab · 9-19 · IT / EN</div></div>
</section>
<footer class="footer">
  <div class="footer-grid">
    <div class="footer-intro">
      <div class="brand-mark" style="font-size:28px; text-align:left">Ricami <span class="amp">&amp;</span> Legami</div>
      <p>Outlet multibrand donna · oltre 800 designer · spedizione in tutto il mondo · resi gratuiti.</p>
    </div>
    <div><h4>Assistenza</h4><ul><li>Aiuto</li><li>Spedizioni</li><li>Resi &amp; rimborsi</li><li>Pagamenti</li><li>Guida alle taglie</li></ul></div>
    <div><h4>Azienda</h4><ul><li>Chi siamo</li><li>The Edit · magazine</li><li>Sostenibilità</li><li>Lavora con noi</li><li>Press</li></ul></div>
    <div><h4>Legale</h4><ul><li>Termini di vendita</li><li>Privacy</li><li>Cookie</li><li>Diritti dei consumatori</li></ul></div>
    <div><h4>Seguici</h4><ul><li>Instagram</li><li>TikTok</li><li>Pinterest</li><li>YouTube</li></ul></div>
  </div>
  <div class="footer-bottom">
    <div>© 2026 Ricami &amp; Legami · Via Italia 61, 103 · 84047 Capaccio-Paestum (SA) · tel. 0828-1995903</div>
    <div>Visa · MC · Amex · PayPal · Klarna · ApplePay</div>
  </div>
</footer>`;

  document.querySelectorAll('[data-chrome="head"]').forEach(el => el.innerHTML = head);
  document.querySelectorAll('[data-chrome="foot"]').forEach(el => el.innerHTML = foot);

  // Countdown if timer present
  const t = document.getElementById('timer');
  if (t) {
    const target = Date.now() + (2*86400 + 14*3600 + 22*60) * 1000;
    const pad = (n) => String(n).padStart(2,'0');
    (function tick() {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff/86400000);
      const h = Math.floor(diff/3600000)%24;
      const m = Math.floor(diff/60000)%60;
      const s = Math.floor(diff/1000)%60;
      t.textContent = `${pad(d)} g · ${pad(h)} h · ${pad(m)} m · ${pad(s)} s`;
      setTimeout(tick, 1000);
    })();
  }
})();
