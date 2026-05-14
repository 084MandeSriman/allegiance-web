import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = { title: 'Infrastructure — Allegiance India' };

export default function Infrastructure() {
  return (
    <>
      <Nav active="infrastructure" divisionLabel="Infrastructure" />

      <div className="nav-division infra">
        <div className="div-label">Allegiance India · <em>Infrastructure</em></div>
        <ul>
          <li><Link href="/infrastructure" className="active">Overview</Link></li>
          <li><Link href="/infrastructure">Capabilities</Link></li>
          <li><Link href="/infrastructure">Projects</Link></li>
          <li><Link href="/infrastructure">Safety &amp; Quality</Link></li>
          <li><Link href="/infrastructure">Approvals</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>

      <section className="div-hero infra">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <span className="current">Infrastructure</span>
          </div>
          <h1>Building the rail backbone <br />of a <em>growing nation.</em></h1>
          <p className="lead">Allegiance India executes railway infrastructure projects for Indian Railways and partner agencies — track laying, civil and structural works, and station infrastructure delivered to schedule, to specification, and to the highest safety standards.</p>
          <div className="cta-group">
            <Link href="#capabilities" className="btn btn-primary">View Capabilities <span className="arrow">→</span></Link>
            <Link href="/contact" className="btn btn-secondary">Project Enquiry</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--infra-deep)' }}>Division At a Glance</div>
              <h2>A new division. <em style={{ color: 'var(--infra-deep)' }}>Established standards.</em></h2>
            </div>
            <div className="right">
              <p>Allegiance India entered rail infrastructure in 2024 — bringing the same documentation discipline and on-time culture that defines our export business to government contracts.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: 'var(--line)', border: '1px solid var(--line)' }}>
            {[
              ['2024', 'Year Established', true],
              ['3', 'Core Capabilities', false],
              ['AP+', 'Geography Served', true],
              ['IR', 'Indian Railways Empanelled', false],
            ].map((s, i) => (
              <div key={i} style={{ background: 'white', padding: '40px 30px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: i === 3 ? 32 : 56, fontWeight: i === 3 ? 500 : 400, color: 'var(--infra-deep)', lineHeight: 1, marginBottom: i === 3 ? 14 : 8, fontStyle: s[2] ? 'italic' : 'normal', paddingTop: i === 3 ? 18 : 0 }}>{s[0]}</div>
                <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--ink-soft)', fontWeight: 600 }}>{s[1]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="capabilities">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--infra-deep)' }}>What We Do</div>
              <h2>Three areas of <em style={{ color: 'var(--infra-deep)' }}>capability.</em></h2>
            </div>
            <div className="right">
              <p>Allegiance India operates as a specialist railway infrastructure contractor, focused on the segments of work where execution discipline, documentation and safety culture matter most.</p>
            </div>
          </div>

          <div className="cap-grid">
            {[
              ['Capability 01', 'Track Laying', 'Plain-track and turnout laying, ballasting, sleeper placement, rail welding, and tamping — executed by trained crews to Indian Railways specifications. The discipline of getting the alignment right the first time, every time.'],
              ['Capability 02', 'Civil & Structural Works', 'Bridges, culverts, retaining walls, drainage, embankments, and ancillary civil infrastructure supporting rail corridors. Engineered to load standards, built to last decades of service life.'],
              ['Capability 03', 'Station Infrastructure', 'Platforms, station buildings, foot over bridges, passenger amenities, and supporting structures that turn rail corridors into functional networks for millions of daily passengers.'],
            ].map((c, i) => (
              <div key={i} className="cap-card">
                <div className="cap-num">— {c[0]}</div>
                <h4>{c[1]}</h4>
                <p>{c[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Safety &amp; Quality</div>
              <h2>Safety is <em>non-negotiable.</em></h2>
            </div>
            <div className="right">
              <p>Railway construction operates on live and adjacent infrastructure — there is no margin for shortcut. Our project sites run on documented safety protocols, regular toolbox talks, mandatory PPE compliance, and a near-miss reporting culture that catches problems before they become incidents.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {[
              ['— i.', 'Documented Protocols', 'Every site operates under written method statements and risk assessments approved before work begins.'],
              ['— ii.', 'Daily Toolbox Talks', 'Hazards reviewed with crews at the start of every shift. PPE compliance verified before any work commences.'],
              ['— iii.', 'Near-Miss Reporting', 'Catching problems before they become incidents. Open reporting culture without blame.'],
              ['— iv.', 'Quality Assurance', 'Built into the work, not bolted on at the end. Inspection checkpoints throughout the project lifecycle.'],
            ].map((s, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.05)', padding: '32px 28px', borderTop: '2px solid #5A92B3' }}>
                <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 14, color: '#5A92B3', marginBottom: 16 }}>{s[0]}</div>
                <h5 style={{ fontFamily: 'var(--serif)', fontSize: 18, fontWeight: 500, marginBottom: 10, color: 'white' }}>{s[1]}</h5>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)' }}>{s[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--infra-deep)' }}>Approvals &amp; Empanelment</div>
              <h2>Approved. <em style={{ color: 'var(--infra-deep)' }}>Empanelled.</em> Compliant.</h2>
            </div>
            <div className="right">
              <p>Allegiance India is registered and empanelled to undertake railway works for Indian Railways. Full vendor onboarding documentation is available on request to qualified parties.</p>
            </div>
          </div>

          <div style={{ background: 'white', border: '1px solid var(--line)', padding: '60px 50px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 60 }}>
              <div>
                <h4 style={{ fontFamily: 'var(--serif)', fontSize: 24, color: 'var(--navy)', marginBottom: 20, fontWeight: 500 }}>Government Recognition</h4>
                <ul style={{ listStyle: 'none' }}>
                  {['Indian Railways Empanelment', 'GST Registration', 'PAN & TAN', 'Udyam Registration'].map((item, i, arr) => (
                    <li key={i} style={{ padding: '16px 0', borderBottom: i < arr.length - 1 ? '1px solid var(--line-soft)' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 15, fontWeight: 500 }}>{item}</span>
                      <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--infra-deep)', fontWeight: 700 }}>Active</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 style={{ fontFamily: 'var(--serif)', fontSize: 24, color: 'var(--navy)', marginBottom: 20, fontWeight: 500 }}>For Procurement Teams</h4>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--ink-soft)', marginBottom: 20 }}>Complete vendor onboarding documentation — contractor class, zonal empanelments, RDSO approvals, financial credentials, technical capability statements — is available to qualified parties on request.</p>
                <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '14px 24px', background: 'var(--infra)', color: 'white', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                  Request Vendor Pack <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic' }}>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt final-cta">
        <div className="container">
          <div className="kicker" style={{ color: 'var(--infra-deep)', justifyContent: 'center', display: 'flex' }}>Let&apos;s Talk</div>
          <h2>Let&apos;s talk about <em style={{ color: 'var(--infra-deep)' }}>your project.</em></h2>
          <p>Whether you&apos;re a project owner, an EPC partner, a sub-contractor, or an equipment supplier — we&apos;d like to hear from you.</p>
          <div className="cta-group">
            <Link href="/contact" className="btn btn-primary" style={{ background: 'var(--infra)' }}>Project Enquiry <span className="arrow">→</span></Link>
            <Link href="/contact" className="btn btn-secondary">Vendor Registration</Link>
          </div>
        </div>
      </section>

      <Footer variant="infra" />
    </>
  );
}
