export default function manifest() {
  return {
    name: 'Mis 50 Años · Juana — Cincuenta y Fabulosa',
    short_name: '50 Años Juana',
    description:
      'Invitación digital interactiva para celebrar los 50 años de Juana el sábado 23 de enero de 2027 en Local Golden Twins.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FDFBF7',
    theme_color: '#FDFBF7',
    lang: 'es-PE',
    icons: [
      {
        src: '/icon.png',
        sizes: '256x256',
        type: 'image/png',
      },
    ],
  };
}
