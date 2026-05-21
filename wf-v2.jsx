/* global React, HeaderChrome, ImgBox, Product, SectionTitle, FooterChrome */
// Variation 2 — Outlet (more commercial, denser, sale-forward but still quiet)

function V2Outlet({ density='dense' }) {
  const cols = density === 'dense' ? 5 : 4;
  return (
    <div className="wf" style={{ width:'100%', minHeight:'100%' }} data-screen-label="02 Outlet">
      {/* Sale ribbon */}
      <div style={{ background:'var(--ink)', color:'var(--paper)', textAlign:'center', padding:'8px 0', fontFamily:'Inter Tight, sans-serif', fontSize: 11, letterSpacing:'0.2em', textTransform:'uppercase' }}>
        Saldi privati — fino a −70% · termina tra 02 g · 14 h · 22 m
      </div>
      <HeaderChrome />

      {/* HERO — triptych: 3 panels side by side */}
      <section style={{ padding:'24px 32px 0', position:'relative' }}>
        <div className="note" style={{ top: 36, left: 50 }}>
          hero a 3 pannelli — meno<br/>"campagna unica", più<br/>ingressi shoppable
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr 1fr', gap: 16, height: 540 }}>
          <div style={{ position:'relative' }}>
            <ImgBox ratio="auto" style={{ height:'100%' }} />
            <div style={{ position:'absolute', left: 28, bottom: 28, color:'var(--paper)', mixBlendMode:'difference' }}>
              <div className="label" style={{ marginBottom: 8 }}>Saldi privati</div>
              <div className="editorial" style={{ fontSize: 52, fontWeight: 300, lineHeight: 1 }}>Fino a<br/><span style={{ color:'var(--accent)' }}>−70%</span></div>
              <div className="label" style={{ marginTop: 12 }}>Acquista ora →</div>
            </div>
          </div>
          <div style={{ position:'relative' }}>
            <ImgBox ratio="auto" style={{ height:'100%' }} />
            <div style={{ position:'absolute', left: 24, bottom: 24, color:'var(--paper)', mixBlendMode:'difference' }}>
              <div className="label" style={{ marginBottom: 6 }}>Just in</div>
              <div className="editorial" style={{ fontSize: 32, fontWeight: 300, lineHeight: 1.05 }}>Nuovi<br/>arrivi</div>
            </div>
          </div>
          <div style={{ position:'relative' }}>
            <ImgBox ratio="auto" style={{ height:'100%' }} />
            <div style={{ position:'absolute', left: 24, bottom: 24, color:'var(--paper)', mixBlendMode:'difference' }}>
              <div className="label" style={{ marginBottom: 6 }}>Designer</div>
              <div className="editorial" style={{ fontSize: 32, fontWeight: 300, lineHeight: 1.05 }}>Khaite,<br/>The Row<br/>&amp; co.</div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES TILES */}
      <section style={{ padding:'64px 32px 32px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 24 }}>
          <h2 className="editorial" style={{ fontSize: 28, fontWeight: 300, margin: 0 }}>Acquista per categoria</h2>
          <span className="label">Tutte →</span>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap: 12 }}>
          {['Abiti','Capispalla','Maglieria','Pantaloni','Borse','Scarpe'].map((c,i)=>(
            <div key={i} style={{ textAlign:'center' }}>
              <ImgBox ratio="1/1" />
              <div className="label" style={{ marginTop: 10 }}>{c}</div>
              <div className="label label-mid" style={{ fontSize: 9 }}>{420 + i*87} pz</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT GRID — dense */}
      <section style={{ padding:'48px 32px 0' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 8 }}>
          <h2 className="editorial" style={{ fontSize: 28, fontWeight: 300, margin: 0 }}>
            Fino a <em style={{ color:'var(--accent)' }}>−70%</em> · selezione dell'editore
          </h2>
          <div className="label">Ordina per: Più venduti ▾</div>
        </div>
        {/* filter chips */}
        <div style={{ display:'flex', gap: 10, marginTop: 16, marginBottom: 28, flexWrap:'wrap' }}>
          {['Tutto','Abiti','Capispalla','Borse','Scarpe','Sotto € 200','Sotto € 500'].map((f,i)=>(
            <span key={i} className="label" style={{
              padding:'6px 12px', border:'1px solid var(--ink)',
              background: i===0 ? 'var(--ink)' : 'transparent',
              color: i===0 ? 'var(--paper)' : 'var(--ink)'
            }}>{f}</span>
          ))}
        </div>
        <div style={{ display:'grid', gridTemplateColumns:`repeat(${cols}, 1fr)`, gap: 18, rowGap: 36 }}>
          {Array.from({ length: cols * 2 }).map((_,i) => {
            const brands = ['Max Mara','Jil Sander','Toteme','The Row','Khaite','Lemaire','Acne','Ganni','Loewe','Marni'];
            return <Product key={i} brand={brands[i % brands.length]}
              name={['Cappotto cammello','Camicia in seta','Trench','Maglia cashmere','Pantalone sartoriale'][i%5]}
              old={`€ ${[1890,720,980,1420,1150][i%5]}`}
              sale={`€ ${[945,360,588,710,690][i%5]}`}
              accent={i===0}
            />;
          })}
        </div>
        <div style={{ textAlign:'center', marginTop: 36 }}>
          <span className="btn">Vedi tutti i 2.847 capi</span>
        </div>
      </section>

      {/* BRAND CAROUSEL */}
      <section style={{ marginTop: 80, padding:'48px 0', background:'var(--ink)', color:'var(--paper)', position:'relative' }}>
        <div style={{ textAlign:'center', marginBottom: 32 }}>
          <div className="label" style={{ color:'var(--paper)' }}>Designer · A → Z</div>
          <h2 className="editorial" style={{ fontSize: 32, fontWeight: 300, margin:'10px 0 0' }}>
            Oltre <em style={{ color:'var(--accent-soft)' }}>800 brand</em> selezionati
          </h2>
        </div>
        <div style={{ display:'flex', gap: 48, overflow:'hidden', padding:'0 32px', justifyContent:'space-between' }}>
          {['MAX MARA','JIL SANDER','THE ROW','TOTEME','KHAITE','LEMAIRE','ACNE STUDIOS','GANNI'].map((b,i)=>(
            <div key={i} className="editorial" style={{ fontSize: 22, fontWeight: 300, opacity: 0.85, whiteSpace:'nowrap' }}>{b}</div>
          ))}
        </div>
        <div style={{ textAlign:'center', marginTop: 28 }}>
          <span className="label" style={{ color:'var(--paper)', borderBottom:'1px solid var(--paper)', paddingBottom: 4 }}>A · B · C · D · E · F · … · Z</span>
        </div>
      </section>

      {/* LOOK DEL MOMENTO — outfit */}
      <section style={{ padding:'80px 32px 32px' }}>
        <SectionTitle kicker="Look del momento" title="Outfit completo · da € 1.190" />
        <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap: 32 }}>
          <ImgBox ratio="4/5" label="look completo · modella full-body" />
          <div style={{ display:'flex', flexDirection:'column', gap: 16 }}>
            {[
              ['Toteme','Trench oversize','€ 980','€ 588'],
              ['The Row','Camicia in seta','€ 720','€ 360'],
              ['Khaite','Pantalone wide','€ 890','€ 445'],
              ['Lemaire','Borsa Croissant','€ 1.200','€ 720'],
            ].map((p,i)=>(
              <div key={i} style={{ display:'grid', gridTemplateColumns:'80px 1fr auto', gap: 14, alignItems:'center', padding:'8px 0', borderBottom:'1px solid var(--light)' }}>
                <ImgBox ratio="1/1" />
                <div>
                  <div className="label">{p[0]}</div>
                  <div className="hand" style={{ fontSize: 13, marginTop: 2 }}>{p[1]}</div>
                  <div style={{ fontSize: 11, fontFamily:'Inter Tight, sans-serif' }}>
                    <span style={{ textDecoration:'line-through', color:'var(--mid)' }}>{p[2]}</span>{' '}
                    <span style={{ color:'var(--accent)', fontWeight: 500 }}>{p[3]}</span>
                  </div>
                </div>
                <span className="label" style={{ border:'1px solid var(--ink)', padding:'6px 10px' }}>+ Borsa</span>
              </div>
            ))}
            <span className="btn btn-solid" style={{ marginTop: 12, alignSelf:'flex-start' }}>Aggiungi tutto · € 2.113</span>
          </div>
        </div>
      </section>

      {/* SERVICES STRIP */}
      <section style={{ padding:'32px', borderTop:'1px solid var(--ink)', borderBottom:'1px solid var(--ink)', margin:'48px 0 0' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 32, textAlign:'center' }}>
          {[
            ['Spedizione gratuita','Sopra € 200, in tutta Italia'],
            ['Resi gratuiti','Entro 30 giorni'],
            ['Autenticità garantita','Verifica capo per capo'],
            ['Servizio clienti','Lun-Sab · 9-19 · IT/EN'],
          ].map((s,i)=>(
            <div key={i}>
              <div className="label" style={{ marginBottom: 6 }}>{s[0]}</div>
              <div className="hand" style={{ fontSize: 12 }}>{s[1]}</div>
            </div>
          ))}
        </div>
      </section>

      <FooterChrome />
    </div>
  );
}

window.V2Outlet = V2Outlet;
