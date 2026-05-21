/* global React */
// Wireframe shared building blocks

const { useState } = React;

// ── tiny ascii / svg helpers ──────────────────────────────────────────
function Sketch({ children, style }) {
  return <div className="wf" style={style}>{children}</div>;
}

// box that looks like a placeholder image (slash through)
function ImgBox({ ratio = '3/4', label, accent, style }) {
  return (
    <div style={{ aspectRatio: ratio, position: 'relative', ...style }}>
      <div className="box box-img" style={{
        position:'absolute', inset:0, background: accent ? 'var(--accent-soft)' : '#ECE7DC'
      }} />
      {label && (
        <span className="hand" style={{
          position:'absolute', left:'50%', top:'50%',
          transform:'translate(-50%,-50%) rotate(-3deg)',
          background:'var(--paper)', padding:'2px 8px', whiteSpace:'nowrap', fontSize:13
        }}>{label}</span>
      )}
    </div>
  );
}

// product card placeholder — image + 2 type bars + price
function Product({ brand='Brand', name='Nome capo', old='€ 0,00', sale='€ 0,00', size, accent }) {
  return (
    <div className="product">
      <ImgBox accent={accent} />
      <div className="label" style={{ marginTop: 4 }}>{brand}</div>
      <div className="hand" style={{ fontSize: 13, color:'var(--ink)' }}>{name}</div>
      <div className="price" style={{ fontFamily:'Inter Tight, sans-serif', fontSize: 11 }}>
        <span className="old">{old}</span>
        <span className="new">{sale}</span>
      </div>
      {size && <div className="label label-mid" style={{ fontSize: 9 }}>{size}</div>}
    </div>
  );
}

// header chrome — utility bar + logo + nav (Net-a-Porter style)
function HeaderChrome({ accent, withSearch=true }) {
  return (
    <header style={{ background:'var(--paper)' }}>
      <div className="utility-bar">
        <div className="label label-mid">IT · EUR € · Spedizione in Italia</div>
        <div className="hand" style={{ fontSize: 12 }}>↳ utility bar (lingua / valuta / spedizione)</div>
        <div className="label">Account · Wishlist · Borsa (0)</div>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr auto 1fr', alignItems:'center', padding:'18px 32px 0' }}>
        <div className="label" style={{ display:'flex', gap: 14 }}>
          <span>≡ Menu</span>
          {withSearch && <span>⌕ Cerca</span>}
        </div>
        <div className="brand-mark">Ricami <span className="amp">&amp;</span> Legami</div>
        <div className="label" style={{ textAlign:'right' }}>Servizio clienti · Aiuto</div>
      </div>
      <nav className="nav-row">
        <span>Novità</span>
        <span>Designer</span>
        <span>Abbigliamento</span>
        <span>Scarpe</span>
        <span>Borse</span>
        <span>Accessori</span>
        <span>Gioielli</span>
        <span style={{ color: 'var(--accent)' }}>Sale −70%</span>
        <span className="hand-ink">The Edit</span>
      </nav>
      <div className="rule-soft" />
    </header>
  );
}

// section title (editorial centered)
function SectionTitle({ kicker, title, link }) {
  return (
    <div style={{ textAlign:'center', padding:'56px 0 24px' }}>
      {kicker && <div className="label label-mid" style={{ marginBottom: 10 }}>{kicker}</div>}
      <h2 className="editorial" style={{
        fontSize: 36, fontWeight: 300, margin:0, letterSpacing:'0.02em'
      }}>{title}</h2>
      {link && <div className="label" style={{ marginTop: 14, textDecoration:'underline', textUnderlineOffset:4 }}>{link}</div>}
    </div>
  );
}

// footer chrome
function FooterChrome() {
  return (
    <footer style={{ borderTop:'1px solid var(--ink)', marginTop: 40, padding:'48px 32px 24px' }}>
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr 1fr', gap: 32, alignItems:'start' }}>
        <div>
          <div className="brand-mark" style={{ fontSize: 22 }}>Ricami <span className="amp">&amp;</span> Legami</div>
          <div className="hand" style={{ fontSize: 12, marginTop: 10, maxWidth: 260 }}>
            Outlet multibrand · spedizione in tutto il mondo · resi gratuiti entro 30 giorni
          </div>
        </div>
        {['Assistenza','Azienda','Legale','Seguici'].map((h,i)=>(
          <div key={i}>
            <div className="label" style={{ marginBottom: 12 }}>{h}</div>
            {[0,1,2,3].map(j => <div key={j} className="bar bar-thin bar-light" style={{ width: 70 + (j*7)%40, marginBottom: 8 }} />)}
          </div>
        ))}
      </div>
      <div className="rule-soft" style={{ margin:'32px 0 16px' }} />
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div className="label label-mid">© 2026 Ricami &amp; Legami · P.IVA · Cookie · Privacy</div>
        <div className="label label-mid">Pagamenti: Visa · MC · Amex · PayPal · Klarna</div>
      </div>
    </footer>
  );
}

Object.assign(window, { Sketch, ImgBox, Product, HeaderChrome, SectionTitle, FooterChrome });
