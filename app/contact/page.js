import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = { title: 'Contact — Allegiance India' };

export default function Contact() {
  return (
    <>
      <Nav active="contact" divisionLabel="Group" />

      <section className="hero" style={{ paddingBottom: 90 }}>
        <div className="hero-inner" style={{ gridTemplateColumns: '1fr' }}>
          <div>
            <div className="eyebrow">Get in Touch</div>
            <h1 style={{ maxWidth: 1000 }}>Let&apos;s build <em>something together.</em></h1>
            <p className="lead" style={{ maxWidth: 700 }}>Whether you&apos;re a buyer, a project partner, a hospital procurement team, or an investor — we&apos;d like to hear from you.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 80 }}>
            {[
              { color: 'var(--foods)', deep: 'var(--foods-deep)', tag: 'Foods Division', title: 'Buyer & Trade Enquiries', desc: 'Spices, seafood, RTC, RTE, private label, and export enquiries — for buyers and distributors worldwide.', cta: 'Foods Enquiry →' },
              { color: 'var(--infra)', deep: 'var(--infra-deep)', tag: 'Infrastructure', title: 'Project & Tender Enquiries', desc: 'Railway construction project enquiries, EPC partnerships, vendor and sub-contractor registration.', cta: 'Infrastructure Enquiry →' },
              { color: 'var(--health)', deep: 'var(--health-deep)', tag: 'Healthcare', title: 'Hospital & Clinical Enquiries', desc: 'NICaS clinical demonstrations, hospital procurement, biomedical integration, training and service.', cta: 'Healthcare Enquiry →' },
            ].map((c, i) => (
              <div key={i} style={{ background: 'white', padding: '50px 36px', borderTop: `4px solid ${c.color}` }}>
                <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: c.deep, fontWeight: 700, marginBottom: 18 }}>{c.tag}</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 26, fontWeight: 500, color: 'var(--navy)', marginBottom: 16, lineHeight: 1.2 }}>{c.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--ink-soft)', marginBottom: 28 }}>{c.desc}</p>
                <a href="mailto:info@allegianceindia.com" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: c.deep, paddingTop: 20, borderTop: '1px solid var(--line)', width: '100%' }}>
                  {c.cta}
                </a>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, background: 'var(--paper-warm)', padding: 60 }}>
            <div>
              <div className="kicker" style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--red)', fontWeight: 600, marginBottom: 20 }}>Headquarters</div>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: 32, fontWeight: 500, color: 'var(--navy)', marginBottom: 24, lineHeight: 1.15 }}>Allegiance India LLP</h3>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--ink-soft)', marginBottom: 32 }}>
                D-201, NCC Urban Park Square,<br />
                Pattabhipuram, Guntur — 522006,<br />
                Andhra Pradesh, India.
              </p>
              <div style={{ paddingTop: 24, borderTop: '1px solid var(--line)' }}>
                <div style={{ marginBottom: 12 }}>
                  <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-soft)', fontWeight: 600, marginRight: 12 }}>Phone</span>
                  <a href="tel:+919030934449" style={{ fontFamily: 'var(--serif)', fontSize: 18, color: 'var(--navy)' }}>+91 90309 34449</a>
                </div>
                <div>
                  <span style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--ink-soft)', fontWeight: 600, marginRight: 12 }}>Email</span>
                  <a href="mailto:info@allegianceindia.com" style={{ fontFamily: 'var(--serif)', fontSize: 18, color: 'var(--navy)' }}>info@allegianceindia.com</a>
                </div>
              </div>
            </div>

            <div>
              <div className="kicker" style={{ fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--red)', fontWeight: 600, marginBottom: 20 }}>Group Companies</div>
              <div style={{ display: 'grid', gap: 24 }}>
                <div style={{ paddingBottom: 24, borderBottom: '1px solid var(--line)' }}>
                  <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--red)', fontWeight: 600, marginBottom: 8 }}>🇨🇳 China — Subsidiary</div>
                  <h4 style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--navy)', fontWeight: 500 }}>Qingdao Spark International Co. Ltd</h4>
                  <p style={{ fontSize: 14, color: 'var(--ink-soft)', marginTop: 6 }}>Qingdao, China · Asian sourcing &amp; East Asia distribution</p>
                </div>
                <div>
                  <div style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--foods-deep)', fontWeight: 600, marginBottom: 8 }}>🇭🇺 Hungary — Subsidiary</div>
                  <h4 style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--navy)', fontWeight: 500 }}>Asiara Enterprises KFT</h4>
                  <p style={{ fontSize: 14, color: 'var(--ink-soft)', marginTop: 6 }}>Budapest, Hungary · Pan-European distribution</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer variant="group" />
    </>
  );
}
