/* Ricami & Legami — shared interactions
 * Auto-mounts: cookie banner, toast stack, mini cart drawer, mega menu, quick view, mobile filter drawer.
 * Loads after chrome.js (so header is in place).
 */
(function() {

  // ── Toast API ─────────────────────────────────────────
  function ensureToastStack() {
    let s = document.querySelector('.toast-stack');
    if (s) return s;
    s = document.createElement('div');
    s.className = 'toast-stack';
    document.body.appendChild(s);
    return s;
  }
  window.toast = function(opts) {
    const o = typeof opts === 'string' ? { body: opts } : (opts || {});
    const stack = ensureToastStack();
    const el = document.createElement('div');
    el.className = 'toast ' + (o.kind || 'success');
    el.innerHTML = `
      <span class="icon">${o.icon || '✓'}</span>
      <div class="body">${o.title ? `<strong>${o.title}</strong>` : ''}<span>${o.body || ''}</span></div>
      ${o.action ? `<button class="action">${o.action}</button>` : ''}
    `;
    stack.appendChild(el);
    if (o.action && o.onAction) el.querySelector('.action').addEventListener('click', o.onAction);
    setTimeout(() => {
      el.classList.add('leaving');
      setTimeout(() => el.remove(), 220);
    }, o.duration || 3800);
  };

  // ── Cookie banner ─────────────────────────────────────
  function mountCookieBanner() {
    try {
      if (localStorage.getItem('rl.cookies') === 'ok') return;
    } catch(e) {}
    const el = document.createElement('div');
    el.className = 'cookie-banner';
    el.innerHTML = `
      <h4>Un piccolo accordo</h4>
      <p>Usiamo cookie tecnici e (con il tuo consenso) cookie di profilazione per migliorare la tua esperienza. <a href="#">Leggi tutto</a></p>
      <div class="buttons">
        <button class="btn btn-solid" data-c="all">Accetta tutti</button>
        <button class="btn" data-c="tech">Solo tecnici</button>
        <button class="btn" data-c="cust">Personalizza</button>
      </div>
    `;
    document.body.appendChild(el);
    el.addEventListener('click', (e) => {
      const c = e.target.dataset.c;
      if (!c) return;
      try { localStorage.setItem('rl.cookies', 'ok'); } catch(e) {}
      el.style.animation = 'cookie-in 240ms ease reverse';
      setTimeout(() => el.remove(), 240);
      if (c === 'all') window.toast({ title: 'Preferenze salvate', body: 'Cookie tutti attivi · puoi modificarle in qualsiasi momento' });
    });
  }

  // ── Mega menu ─────────────────────────────────────────
  // Auto-attach to specific .mainnav links by label.
  const MEGA = {
    'Abbigliamento': {
      cols: [
        { h: 'Per occasione', items: ['Abiti da giorno','Abiti da sera','Smoking & jumpsuit','Da matrimonio','Loungewear'] },
        { h: 'Capispalla', items: ['Cappotti','Trench','Giacche','Piumini','Blazer'] },
        { h: 'Maglieria', items: ['Cardigan','Pullover','Cashmere','Maglie polo','Twin-set'] },
        { h: 'Pantaloni & gonne', items: ['Pantaloni sartoriali','Jeans','Pantaloni wide','Gonne midi','Gonne lunghe'] },
        { promo: true, eyebrow: 'Edit della settimana', title: 'Il <em>bianco</em>, in cinque modi.' },
      ]
    },
    'Designer': {
      cols: [
        { h: 'A — F', items: ['Acne Studios','Bottega Veneta','Celine','Chloé','Dries Van Noten','Fendi'] },
        { h: 'G — M', items: ['Ganni','Isabel Marant','Jil Sander','Khaite','Lemaire','Loewe','Marni','Max Mara'] },
        { h: 'N — S', items: ['Off-White','Prada','Saint Laurent','Stella McCartney'] },
        { h: 'T — Z', items: ['The Row','Toteme','Valentino','Versace','Wales Bonner','Zimmermann'] },
        { promo: true, eyebrow: 'Designer del mese', title: '<em>Lemaire</em>, fino al −40%.' },
      ]
    },
    'Borse': {
      cols: [
        { h: 'Per categoria', items: ['A spalla','Tote','Tracolla','Pochette','Mini bag','Zaini'] },
        { h: 'Per materiale', items: ['Pelle','Camoscio','Tela','Intrecciato'] },
        { h: 'Designer in vista', items: ['Lemaire','Loewe','Bottega Veneta','The Row','Khaite'] },
        { h: 'Per prezzo', items: ['Sotto € 200','Sotto € 500','Sotto € 1.000','Premium'] },
        { promo: true, eyebrow: 'Saldi privati', title: 'Borse <em>−40%</em>' },
      ]
    },
  };
  function mountMegaMenu() {
    const nav = document.querySelector('.mainnav');
    if (!nav) return;
    const menu = document.createElement('div');
    menu.className = 'megamenu';
    nav.insertAdjacentElement('afterend', menu);

    let hideTimer = null;
    function open(label) {
      clearTimeout(hideTimer);
      const data = MEGA[label]; if (!data) return close();
      menu.innerHTML = '<div class="megamenu-grid">' + data.cols.map(c => {
        if (c.promo) {
          return `<a class="promo">
            <image-slot id="mm-promo" placeholder=""></image-slot>
            <div class="overlay">
              <span class="eyebrow">${c.eyebrow}</span>
              <h3>${c.title}</h3>
            </div>
          </a>`;
        }
        return `<div>
          <h4>${c.h}</h4>
          <ul>${c.items.map(i => `<li>${i}<span class="n">(${Math.floor(20+Math.random()*180)})</span></li>`).join('')}</ul>
        </div>`;
      }).join('') + '</div>';
      menu.classList.add('open');
      nav.querySelectorAll('a').forEach(a => a.classList.toggle('mega-active', a.textContent.trim() === label));
    }
    function close() {
      menu.classList.remove('open');
      nav.querySelectorAll('a').forEach(a => a.classList.remove('mega-active'));
    }

    nav.querySelectorAll('a').forEach(a => {
      const label = a.textContent.trim();
      if (!MEGA[label]) return;
      a.addEventListener('mouseenter', () => open(label));
      a.addEventListener('mouseleave', () => { hideTimer = setTimeout(close, 200); });
    });
    menu.addEventListener('mouseenter', () => clearTimeout(hideTimer));
    menu.addEventListener('mouseleave', () => { hideTimer = setTimeout(close, 200); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  // ── Mini cart drawer ──────────────────────────────────
  // Sample state — could be persisted in localStorage in a real app.
  const cart = {
    items: [
      { brand:'Lemaire', name:'Croissant medium pelle nera', meta:'Nero · Medium', qty: 1, old: 1200, sale: 720 },
      { brand:'Toteme',  name:'Trench oversize cammello',    meta:'Cammello · IT 40', qty: 1, old: 980,  sale: 588 },
    ]
  };
  const eur = (n) => `€ ${n.toLocaleString('it-IT')}`;

  function mountDrawer() {
    const backdrop = document.createElement('div');
    backdrop.className = 'drawer-backdrop';
    const d = document.createElement('aside');
    d.className = 'drawer';
    d.innerHTML = `
      <div class="drawer-head">
        <h3>La tua <em>borsa</em> · <span id="d-count">0</span></h3>
        <button class="x" aria-label="Chiudi">×</button>
      </div>
      <div class="drawer-body" id="d-body"></div>
      <div class="drawer-foot">
        <div class="total"><span class="label">Subtotale</span><span class="value" id="d-total">€ 0</span></div>
        <div class="save" id="d-save"></div>
        <a href="Checkout.html" class="btn btn-solid">Procedi al checkout</a>
        <a href="Carrello.html" class="view-cart">Vedi la borsa intera →</a>
      </div>
    `;
    document.body.append(backdrop, d);

    function render() {
      const subtotal = cart.items.reduce((s,i) => s + i.sale * i.qty, 0);
      const orig     = cart.items.reduce((s,i) => s + i.old  * i.qty, 0);
      document.getElementById('d-count').textContent = cart.items.reduce((s,i)=>s+i.qty,0);
      document.getElementById('d-total').textContent = eur(subtotal);
      document.getElementById('d-save').textContent  = orig > subtotal ? `Hai risparmiato ${eur(orig - subtotal)} rispetto al prezzo originale.` : '';
      const body = document.getElementById('d-body');
      if (!cart.items.length) {
        body.innerHTML = `<div style="text-align:center; padding: 60px 0;">
          <div style="font-family: var(--font-display); font-style: italic; color: var(--accent); font-size: 48px; margin-bottom: 16px;">o</div>
          <p style="font-family: var(--font-display); font-size: 18px; color: var(--ink-soft);">La tua borsa è vuota.</p>
          <a href="Borse.html" style="font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; border-bottom: 1px solid currentColor; padding-bottom: 2px;">Inizia a esplorare →</a>
        </div>`;
        return;
      }
      body.innerHTML = cart.items.map((it, i) => `
        <div class="item" data-i="${i}">
          <div class="thumb"><image-slot id="d-thumb-${i}" placeholder=""></image-slot></div>
          <div>
            <div class="brand">${it.brand}</div>
            <div class="name">${it.name}</div>
            <div class="meta">${it.meta}</div>
            <div class="qty-mini">
              <button data-q="-">−</button><span>${it.qty}</span><button data-q="+">+</button>
            </div>
            <button class="remove" data-r>Rimuovi</button>
          </div>
          <div class="price-col">${eur(it.sale * it.qty)}<span class="old">${eur(it.old * it.qty)}</span></div>
        </div>
      `).join('');

      body.querySelectorAll('.item').forEach(itEl => {
        const i = +itEl.dataset.i;
        itEl.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
          cart.items[i].qty = Math.max(1, cart.items[i].qty + (b.dataset.q === '+' ? 1 : -1));
          render();
        }));
        itEl.querySelector('[data-r]').addEventListener('click', () => {
          cart.items.splice(i, 1); render();
          window.toast({ body: 'Articolo rimosso dalla borsa' });
        });
      });
    }

    function open() { backdrop.classList.add('open'); d.classList.add('open'); render(); document.body.style.overflow = 'hidden'; }
    function close() { backdrop.classList.remove('open'); d.classList.remove('open'); document.body.style.overflow = ''; }

    backdrop.addEventListener('click', close);
    d.querySelector('.x').addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

    // Expose globals
    window.openDrawer  = open;
    window.closeDrawer = close;
    window.addToCart = function(item) {
      cart.items.push(item || { brand:'Khaite', name:'Articolo aggiunto', meta:'Default · M', qty:1, old: 800, sale: 400 });
      window.toast({
        title: 'Aggiunto alla borsa',
        body: (item ? item.brand + ' · ' + item.name : 'Articolo aggiunto'),
        action: 'Vedi borsa',
        onAction: open,
      });
      // Update count in header if any
      document.querySelectorAll('#bag-count, .bag .count').forEach(c => {
        c.textContent = cart.items.reduce((s,i)=>s+i.qty,0);
      });
    };

    // Hook up: clicking header bag opens drawer (not navigation)
    setTimeout(() => {
      document.querySelectorAll('.bag').forEach(b => {
        // only intercept if it points to Carrello — keep desktop drawer
        b.addEventListener('click', (e) => {
          // Allow Cmd/Ctrl+click to open the real page
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          open();
        });
      });
    }, 200);

    // Init counters
    document.querySelectorAll('#bag-count, .bag .count').forEach(c => {
      c.textContent = cart.items.reduce((s,i)=>s+i.qty,0);
    });
  }

  // ── Quick view ────────────────────────────────────────
  function mountQuickView() {
    const overlay = document.createElement('div');
    overlay.className = 'qv-overlay';
    overlay.innerHTML = `
      <div class="qv-modal">
        <button class="qv-close" aria-label="Chiudi">×</button>
        <div class="qv-photo"><image-slot id="qv-photo" placeholder=""></image-slot></div>
        <div class="qv-info">
          <div class="brand" id="qv-brand"></div>
          <h2 id="qv-name"></h2>
          <div class="price">
            <span class="old" id="qv-old"></span>
            <span class="new" id="qv-new"></span>
            <span class="pct" style="background:var(--accent); color:var(--paper); padding:3px 8px; font-size:11px; letter-spacing:0.1em; margin-left:6px;" id="qv-pct"></span>
          </div>
          <div class="label">Colore: <span id="qv-color" style="text-transform:none; letter-spacing:0.04em; color:var(--mid); margin-left:6px;">Nero</span></div>
          <div class="color-row" id="qv-colors" style="margin-bottom: 20px;">
            <div class="color-pick on"><span class="dot" style="background:#1A1714"></span> Nero</div>
            <div class="color-pick"><span class="dot" style="background:#7A4A2E"></span> Cuoio</div>
            <div class="color-pick"><span class="dot" style="background:#D8C8A8"></span> Beige</div>
          </div>
          <div class="label">Misura</div>
          <div class="size-grid" style="grid-template-columns: repeat(5, 1fr); margin-bottom: 20px;">
            <button>XS</button><button>S</button><button class="on">M</button><button>L</button><button class="off">XL</button>
          </div>
          <div class="actions">
            <button class="btn btn-solid" id="qv-add">Aggiungi alla borsa</button>
            <button class="btn">♡</button>
          </div>
          <a href="Prodotto.html" class="full-link">Vedi tutti i dettagli →</a>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    function open(data) {
      document.getElementById('qv-brand').textContent = data.brand;
      document.getElementById('qv-name').textContent  = data.name;
      document.getElementById('qv-old').textContent   = eur(data.old);
      document.getElementById('qv-new').textContent   = eur(data.sale);
      document.getElementById('qv-pct').textContent   = `−${data.pct}%`;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close() { overlay.classList.remove('open'); document.body.style.overflow = ''; }
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    overlay.querySelector('.qv-close').addEventListener('click', close);
    document.getElementById('qv-add').addEventListener('click', () => {
      const data = {
        brand: document.getElementById('qv-brand').textContent,
        name:  document.getElementById('qv-name').textContent,
        meta:  'Nero · M',
        qty:   1,
        old:   parseInt(document.getElementById('qv-old').textContent.replace(/\D/g,'')),
        sale:  parseInt(document.getElementById('qv-new').textContent.replace(/\D/g,'')),
      };
      window.addToCart(data); close();
    });

    // Color & size pickers inside QV
    overlay.querySelectorAll('.color-pick').forEach(p => p.addEventListener('click', () => {
      overlay.querySelectorAll('.color-pick.on').forEach(x => x.classList.remove('on'));
      p.classList.add('on');
      document.getElementById('qv-color').textContent = p.textContent.trim();
    }));
    overlay.querySelectorAll('.size-grid button').forEach(b => b.addEventListener('click', () => {
      if (b.classList.contains('off')) return;
      overlay.querySelectorAll('.size-grid button.on').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
    }));

    // Auto-attach QV button to .card on PLP
    document.addEventListener('mouseenter', (e) => {
      if (!(e.target instanceof Element)) return;
      const card = e.target.closest && e.target.closest('.card');
      if (!card || card.dataset.qvAttached) return;
      card.dataset.qvAttached = '1';
      const btn = document.createElement('button');
      btn.className = 'qv';
      btn.textContent = 'Quick view';
      card.querySelector('.photo')?.appendChild(btn);
      btn.addEventListener('click', (ev) => {
        ev.preventDefault();
        const data = {
          brand: card.querySelector('.brand')?.textContent || 'Brand',
          name:  card.querySelector('.name')?.textContent  || 'Articolo',
          old:   parseInt((card.querySelector('.price .old')?.textContent || '0').replace(/\D/g,'')),
          sale:  parseInt((card.querySelector('.price .new')?.textContent || '0').replace(/\D/g,'')),
          pct:   parseInt((card.querySelector('.price .pct')?.textContent || '0').replace(/\D/g,'')),
        };
        open(data);
      });
    }, true);

    window.openQuickView = open;
  }

  // ── Mobile filter drawer ─────────────────────────────
  function mountFilterDrawer() {
    const main = document.querySelector('.plp main');
    const facets = document.querySelector('.facets');
    if (!main || !facets) return;

    // Trigger button
    const trigger = document.createElement('button');
    trigger.className = 'filter-trigger';
    trigger.innerHTML = `<span>Filtri</span><span class="count">3 attivi</span>`;
    main.insertBefore(trigger, main.firstChild);

    // Backdrop
    const back = document.createElement('div');
    back.className = 'drawer-backdrop';
    document.body.appendChild(back);

    // Inject head + apply into sidebar
    const head = document.createElement('div');
    head.className = 'facets-head';
    head.innerHTML = `<h3>Filtri</h3><button class="x" aria-label="Chiudi">×</button>`;
    facets.insertBefore(head, facets.firstChild);
    const apply = document.createElement('div');
    apply.className = 'facets-apply';
    apply.innerHTML = `<button>Mostra 1.207 capi</button>`;
    facets.appendChild(apply);

    function open() { facets.classList.add('open'); back.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function close() { facets.classList.remove('open'); back.classList.remove('open'); document.body.style.overflow = ''; }
    trigger.addEventListener('click', open);
    head.querySelector('.x').addEventListener('click', close);
    back.addEventListener('click', close);
    apply.querySelector('button').addEventListener('click', close);
  }

  // ── Auto-mount on DOM ready ───────────────────────────
  function init() {
    mountCookieBanner();
    // chrome.js mounts header asynchronously via innerHTML — give it a tick
    setTimeout(() => {
      mountMegaMenu();
      mountDrawer();
    }, 50);
    mountQuickView();
    mountFilterDrawer();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
