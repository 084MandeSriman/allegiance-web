import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = { title: 'Healthcare — Allegiance India' };

export default function Healthcare() {
  return (
    <>
      <Nav active="healthcare" divisionLabel="Healthcare" />

      <div className="nav-division health">
        <div className="div-label">Allegiance India · <em>Healthcare</em></div>
        <ul>
          <li><Link href="/healthcare" className="active">Overview</Link></li>
          <li><Link href="/healthcare">NICaS Technology</Link></li>
          <li><Link href="/healthcare">Clinical Applications</Link></li>
          <li><Link href="/healthcare">For Hospitals</Link></li>
          <li><Link href="/healthcare">Regulatory</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>

      <section className="div-hero health">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">/</span>
            <span className="current">Healthcare</span>
          </div>
          <h1>Non-invasive haemodynamic <br />monitoring, <em>without compromise.</em></h1>
          <p className="lead">Through our partnership with Israel&apos;s NI Medical, Allegiance India brings the NICaS — Non-Invasive Cardiac System — to Indian and international hospitals. FDA-approved. CE-marked. Used in ICUs, cardiology departments and dialysis units around the world.</p>
          <div className="cta-group">
            <Link href="/contact" className="btn btn-primary">Request Clinical Demo <span className="arrow">→</span></Link>
            <Link href="/contact" className="btn btn-secondary">Procurement Enquiry</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--health-deep)' }}>What NICaS Does</div>
              <h2>Cardiac output, <em style={{ color: 'var(--health-deep)' }}>without a catheter.</em></h2>
            </div>
            <div className="right">
              <p>NICaS uses non-invasive whole-body bioimpedance to provide clinicians with real-time haemodynamic measurements — including stroke volume, cardiac output, total peripheral resistance, and fluid status — without the risks, costs and ICU resources associated with invasive monitoring.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 80, alignItems: 'start' }}>
            <div style={{ background: 'linear-gradient(135deg, var(--health) 0%, var(--health-deep) 100%)', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
              <div style={{ textAlign: 'center', color: 'white' }}>
                <div style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', opacity: 0.7, marginBottom: 20 }}>— Non-Invasive Cardiac System</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 88, fontWeight: 300, lineHeight: 1, marginBottom: 16, letterSpacing: '-0.04em' }}>NICaS</div>
                <div style={{ fontSize: 14, opacity: 0.8, fontStyle: 'italic', fontFamily: 'var(--serif)' }}>by NI Medical</div>
                <div style={{ marginTop: 40, paddingTop: 30, borderTop: '1px solid rgba(255,255,255,0.2)' }}>
                  <div style={{ fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: 8, opacity: 0.7 }}>Approved By</div>
                  <div style={{ display: 'flex', gap: 20, justifyContent: 'center', fontFamily: 'var(--serif)', fontStyle: 'italic' }}>
                    <span>FDA</span><span>·</span><span>CE</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <p style={{ fontFamily: 'var(--serif)', fontSize: 26, lineHeight: 1.35, marginBottom: 28, fontWeight: 400 }}>
                A portable bedside system that delivers <em style={{ color: 'var(--health-deep)', fontStyle: 'italic' }}>real-time haemodynamic data</em> in minutes — suitable for routine use across critical care, cardiology and nephrology.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                {[
                  ['Measures', 'Stroke volume · Cardiac output · Total peripheral resistance · Fluid status'],
                  ['Method', 'Whole-body bioimpedance · Non-invasive · No catheter · Bedside use'],
                  ['Time', 'Results in minutes · Repeatable measurements · Real-time monitoring'],
                  ['Approved', 'FDA 510(k) cleared · CE marked · Backed by peer-reviewed research'],
                ].map((b, i) => (
                  <div key={i} style={{ padding: 24, border: '1px solid var(--line)', borderTop: '3px solid var(--health)' }}>
                    <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--health-deep)', fontWeight: 700, marginBottom: 10 }}>— {b[0]}</div>
                    <div style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--ink-soft)' }}>{b[1]}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--health-deep)' }}>Clinical Applications</div>
              <h2>Where NICaS <em style={{ color: 'var(--health-deep)' }}>changes decisions.</em></h2>
            </div>
            <div className="right">
              <p>Three clinical settings where NICaS provides quantitative haemodynamic information that meaningfully changes patient management — across critical care, cardiology, and nephrology.</p>
            </div>
          </div>

          <div className="app-grid">
            {[
              ['Application 01', 'Critical Care & ICU', 'Real-time haemodynamic monitoring to guide fluid management, vasopressor titration, and response to therapy in critically ill patients — without the line-related risks of invasive alternatives.'],
              ['Application 02', 'Cardiology', 'Quantitative assessment of cardiac output and stroke volume to support heart failure management, treatment optimisation, and longitudinal patient follow-up across the cardiac care pathway.'],
              ['Application 03', 'Nephrology & Dialysis', 'Objective fluid status assessment to guide dry-weight determination, ultrafiltration planning, and reduction of intradialytic hypotensive events in haemodialysis patients.'],
            ].map((a, i) => (
              <div key={i} className="app-card">
                <div className="app-tag">— {a[0]}</div>
                <h4>{a[1]}</h4>
                <p>{a[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--health-deep)' }}>For Hospitals</div>
              <h2>From procurement <em style={{ color: 'var(--health-deep)' }}>to patient.</em></h2>
            </div>
            <div className="right">
              <p>We support hospital partners across the full deployment lifecycle — from initial clinical demonstration to ongoing service, ensuring NICaS becomes a routine part of your clinical workflow rather than an underutilised asset.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
            {[
              ['01', 'Clinical Demo', 'Pre-purchase demonstration and site assessment at your hospital.'],
              ['02', 'Procurement', 'Flexible options to suit institutional budgets and procurement cycles.'],
              ['03', 'Installation', 'Biomedical integration, IT support, network configuration.'],
              ['04', 'Training', 'Clinical training for nursing and medical teams — at your site.'],
              ['05', 'Service', 'Ongoing service, calibration, and consumables supply.'],
            ].map((s, i) => (
              <div key={i} style={{ background: 'white', border: '1px solid var(--line)', padding: '32px 22px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: -14, left: 22, background: 'var(--health)', color: 'white', padding: '4px 12px', fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>{s[0]}</div>
                <h5 style={{ fontFamily: 'var(--serif)', fontSize: 17, fontWeight: 500, color: 'var(--navy)', marginTop: 16, marginBottom: 10, lineHeight: 1.2 }}>{s[1]}</h5>
                <p style={{ fontSize: 12, lineHeight: 1.5, color: 'var(--ink-soft)' }}>{s[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker" style={{ color: 'var(--health-deep)' }}>Regulatory</div>
              <h2>Approved <em style={{ color: 'var(--health-deep)' }}>where it matters.</em></h2>
            </div>
            <div className="right">
              <p>NICaS technology, developed by NI Medical and distributed by Allegiance India, carries the regulatory approvals that matter to procurement and clinical teams.</p>
            </div>
          </div>

          <div className="reg-banner">
            <h5>NICaS — Regulatory Status</h5>
            <p>The NICaS Non-Invasive Cardiac System is approved by the United States Food and Drug Administration under the 510(k) pathway and carries the CE Mark for sale in the European Economic Area. Allegiance India distributes this technology in partnership with NI Medical, Israel. Indian regulatory documentation available on request.</p>
            <div className="badges">
              <span className="badge">FDA 510(k)</span>
              <span className="badge">CE Marked</span>
              <span className="badge">Indian Distribution — Allegiance India</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section final-cta">
        <div className="container">
          <div className="kicker" style={{ color: 'var(--health-deep)', justifyContent: 'center', display: 'flex' }}>See It In Your Setting</div>
          <h2>See NICaS in your <em style={{ color: 'var(--health-deep)' }}>clinical setting.</em></h2>
          <p>We&apos;re happy to arrange a no-obligation clinical demonstration at your hospital, or discuss procurement options with your administration.</p>
          <div className="cta-group">
            <Link href="/contact" className="btn btn-primary" style={{ background: 'var(--health)' }}>Request a Demo <span className="arrow">→</span></Link>
            <Link href="/contact" className="btn btn-secondary">Download Brochure</Link>
          </div>
        </div>
      </section>

      <Footer variant="health" />
    </>
  );
}
