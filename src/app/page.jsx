import fs from 'node:fs';
import path from 'node:path';
import JuanaInvitationClient from '@/components/JuanaInvitationClient';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://juana-50-years.vercel.app';

export default function HomePage() {
  const pubDir = path.join(process.cwd(), 'public');
  const hasIntroVideo = fs.existsSync(path.join(pubDir, 'media', 'portada-intro.mp4'));
  const hasCalendarVideo = fs.existsSync(path.join(pubDir, 'media', 'calendario-enero-2027.mp4'));
  const hasMusic = fs.existsSync(path.join(pubDir, 'media', 'musica.mp3'));

  const fotosDir = path.join(pubDir, 'fotos');
  let photos = [];
  if (fs.existsSync(fotosDir)) {
    photos = fs
      .readdirSync(fotosDir)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort()
      .map((f) => `/fotos/${f}`);
  }

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: 'Mis 50 Años — Juana (Cincuenta y Fabulosa)',
    description:
      'Celebración de los 50 años de Juana. Recepción 9:30 p. m., ceremonia 10:30 p. m. Vestimenta elegante (reservar dorado y blanco para la cumpleañera).',
    startDate: '2027-01-23T21:30:00-05:00',
    endDate: '2027-01-24T04:00:00-05:00',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    image: [`${SITE_URL}/og-portada.jpg?v=3`],
    location: {
      '@type': 'Place',
      name: 'Local de Recepciones Golden Twins',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Av. José Granda 3174',
        addressLocality: 'San Martín de Porres',
        addressRegion: 'Lima',
        addressCountry: 'PE',
      },
      hasMap: 'https://maps.app.goo.gl/fbeqfGCj4bhm226B7',
    },
    organizer: {
      '@type': 'Person',
      name: 'Esposo, papá e hija de Juana',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      <JuanaInvitationClient
        hasIntroVideo={hasIntroVideo}
        hasCalendarVideo={hasCalendarVideo}
        hasMusic={hasMusic}
        photos={photos}
      />
    </>
  );
}
