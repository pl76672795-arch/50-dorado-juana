import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://juana-50-years.vercel.app';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Mis 50 Años · Juana — Cincuenta y Fabulosa',
  description:
    'Acompáñame a celebrar mis 50 años este sábado 23 de enero de 2027 a las 9:30 p. m. en Local Golden Twins (Av. José Granda 3174, S.M.P.).',
  keywords: ['Mis 50 Años', 'Juana', 'Cincuenta y fabulosa', 'Invitación digital', 'Golden Twins'],
  openGraph: {
    title: 'Mis 50 Años · Juana — Cincuenta y Fabulosa',
    description:
      'Sábado 23 de enero de 2027 · 9:30 p. m. · Local Golden Twins, S.M.P. Abre tu invitación digital interactiva.',
    url: SITE_URL,
    siteName: 'Mis 50 Años — Juana',
    images: [
      {
        url: '/og-portada.jpg',
        width: 1200,
        height: 630,
        alt: 'Mis 50 Años — Juana · Cincuenta y Fabulosa',
      },
    ],
    type: 'website',
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mis 50 Años · Juana — Cincuenta y Fabulosa',
    description:
      'Sábado 23 de enero de 2027 · 9:30 p. m. · Local Golden Twins, S.M.P.',
    images: ['/og-portada.jpg'],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport = {
  themeColor: '#FDFBF7',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="font-sans antialiased bg-[#FDFBF7] text-[#4A3B2C] selection:bg-[#E7D4A8] selection:text-[#4A3B2C]">
        {children}
      </body>
    </html>
  );
}
