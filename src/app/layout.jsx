import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://juana-50-years.vercel.app';
const OG_IMAGE_URL = `${SITE_URL}/og-portada.jpg?v=3`;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Mis 50 Años · Juana — Cincuenta y Fabulosa',
    template: '%s · Mis 50 Años — Juana',
  },
  description:
    'Estás invitado a celebrar los 50 años de Juana este sábado 23 de enero de 2027 a las 9:30 p. m. en Local Golden Twins (Av. José Granda 3174, S.M.P.). Abre tu invitación digital interactiva.',
  applicationName: 'Mis 50 Años — Juana',
  authors: [{ name: 'Familia de Juana' }],
  creator: 'CyP Invitaciones',
  publisher: 'CyP Invitaciones',
  category: 'event',
  keywords: [
    'Mis 50 Años Juana',
    'Invitación 50 años',
    'Cincuenta y fabulosa',
    'Local Golden Twins',
    'San Martín de Porres',
    '23 de enero 2027',
    'Invitación digital interactiva',
  ],
  alternates: {
    canonical: '/',
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    title: 'Mis 50 Años · Juana — Cincuenta y Fabulosa',
    description:
      'Sábado 23 de enero de 2027 · 9:30 p. m. · Local Golden Twins, S.M.P. Toca aquí para abrir tu invitación y confirmar tu asistencia.',
    url: SITE_URL,
    siteName: 'Mis 50 Años — Juana',
    images: [
      {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Sobre elegante en blanco perla y dorado con sello de cera 50 — Mis 50 Años, Juana, Cincuenta y fabulosa, Sábado 23 de enero 2027',
      },
    ],
    type: 'website',
    locale: 'es_PE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mis 50 Años · Juana — Cincuenta y Fabulosa',
    description:
      'Sábado 23 de enero de 2027 · 9:30 p. m. · Local Golden Twins, S.M.P. Abre tu invitación digital.',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: 'Mis 50 Años — Juana · Cincuenta y fabulosa',
      },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: '50 Años Juana',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  themeColor: '#FDFBF7',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-PE">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans-clean antialiased bg-[#FDFBF7] text-[#4A3B2C] selection:bg-[#E7D4A8] selection:text-[#4A3B2C]">
        {children}
      </body>
    </html>
  );
}
