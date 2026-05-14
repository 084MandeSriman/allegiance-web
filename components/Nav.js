import Link from 'next/link';

export default function Nav({ active = 'home', divisionLabel = 'Group' }) {
  return (
    <header className="nav-primary">
      <Link href="/" className="brand" style={{ color: 'white' }}>
        Allegiance <span className="mark">India</span>
        <span className="india">— {divisionLabel}</span>
      </Link>
      <nav>
        <ul>
          <li><Link href="/" className={active === 'home' ? 'active' : ''}>Home</Link></li>
          <li><Link href="/about" className={active === 'about' ? 'active' : ''}>About</Link></li>
          <li><Link href="/foods" className={active === 'foods' ? 'active' : ''}>Foods</Link></li>
          <li><Link href="/infrastructure" className={active === 'infrastructure' ? 'active' : ''}>Infrastructure</Link></li>
          <li><Link href="/healthcare" className={active === 'healthcare' ? 'active' : ''}>Healthcare</Link></li>
        </ul>
      </nav>
      <Link href="/contact" className="cta-nav">Contact</Link>
    </header>
  );
}
