import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Allegiance India — From Indian Foundations. To Global Impact.',
};

export default function Home() {
  return (
    <>
      <Nav active="home" divisionLabel="Group" />

      <section className="hero">
        <div className="hero-inner">
          <div>
            <div className="eyebrow">A Multi-Vertical Indian Enterprise</div>
            <h1>From Indian <em>foundations.</em><br /><span className="light">To global impact.</span></h1>
            <p className="lead">Allegiance India is a multi-vertical enterprise spanning food exports, rail infrastructure, and advanced healthcare technology — built in India, trusted across three continents.</p>
            <div className="cta-group">
              <Link href="#businesses" className="btn btn-primary">Explore Our Businesses <span className="arrow">→</span></Link>
              <Link href="/contact" className="btn btn-secondary">Get in Touch</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card float-1">
              <div className="label">Established</div>
              <div className="figure">2021</div>
              <div className="desc">Founded in Guntur, Andhra Pradesh — the spice capital of India.</div>
            </div>
            <div className="hero-card float-2">
              <div className="label">Recognised</div>
              <div className="figure">Star Export House</div>
              <div className="desc">Government-conferred status. AEO certified by Indian Customs.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="stat-strip">
        <div className="stat"><div className="figure">2021</div><div className="label">Established</div></div>
        <div className="stat"><div className="figure"><em>3</em></div><div className="label">Business Verticals</div></div>
        <div className="stat"><div className="figure"><em>3</em></div><div className="label">Countries</div></div>
        <div className="stat"><div className="figure"><em>4</em></div><div className="label">Processing Facilities</div></div>
        <div className="stat"><div className="figure"><em>8</em></div><div className="label">Certifications</div></div>
      </section>

      <section className="section" id="businesses">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Who We Are</div>
              <h2>One group. <em>Three disciplines.</em> A single standard.</h2>
            </div>
            <div className="right">
              <p>Allegiance India was founded in 2021 on a simple conviction: that Indian enterprises can compete with anyone in the world — provided they're built on quality, traceability, and an obsession with delivery. Today we operate across three carefully chosen verticals, each carrying the same Allegiance commitment to documentation, compliance, and on-time performance.</p>
            </div>
          </div>

          <div className="pillars">
            <Link href="/foods" className="pillar foods">
              <div className="num">No. 01</div>
              <h3>Foods &amp; Exports</h3>
              <div className="division-line">Allegiance India · Foods</div>
              <p>Spices, seafood, and ready-to-eat foods sourced, processed and delivered to buyers across Europe, East Asia, and beyond. AEO-certified Star Export House.</p>
              <div className="tags">
                <span className="tag">Spices</span>
                <span className="tag">Seafood</span>
                <span className="tag">RTE Foods</span>
                <span className="tag">Private Label</span>
              </div>
              <span className="explore">Explore Foods <span className="arrow">→</span></span>
            </Link>

            <Link href="/infrastructure" className="pillar infra">
              <div className="num">No. 02</div>
              <h3>Infrastructure</h3>
              <div className="division-line">Allegiance India · Infrastructure</div>
              <p>Executing railway infrastructure projects across India since 2024 — track laying, civil and structural works, and station infrastructure for the country's expanding rail network.</p>
              <div className="tags">
                <span className="tag">Rail Construction</span>
                <span className="tag">Civil Works</span>
                <span className="tag">Stations</span>
                <span className="tag">Govt Contracts</span>
              </div>
              <span className="explore">Explore Infrastructure <span className="arrow">→</span></span>
            </Link>

            <Link href="/healthcare" className="pillar health">
              <div className="num">No. 03</div>
              <h3>Healthcare</h3>
              <div className="division-line">Allegiance India · Healthcare</div>
              <p>Bringing FDA-approved, CE-marked NICaS non-invasive haemodynamic monitoring to Indian and international hospitals — through our partnership with Israel's NI Medical.</p>
              <div className="tags">
                <span className="tag">NICaS</span>
                <span className="tag">ICU</span>
                <span className="tag">Cardiology</span>
                <span className="tag">Nephrology</span>
              </div>
              <span className="explore">Explore Healthcare <span className="arrow">→</span></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Global Presence</div>
              <h2>Three nations. <em>One operating standard.</em></h2>
            </div>
            <div className="right">
              <p>Allegiance sources from across Asia and distributes into Europe through a network of group entities — each focused on the markets it knows best, all bound by the same documentation discipline.</p>
            </div>
          </div>

          <div className="presence-grid">
            <div className="presence-card">
              <div className="flag">🇮🇳 India · Headquarters</div>
              <h4>Allegiance India LLP</h4>
              <div className="role">Parent Entity · Guntur</div>
              <p>Manages food exports, railway construction, and healthcare technology distribution. AEO-certified Star Export House. Four processing facilities across Andhra Pradesh and Kerala.</p>
            </div>
            <div className="presence-card china">
              <div className="flag">🇨🇳 China · Subsidiary</div>
              <h4>Qingdao Spark International</h4>
              <div className="role">East Asia Sourcing &amp; Distribution</div>
              <p>Sources Asian foods from China, Vietnam, Thailand and other regional origins, and distributes into China and across East Asia.</p>
            </div>
            <div className="presence-card hungary">
              <div className="flag">🇭🇺 Hungary · Subsidiary</div>
              <h4>Asiara Enterprises KFT</h4>
              <div className="role">Pan-European Distribution</div>
              <p>Budapest-based trading and distribution arm serving the entire European Union with seafood, spices, rice and value-added foods.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Why Allegiance</div>
              <h2>Six reasons buyers and partners <em>choose us.</em></h2>
            </div>
            <div className="right">
              <p>The same operating philosophy runs through every business we operate. Here&apos;s what it produces.</p>
            </div>
          </div>

          <div className="why-grid">
            {[
              ['— i.', 'Vertical Integration', 'From sourcing to processing to packing to last-mile distribution — we own or directly manage every link in the chain. No hidden middlemen. No quality drift between stages.'],
              ['— ii.', 'A Ready-Made Global Network', 'Subsidiaries in China and Hungary give you Asian-origin supply and European distribution from day one — without the investment of building it yourself.'],
              ['— iii.', 'Star Export House & AEO', 'Government-recognised status means faster customs, priority handling, and pre-verified compliance on every shipment — reducing your lead times and your risk.'],
              ['— iv.', 'Diversification That Reduces Risk', 'Three uncorrelated business verticals give us the financial resilience to invest, hold inventory, extend credit, and stand behind commitments through any cycle.'],
              ['— v.', 'Documentation That Clears Borders', 'Eight active certifications and a paperwork discipline that means your shipment moves while others wait at the docks.'],
              ['— vi.', 'Built for Long-Term Partners', 'We\u2019re not transactional. The buyers we onboarded in 2021 are still with us. We invest in private label, formulation, custom formats, and relationship pricing.'],
            ].map((c, i) => (
              <div key={i} className="why-card">
                <div className="why-num">{c[0]}</div>
                <h4>{c[1]}</h4>
                <p>{c[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Credentials</div>
              <h2>Documents you <em>can verify.</em></h2>
            </div>
            <div className="right">
              <p>Every Allegiance shipment, project, and installation is backed by documentation that meets the standards of the most demanding regulatory regimes worldwide.</p>
            </div>
          </div>

          <div className="cert-strip">
            {['ISO\n9001:2015', 'Star\nExport House', 'AEO\nCustoms', 'FSSAI', 'MPEDA', 'APEDA', 'Spices\nBoard', 'FIEO'].map((c, i) => (
              <div key={i} className="cert-badge">
                {c.split('\n').map((line, j) => (
                  <span key={j}>{line}{j < c.split('\n').length - 1 && <br />}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Leadership</div>
              <h2>Driven by <em>vision.</em></h2>
            </div>
            <div className="right">
              <p>Under his leadership, Allegiance India achieved Star Export House status within a few years of inception, established subsidiaries on two continents, and diversified into rail infrastructure and healthcare.</p>
            </div>
          </div>

          <div className="founder-block">
            <div className="founder-portrait">
              <div className="name-plate">
                <div className="name">Sandeep Kumar Vagwala</div>
                <div className="role">Founder &amp; Managing Partner</div>
              </div>
            </div>
            <div className="founder-text">
              <div className="pull">An <em>Indian enterprise</em>, built on documentation discipline and an obsession with delivery, can earn the trust of buyers anywhere in the world.</div>
              <p>Sandeep Kumar Vagwala founded Allegiance India in 2021 with a vision that has shaped every decision the company has made since. His approach to building Allegiance has been deliberate rather than opportunistic — entering each new vertical only when the company had the operational maturity to deliver to its own standards.</p>
              <p>Three businesses. One operating standard. A single source of accountability.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer variant="group" />
    </>
  );
}
