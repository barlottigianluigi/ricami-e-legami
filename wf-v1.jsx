/* global React, HeaderChrome, ImgBox, Product, SectionTitle, FooterChrome */
// Variation 1 — Editoriale Classico (Net-a-Porter feel)

function V1Editoriale({ density='regular' }) {
  const cols = density === 'dense' ? 5 : 4;
  return (
    <div className="wf" style={{ width: '100%', minHeight: '100%' }} data-screen-label="01 Editoriale">
      <HeaderChrome />

      {/* HERO — split editorial */}
      <section style={{ position:'relative', padding:'32px 32px 64px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'5fr 7fr', gap: 32, alignItems:'stretch' }}>
          <div style={{ display:'flex', flexDirection:'column', justifyContent:'center', paddingRight: 24 }}>
            <div className="label" style={{ marginBottom: 18 }}>Campagna · Primavera Estate 26</div>
            <h1 className="editorial" style={{
              fontSize: 68, fontWeight: 300, lineHeight: 1.05, margin:'0 0 24px', letterSpacing:'-0.01em'
            }}>
              I tessuti<br/>che <em style={{ color:'var(--accent)' }}>raccontano</em><br/>l'estate.
            </h1>
            <div className="hand" style={{ fontSize: 14, maxWidth: 360, marginBottom: 28 }}>
              Selezione curata dai nostri buyer · oltre 800 designer · sconti fino al 70%
            </div>
            <div style={{ display:'flex', gap: 12 }}>
              <span className="btn btn-solid">Scopri la collezione</span>
              <span className="btn">Guarda il film</span>
            </div>
          </div>
          <div style={{ position:'relative' }}>
            <ImgBox ratio="4/5" label="hero · campagna editoriale full-bleed" />
            <div className="note r" style={{ top: 18, right: 18 }}>
              foto editoriale grande<br/>stile NaP — modella +<br/>tessuto + spazio negativo
            </div>
          </div>
        </div>
      </section>

      <div className="rule-soft" />

      {/* JUST IN */}
      <section style={{ padding:'0 32px' }}>
        <SectionTitle kicker="Just in" title="Nuovi arrivi della settimana" link="Vedi tutti i 1.284 capi →" />
        <div style={{ display:'grid', gridTemplateColumns:`repeat(${cols}, 1fr)`, gap: 24 }}>
          {[
            ['Max Mara','Cappotto in lana','€ 1.890','€ 945'],
            ['Jil Sander','Camicia in seta','€ 720','€ 360'],
            ['The Row','Pantalone sartoriale','€ 1.150','€ 690'],
            ['Toteme','Trench oversize','€ 980','€ 588'],
            ['Khaite','Maglia in cashmere','€ 1.420','€ 710'],
          ].slice(0, cols).map((p, i) => (
            <Product key={i} brand={p[0]} name={p[1]} old={p[2]} sale={p[3]} size="IT 36–46" />
          ))}
        </div>
        <div style={{ textAlign:'center', marginTop: 32 }}>
          <span className="btn">Carica altri</span>
        </div>
      </section>

      {/* THE EDIT — editorial split */}
      <section style={{ padding:'96px 32px 32px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 48, alignItems:'center' }}>
          <ImgBox ratio="4/5" label="editoriale · still life" />
          <div style={{ paddingLeft: 24 }}>
            <div className="label" style={{ marginBottom: 14 }}>The Edit · n.04</div>
            <h3 className="editorial" style={{ fontSize: 44, fontWeight: 300, margin:'0 0 18px', lineHeight:1.1 }}>
              Il bianco,<br/>declinato in <em style={{ color:'var(--accent)' }}>cinque</em> modi.
            </h3>
            <div className="hand" style={{ fontSize: 14, marginBottom: 8 }}>↳ paragrafo editoriale · 4-5 righe</div>
            <div className="bar bar-thin" style={{ width:'100%', marginBottom: 8 }} />
            <div className="bar bar-thin" style={{ width:'94%', marginBottom: 8 }} />
            <div className="bar bar-thin" style={{ width:'88%', marginBottom: 8 }} />
            <div className="bar bar-thin" style={{ width:'72%', marginBottom: 24 }} />
            <span className="btn">Leggi il magazine</span>
          </div>
        </div>
      </section>

      {/* DESIGNER STRIP */}
      <section style={{ padding:'64px 32px', background:'#EDE8DD', borderTop:'1px solid var(--ink)', borderBottom:'1px solid var(--ink)' }}>
        <SectionTitle kicker="Designer" title="I brand del momento" link="Tutti i designer A → Z" />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap: 16 }}>
          {['Max Mara','Jil Sander','The Row','Toteme','Khaite','Lemaire'].map((b,i)=>(
            <div key={i} style={{ textAlign:'center' }}>
              <div className="box box-light" style={{ aspectRatio:'1/1', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <span className="editorial" style={{ fontSize: 22, fontWeight: 300 }}>{b}</span>
              </div>
              <div className="label label-mid" style={{ marginTop: 8 }}>{42 + i*7} capi</div>
            </div>
          ))}
        </div>
      </section>

      {/* CURATED CATEGORIES */}
      <section style={{ padding:'64px 32px 32px' }}>
        <SectionTitle title="Acquista per categoria" />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 24 }}>
          {[
            ['Abbigliamento','3.482 capi'],
            ['Borse & Pelletteria','1.207 capi'],
            ['Scarpe','2.118 capi'],
          ].map((c,i)=>(
            <div key={i} style={{ position:'relative' }}>
              <ImgBox ratio="3/4" />
              <div style={{ position:'absolute', left: 24, bottom: 24, color:'var(--paper)', mixBlendMode:'difference' }}>
                <div className="editorial" style={{ fontSize: 28, fontWeight: 300 }}>{c[0]}</div>
                <div className="label" style={{ marginTop: 4 }}>{c[1]} →</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section style={{ padding:'96px 32px', textAlign:'center' }}>
        <div className="label label-mid" style={{ marginBottom: 14 }}>Newsletter</div>
        <h3 className="editorial" style={{ fontSize: 36, fontWeight: 300, margin:'0 0 18px' }}>
          Iscriviti e ricevi il <em style={{ color:'var(--accent)' }}>10%</em> sul primo ordine
        </h3>
        <div style={{ display:'flex', maxWidth: 480, margin:'0 auto', borderBottom:'1px solid var(--ink)', paddingBottom: 8 }}>
          <span className="hand" style={{ flex:1, textAlign:'left', fontSize: 14 }}>la-tua-email@esempio.com</span>
          <span className="label">Iscriviti →</span>
        </div>
      </section>

      <FooterChrome />
    </div>
  );
}

window.V1Editoriale = V1Editoriale;
