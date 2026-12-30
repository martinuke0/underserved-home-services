import './globals.css';

export const metadata = {
  title: 'Fast Home Service Leads | Underserved Markets',
  description: 'Get same-day HVAC, garage door, and roofing service in high-demand US markets where supply is short.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
