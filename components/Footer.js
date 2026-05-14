import Link from 'next/link';

export default function Footer({ variant = 'group' }) {
  const columns = {
    group: {
      heading: 'Group',
      links: [
        { label: 'About Allegiance', href: '/about' },
        { label: 'Leadership', href: '/about' },
        { label: 'Milestones', href: '/about' },
        { label: 'Certifications', href: '/' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    foods: {
      heading: 'Foods Division',
      links: [
        { label: 'Spices, Rice & Agri', href: '/foods' },
        { label: 'Marine & Seafood', href: '/foods' },
        { label: 'Ready-to-Cook', href: '/foods' },
        { label: 'Ready-to-Eat', href: '/foods' },
        { label: 'Private Label', href: '/foods' },
      ],
    },
    infra: {
      heading: 'Infrastructure',
      links: [
        { label: 'Capabilities', href: '/infrastructure' },
        { label: 'Projects', href: '/infrastructure' },
        { label: 'Safety & Quality', href: '/infrastructure' },
        { label: 'Approvals', href: '/infrastructure' },
      ],
    },
    health: {
      heading: 'Healthcare',
      links: [
        { label: 'NICaS Technology', href: '/healthcare' },
        { label: 'Clinical Applications', href: '/healthcare' },
        { label: 'For Hospitals', href: '/healthcare' },
        { label: 'Regulatory', href: '/healthcare' },
      ],
    },
  };

  const left = columns[variant] || columns.group;

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="brand-block">
          <div className="brand-name">Allegiance <em>India</em></div>
          <div className="tag">Foods · Infrastructure · Healthcare</div>
          <p>A government-recognised Star Export House and AEO-certified multi-vertical enterprise headquartered in Guntur, Andhra Pradesh, India.</p>
        </div>
        <div>
          <h5>{left.heading}</h5>
          <ul>
            {left.links.map((l, i) => (
              <li key={i}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h5>Group Companies</h5>
          <ul>
            <li><Link href="/">Allegiance India LLP</Link></li>
            <li><Link href="/">Qingdao Spark International</Link></li>
            <li><Link href="/">Asiara Enterprises KFT</Link></li>
            <li><Link href="/foods">Foods Division</Link></li>
            <li><Link href="/infrastructure">Infrastructure</Link></li>
            <li><Link href="/healthcare">Healthcare</Link></li>
          </ul>
        </div>
        <div>
          <h5>Reach Us</h5>
          <ul>
            <li>D-201, NCC Urban Park Square,</li>
            <li>Pattabhipuram, Guntur — 522006</li>
            <li>Andhra Pradesh, India</li>
            <li style={{ marginTop: 14 }}><a href="tel:+919030934449">+91 90309 34449</a></li>
            <li><a href="mailto:info@allegianceindia.com">info@allegianceindia.com</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2026 Allegiance India LLP. All rights reserved.</div>
        <div>Guntur · Visakhapatnam · Bhimavaram · Cochin · Qingdao · Budapest</div>
      </div>
    </footer>
  );
}
