import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Patient View - Cliniko',
  description: 'View patients and their cases from Cliniko',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
