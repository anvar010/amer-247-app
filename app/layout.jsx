import './globals.css';

export const metadata = {
  title: 'AMER 24/7 — App',
  description: "The UAE's only 24/7 government services centre — visas, residency & Emirates ID, from your phone.",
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
