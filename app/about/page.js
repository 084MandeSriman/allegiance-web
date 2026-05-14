import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = { title: 'About — Allegiance India' };

export default function About() {
  return (
    <>
      <Nav active="about" divisionLabel="Group" />

      <section className="hero" style={{ paddingBottom: 90 }}>
        <div className="hero-inner" style={{ gridTemplateColumns: '1fr' }}>
          <div>
            <div className="eyebrow">About Allegiance India</div>
            <h1 style={{ maxWidth: 1000 }}>A <em>multi-vertical</em> Indian enterprise, <span className="light">built deliberately.</span></h1>
            <p className="lead" style={{ maxWidth: 700 }}>Headquartered in Guntur, Andhra Pradesh. Subsidiaries in China and Hungary. Three operating businesses bound by a single standard.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Our Story</div>
              <h2>The thread that <em>connects everything.</em></h2>
            </div>
            <div className="right">
              <p>Founded in Guntur — a city known for producing some of the world&apos;s finest chillies and turmeric — what began as a focused agricultural export venture has, in just a few years, grown into a diversified group.</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }}>
            <div>
              <p style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.35, marginBottom: 32, fontWeight: 400 }}>
                The thread connecting our businesses is not their products. It is the <em style={{ color: 'var(--red)', fontStyle: 'italic' }}>operating discipline</em> behind them.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--ink-soft)', marginBottom: 20 }}>The same documentation rigour that earned us AEO and Star Export House recognition. The same emphasis on quality control and on-time delivery that wins repeat business across continents. The same investment in long-term partnerships over short-term margins.</p>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--ink-soft)' }}>In our food business, this means farm-to-ship ownership of the entire supply chain — from chilli farms in Andhra and shrimp ponds along the East Coast to processing facilities across India, and onward to buyers in Europe and Asia.</p>
            </div>
            <div>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--ink-soft)', marginBottom: 20 }}>In 2024 we extended this philosophy into railway infrastructure — track laying, civil and structural works, and station infrastructure for Indian Railways — committing the same standards of safety, documentation and delivery to government contracts.</p>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--ink-soft)', marginBottom: 32 }}>In 2025 we entered healthcare technology, bringing the FDA-approved, CE-marked NICaS non-invasive cardiac monitoring system to Indian and international hospitals through a partnership with Israel&apos;s NI Medical.</p>
              <p style={{ fontFamily: 'var(--serif)', fontSize: 22, lineHeight: 1.4, color: 'var(--navy)', fontWeight: 500, fontStyle: 'italic', borderTop: '1px solid var(--line)', paddingTop: 24 }}>
                Three businesses. One operating standard. A single source of accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Our Journey</div>
              <h2>Milestones <em>so far.</em></h2>
            </div>
            <div className="right">
              <p>A short history of how Allegiance India became a multi-vertical group, told through the moments that mattered.</p>
            </div>
          </div>

          <div className="milestones">
            {[
              ['2021', 'Allegiance India LLP Incorporated', 'Founded in Guntur, Andhra Pradesh — with a focus on agricultural exports of spices, chillies and turmeric.'],
              ['2022', 'Processing & Export Operations Scaled', 'First international shipments completed. Foundational compliance certifications obtained — FSSAI, Spices Board, APEDA, MPEDA.'],
              ['2023', 'Star Export House & AEO Recognition', 'Government of India confers Star Export House status. Authorised Economic Operator status granted by Indian Customs — faster clearance, priority handling, pre-verified compliance.'],
              ['2024', 'International Subsidiaries Launched', 'Qingdao Spark International (China) and Asiara Enterprises KFT (Hungary) established to anchor Asian sourcing and European distribution. Four-facility processing network operational across India.'],
              ['2024', 'Diversification into Rail Infrastructure', 'Allegiance India enters the railway construction sector, executing projects for Indian Railways across Andhra Pradesh and beyond.'],
              ['2025', 'Entry into Healthcare Technology', 'Partnership with NI Medical (Israel) to distribute the NICaS non-invasive haemodynamic monitoring system. FDA-approved, CE-marked technology brought to Indian and international hospitals.'],
            ].map((m, i) => (
              <div key={i} className="milestone">
                <div className="year">{m[0]}</div>
                <div className="event">
                  <h4>{m[1]}</h4>
                  <p>{m[2]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="left">
              <div className="kicker">Group Structure</div>
              <h2>How we&apos;re <em>organised.</em></h2>
            </div>
            <div className="right">
              <p>Allegiance India LLP is the parent entity. Three operating divisions sit within it — each with its own leadership, operations team, and compliance regime. Two international subsidiaries support the food business.</p>
            </div>
          </div>

          <div style={{ background: 'var(--paper-warm)', padding: 60, border: '1px solid var(--line-soft)' }}>
            <div style={{ textAlign: 'center', marginBottom: 50 }}>
              <div style={{ display: 'inline-block', background: 'var(--navy)', color: 'white', padding: '28px 60px', minWidth: 380 }}>
                <div style={{ fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>Parent Entity · Guntur, India</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 26, fontWeight: 500 }}>Allegiance India LLP</div>
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-block', width: 1, height: 30, background: 'var(--ink-soft)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30, marginBottom: 40 }}>
              {[
                ['Division 01', 'Foods & Exports', 'Spices · Seafood · RTC · RTE', 'var(--foods)', 'var(--foods-deep)'],
                ['Division 02', 'Infrastructure', 'Railway Construction · Civil Works', 'var(--infra)', 'var(--infra-deep)'],
                ['Division 03', 'Healthcare', 'NICaS Distribution · ICU · Cardiology', 'var(--health)', 'var(--health-deep)'],
              ].map((d, i) => (
                <div key={i} style={{ background: 'white', borderTop: `4px solid ${d[3]}`, padding: 28 }}>
                  <div style={{ fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase', color: d[4], fontWeight: 700, marginBottom: 8 }}>{d[0]}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--navy)', fontWeight: 500, marginBottom: 6 }}>{d[1]}</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-soft)' }}>{d[2]}</div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginBottom: 16, fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--ink-soft)', fontWeight: 600 }}>
              International Subsidiaries — Foods Division
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, maxWidth: 800, margin: '0 auto' }}>
              <div style={{ background: 'white', borderLeft: '3px solid var(--red)', padding: '24px 28px' }}>
                <div style={{ fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--red)', fontWeight: 600, marginBottom: 8 }}>🇨🇳 China</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 20, color: 'var(--navy)', fontWeight: 500 }}>Qingdao Spark International Co. Ltd</div>
                <div style={{ fontSize: 13, color: 'var(--ink-soft)', marginTop: 6 }}>Asian sourcing · East Asia distribution</div>
              </div>
              <div style={{ background: 'white', borderLeft: '3px solid var(--foods)', padding: '24px 28px' }}>
                <div style={{ fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--foods-deep)', fontWeight: 600, marginBottom: 8 }}>🇭🇺 Hungary</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 20, color: 'var(--navy)', fontWeight: 500 }}>Asiara Enterprises KFT</div>
                <div style={{ fontSize: 13, color: 'var(--ink-soft)', marginTop: 6 }}>Pan-European distribution · EU markets</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer variant="group" />
    </>
  );
}
