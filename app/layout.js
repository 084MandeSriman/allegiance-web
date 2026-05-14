import './globals.css';

export const metadata = {
  title: 'Allegiance India — Foods · Infrastructure · Healthcare',
  description: 'A multi-vertical Indian enterprise spanning food exports, rail infrastructure, and advanced healthcare technology. Star Export House. AEO Certified.',
  keywords: 'India exporter, Star Export House, AEO certified, spices exporter, seafood exporter, Vannamei shrimp, Guntur chilli, railway construction, NICaS, healthcare technology',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
