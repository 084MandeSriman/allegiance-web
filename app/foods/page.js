import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = { title: 'Foods & Exports — Allegiance India' };

export default function Foods() {
  return (
    <>
      <Nav active="foods" divisionLabel="Foods" />

      <div className="nav-division foods">
        <div className="div-label">Allegiance India · <em>Foods &amp; Exports</em></div>
        <ul>
          <li><Link href="/foods" className="active">Overview</Link></li>
          <li><Link href="/foods">Products</Link></li>
          <li><Link href="/foods">Infrastructure</Link></li>
          <li><Link href="/foods">Global Trade</Link></li>
          <li><Link href="/foods">For Buyers</Link></li>
          <li><Link href="/foods">Sustainability</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>

      <section className="div-hero foods">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <span className="current">Foods &amp; Exports</span>
          </div>
          <h1>From Indian farms and coasts <br />to <em>global tables.</em></h1>
          <p className="lead">Allegiance India&apos;s foods division sources, processes, and ships spices, seafood, rice, and ready-to-eat foods to buyers across Europe, East Asia, and beyond. AEO-certified Star Export House. Four processing facilities. Subsidiaries on two continents.</p>
          <div className="cta-group">
            <Link href="/contact" className="btn btn-primary">Browse Catalogue <span className="arrow">→</span></Link>
            <Link href="/contact" className="btn btn-secondary">Request a Sample</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--foods-deep)' }}>What We Do</div>
              <h2>Four categories. <em style={{ color: 'var(--foods-deep)' }}>One supply chain.</em></h2>
            </div>
            <div className="right">
              <p>Every product we export passes through our own facilities, our own quality systems, and our own documentation. That control is what makes the difference at the receiving port — whether you&apos;re a retailer in Düsseldorf, a HoReCa distributor in Singapore, or an importer in Dubai.</p>
            </div>
          </div>

          <div className="category-list">
            {[
              ['01.', 'Category One', 'Spices, Rice & Agri', 'Guntur chillies (whole, crushed and powder), turmeric fingers and powder, cumin, coriander, rice, and custom masala mixes. Fully traceable from farm to shipment. Available in retail, bulk, HoReCa and private label formats.', ['Chillies', 'Turmeric', 'Cumin', 'Coriander', 'Rice', 'Masala Mixes']],
              ['02.', 'Category Two', 'Marine & Seafood', 'Vannamei shrimp, tuna, swordfish, cuttlefish, squid, octopus and sea fish in whole, head-and-gutted, and fillet forms. HACCP-compliant cold chain from landing to loading. IQF and block frozen options for every global market.', ['Vannamei', 'Tuna', 'Swordfish', 'Cuttlefish', 'Squid', 'Octopus', 'Sea Fish']],
              ['03.', 'Category Three', 'Ready to Cook', 'Marinated seafood, frozen parottas, curries, gravies and snack bases. Blast frozen and IQF formats. Designed for QSRs, cloud kitchens, modern retailers, and households worldwide.', ['Marinated Seafood', 'Frozen Parottas', 'Gravies', 'Snack Bases']],
              ['04.', 'Category Four', 'Ready to Eat', 'Retort-pouch curries, biryanis, dal and lentil preparations with long ambient shelf life — ideal for retail, airlines and institutions. Plus fully cooked frozen biryanis, samosas, and South Indian tiffins for retail and food service.', ['Retort Curries', 'Retort Biryanis', 'Frozen Biryanis', 'Samosas', 'South Indian Tiffins']],
            ].map((c, i) => {
              const titleParts = c[2].split(' & ');
              return (
                <div key={i} className="category-row">
                  <div className="num">{c[0]}</div>
                  <h3>
                    <span className="small">{c[1]}</span>
                    {titleParts[0]}{titleParts[1] && <> <em style={{ fontStyle: 'italic', color: 'var(--foods-deep)' }}>&amp; {titleParts[1]}</em></>}
                  </h3>
                  <div className="body">
                    <p>{c[3]}</p>
                    <div className="items">
                      {c[4].map((it, j) => <span key={j}>{it}</span>)}
                    </div>
                  </div>
                  <div className="cta">
                    <Link href="/contact">View Range →</Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--foods-deep)' }}>Where We Operate</div>
              <h2>Four facilities. <em style={{ color: 'var(--foods-deep)' }}>Vertically integrated.</em></h2>
            </div>
            <div className="right">
              <p>From sourcing to dispatch, every step happens inside the Allegiance network. Owned facilities, owned quality systems, owned cold chain.</p>
            </div>
          </div>

          <div className="facilities">
            {[
              ['Guntur', 'Andhra Pradesh', 'Agri & RTE Hub', 'Spices, chillies, turmeric, cumin, coriander, rice, masala mixes, ready-to-cook and ready-to-eat processing.'],
              ['Cochin', 'Kerala', 'Marine & RTE Hub', 'Marine and seafood freezing; ready-to-cook and ready-to-eat food processing for international markets.'],
              ['Visakhapatnam', 'Andhra Pradesh', 'Marine Freezing', 'Dedicated marine and seafood freezing facility, supporting export of premium Vannamei, fish and cephalopods.'],
              ['Bhimavaram', 'Andhra Pradesh', 'Marine Freezing', 'Specialist seafood freezing facility located close to East Coast aquaculture clusters — minimising chain time.'],
            ].map((f, i) => (
              <div key={i} className="facility">
                <div className="city">{f[0]}</div>
                <div className="state">{f[1]}</div>
                <div className="type">{f[2]}</div>
                <p>{f[3]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Global Trade Network</div>
              <h2>A ready-made <em>global network.</em></h2>
            </div>
            <div className="right">
              <p>Sourcing from India, China, Vietnam, Thailand and other Asian origins. Distribution into Europe through our Budapest-based subsidiary and into East Asia through our Qingdao-based subsidiary. One point of accountability across the full trade route.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {[
              ['🇮🇳 Sourcing — India', 'var(--red)', 'From Indian Farms & Coasts', 'Guntur (chillies, turmeric, cumin, coriander, rice, masala). East Coast aquaculture (Vannamei, sea fish). Kerala (marine, RTE).'],
              ['🇨🇳 Distribution — East Asia', 'var(--red)', 'Qingdao Spark International', 'Sources Asian foods from China, Vietnam, Thailand and other regional origins; distributes into China and across East Asia.'],
              ['🇭🇺 Distribution — Europe', 'var(--foods)', 'Asiara Enterprises KFT', 'Budapest-based pan-European trading and distribution — seafood, spices, rice and value-added foods across the EU.'],
            ].map((card, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.05)', padding: '40px 32px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: card[1], fontWeight: 600, marginBottom: 18 }}>{card[0]}</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 500, marginBottom: 14, color: 'white' }}>{card[2]}</div>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)' }}>{card[3]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--foods-deep)' }}>Foods Credentials</div>
              <h2>Certifications that <em style={{ color: 'var(--foods-deep)' }}>clear every border.</em></h2>
            </div>
            <div className="right">
              <p>Eight active certifications and a paperwork discipline that means your shipment moves while others wait at the docks. Each one is verifiable on request.</p>
            </div>
          </div>

          <div className="cert-strip">
            {['ISO\n9001:2015', 'Star\nExport House', 'AEO\nCustoms', 'FSSAI', 'MPEDA', 'APEDA', 'Spices\nBoard', 'FIEO'].map((c, i) => (
              <div key={i} className="cert-badge" style={{ borderTop: '3px solid var(--foods)' }}>
                {c.split('\n').map((line, j) => (
                  <span key={j}>{line}{j < c.split('\n').length - 1 && <br />}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt final-cta">
        <div className="container">
          <div className="kicker" style={{ color: 'var(--foods-deep)', justifyContent: 'center', display: 'flex' }}>Let&apos;s Begin</div>
          <h2>Source from a partner that <em style={{ color: 'var(--foods-deep)' }}>owns the chain.</em></h2>
          <p>Talk to our trade team about volumes, specifications, private label options, or your specific market requirements.</p>
          <div className="cta-group">
            <Link href="/contact" className="btn btn-primary" style={{ background: 'var(--foods)' }}>Request a Sample <span className="arrow">→</span></Link>
            <Link href="/contact" className="btn btn-secondary">Schedule a Call</Link>
          </div>
        </div>
      </section>

      <Footer variant="foods" />
    </>
  );
}
