import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'عقاراتي - نظام إدارة العقارات',
  description: 'نظام إدارة عقارات احترافي متكامل - بيع وإيجار الوحدات السكنية والتجارية',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" style={{ fontFamily: "'Cairo', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
