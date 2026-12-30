import fs from 'node:fs';
import path from 'node:path';
import JuanaInvitationClient from '@/components/JuanaInvitationClient';

export const dynamic = 'force-dynamic';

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

  return (
    <JuanaInvitationClient
      hasIntroVideo={hasIntroVideo}
      hasCalendarVideo={hasCalendarVideo}
      hasMusic={hasMusic}
      photos={photos}
    />
  );
}
