/* global React, ImgBox, Product */
// Variation 3 — Mobile Editorial (390px width)

function V3Mobile() {
  return (
    <div className="wf" style={{ width:'100%', minHeight:'100%' }} data-screen-label="03 Mobile">
      {/* status bar */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 20px 6px', fontFamily:'Inter Tight, sans-serif', fontSize: 12, fontWeight: 600 }}>
        <span>9:41</span>
        <span style={{ display:'flex', gap: 4 }}><span>●●●●</span> <span>📶</span> <span>▮▮▮</span></span>
      </div>

      {/* sticky top */}
      <header style={{ display:'grid', gridTemplateColumns:'auto 1fr auto', alignItems:'center', padding:'8px 20px 12px', borderBottom:'1px solid var(--light)' }}>
        <span className="label" style={{ fontSize: 12 }}>≡</span>
        <div className="brand-mark" style={{ fontSize: 18, textAlign:'center' }}>Ricami <span className="amp">&amp;</span> Legami</div>
        <span className="label" style={{ fontSize: 11, textAlign:'right' }}>⌕ · ♡ · ⊙</span>
      </header>

      {/* HERO */}
      <section style={{ padding:'12px 16px 24px', position:'relative' }}>
        <div style={{ position:'relative' }}>
          <ImgBox ratio="4/5" label="hero · campagna editoriale" />
          <div style={{ position:'absolute', left: 18, bottom: 18, color:'var(--paper)', mixBlendMode:'difference' }}>
            <div className="label" style={{ marginBottom: 6 }}>Primavera Estate 26</div>
            <div className="editorial" style={{ fontSize: 32, fontWeight: 300, lineHeight: 1.05 }}>
              I tessuti che<br/>raccontano<br/><em style={{ color:'var(--accent)' }}>l'estate.</em>
            </div>
          </div>
        </div>
        <div style={{ display:'flex', gap: 8, marginTop: 14 }}>
          <span className="btn btn-solid" style={{ flex: 1, padding:'12px' }}>Scopri</span>
          <span className="btn" style={{ flex: 1, padding:'12px' }}>The film</span>
        </div>
      </section>

      {/* CATEGORY CIRCLES — horizontal scroll */}
      <section style={{ padding:'0 0 24px', position:'relative' }}>
        <div className="label" style={{ padding:'0 20px 12px' }}>Acquista per categoria</div>
        <div style={{ display:'flex', gap: 14, padding:'0 20px', overflow:'hidden' }}>
          {['Novità','−70%','Abiti','Borse','Scarpe','Maglie','Pantaloni'].map((c,i)=>(
            <div key={i} style={{ textAlign:'center', flex:'0 0 auto' }}>
              <div className="box" style={{ width: 64, height: 64, borderRadius: 999, background: i===1 ? 'var(--accent-soft)' : '#ECE7DC' }} />
              <div className="label" style={{ fontSize: 9, marginTop: 8, color: i===1 ? 'var(--accent)' : 'var(--ink)' }}>{c}</div>
            </div>
          ))}
        </div>
        <div className="hand" style={{ padding:'6px 20px 0', fontSize: 11 }}>← scroll orizzontale →</div>
      </section>

      {/* SALE BANNER */}
      <section style={{ margin:'0 16px 24px', padding:'20px', border:'1px solid var(--ink)', textAlign:'center' }}>
        <div className="label" style={{ marginBottom: 6 }}>Saldi privati</div>
        <div className="editorial" style={{ fontSize: 28, fontWeight: 300 }}>
          Fino a <em style={{ color:'var(--accent)' }}>−70%</em>
        </div>
        <div className="hand" style={{ fontSize: 12, marginTop: 6 }}>termina tra 02 g · 14 h · 22 m</div>
      </section>

      {/* JUST IN — 2 col grid */}
      <section style={{ padding:'8px 16px 24px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 14 }}>
          <h3 className="editorial" style={{ fontSize: 22, fontWeight: 300, margin: 0 }}>Just in</h3>
          <span className="label" style={{ fontSize: 9 }}>Tutti 1.284 →</span>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12, rowGap: 24 }}>
          {[
            ['Max Mara','Cappotto lana','€ 1.890','€ 945'],
            ['Jil Sander','Camicia seta','€ 720','€ 360'],
            ['Toteme','Trench','€ 980','€ 588'],
            ['Khaite','Cashmere','€ 1.420','€ 710'],
          ].map((p,i)=>(
            <Product key={i} brand={p[0]} name={p[1]} old={p[2]} sale={p[3]} />
          ))}
        </div>
      </section>

      {/* EDITORIAL CARD */}
      <section style={{ padding:'24px 16px' }}>
        <ImgBox ratio="4/3" label="editoriale" />
        <div className="label" style={{ marginTop: 14 }}>The Edit · n.04</div>
        <h3 className="editorial" style={{ fontSize: 24, fontWeight: 300, margin:'8px 0 12px', lineHeight: 1.15 }}>
          Il bianco,<br/>declinato in <em style={{ color:'var(--accent)' }}>cinque</em> modi.
        </h3>
        <div className="bar bar-thin" style={{ width:'100%', marginBottom: 6 }} />
        <div className="bar bar-thin" style={{ width:'92%', marginBottom: 6 }} />
        <div className="bar bar-thin" style={{ width:'78%', marginBottom: 16 }} />
        <span className="btn">Leggi →</span>
      </section>

      {/* BRAND LIST */}
      <section style={{ padding:'24px 16px', background:'#EDE8DD', borderTop:'1px solid var(--ink)', borderBottom:'1px solid var(--ink)' }}>
        <div className="label" style={{ textAlign:'center', marginBottom: 8 }}>Designer</div>
        <h3 className="editorial" style={{ fontSize: 22, fontWeight: 300, textAlign:'center', margin:'0 0 20px' }}>
          Oltre <em style={{ color:'var(--accent)' }}>800 brand</em>
        </h3>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 0 }}>
          {['Max Mara','Jil Sander','The Row','Toteme','Khaite','Lemaire','Acne Studios','Ganni'].map((b,i)=>(
            <div key={i} className="editorial" style={{ fontSize: 16, fontWeight: 300, padding:'10px 4px', borderBottom:'1px solid var(--light)' }}>
              {b} <span className="label label-mid" style={{ fontSize: 9 }}>({40 + i*9})</span>
            </div>
          ))}
        </div>
        <div className="label" style={{ textAlign:'center', marginTop: 16, textDecoration:'underline', textUnderlineOffset: 3 }}>A → Z tutti i designer</div>
      </section>

      {/* NEWSLETTER */}
      <section style={{ padding:'40px 20px', textAlign:'center' }}>
        <div className="label label-mid" style={{ marginBottom: 10 }}>Newsletter</div>
        <h3 className="editorial" style={{ fontSize: 22, fontWeight: 300, margin:'0 0 16px', lineHeight: 1.2 }}>
          Iscriviti, ricevi<br/>il <em style={{ color:'var(--accent)' }}>10%</em> sul primo ordine
        </h3>
        <div style={{ display:'flex', borderBottom:'1px solid var(--ink)', paddingBottom: 6, textAlign:'left' }}>
          <span className="hand" style={{ flex:1, fontSize: 13 }}>la-tua-email@…</span>
          <span className="label" style={{ fontSize: 10 }}>→</span>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding:'20px 16px', borderTop:'1px solid var(--light)' }}>
        {[
          ['Spedizione gratuita','sopra € 200'],
          ['Resi gratuiti','entro 30 giorni'],
          ['Autenticità garantita','verifica capo per capo'],
        ].map((s,i)=>(
          <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 0', borderBottom: i<2 ? '1px solid var(--light)' : 'none' }}>
            <div>
              <div className="label">{s[0]}</div>
              <div className="hand" style={{ fontSize: 11, marginTop: 2 }}>{s[1]}</div>
            </div>
            <span className="label">›</span>
          </div>
        ))}
      </section>

      {/* mini footer */}
      <section style={{ padding:'24px 16px 100px', textAlign:'center' }}>
        <div className="brand-mark" style={{ fontSize: 18 }}>Ricami <span className="amp">&amp;</span> Legami</div>
        <div className="label label-mid" style={{ fontSize: 9, marginTop: 12 }}>© 2026 · IT · EUR € · Cookie · Privacy</div>
      </section>

      {/* sticky bottom nav */}
      <nav style={{
        position:'sticky', bottom: 0, left: 0, right: 0,
        background:'var(--paper)', borderTop:'1px solid var(--ink)',
        display:'grid', gridTemplateColumns:'repeat(5, 1fr)',
        padding:'12px 0 18px', textAlign:'center'
      }}>
        {[['Shop','●'],['Designer','◐'],['Sale','◆'],['Wishlist','♡'],['Account','○']].map((n,i)=>(
          <div key={i}>
            <div style={{ fontSize: 16, color: i===0 ? 'var(--accent)' : 'var(--ink)' }}>{n[1]}</div>
            <div className="label" style={{ fontSize: 8, marginTop: 4, color: i===0 ? 'var(--accent)' : 'var(--ink)' }}>{n[0]}</div>
          </div>
        ))}
      </nav>
    </div>
  );
}

window.V3Mobile = V3Mobile;
