'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CalendarPlus,
  Car,
  CheckCircle2,
  Clock,
  Gift,
  Heart,
  MapPin,
  MessageCircle,
  Music,
  Navigation,
  Pause,
  Play,
  Shirt,
  Sparkles,
  X,
} from 'lucide-react';

// Sábado 23 de enero de 2027, 9:30 p. m. hora Lima (UTC-5)
const EVENT_TARGET_MS = Date.parse('2027-01-23T21:30:00-05:00');
const MAPS_URL = 'https://maps.app.goo.gl/fbeqfGCj4bhm226B7';
const WAZE_URL = 'https://waze.com/ul?q=Local%20Golden%20Twins%20Av%20Jose%20Granda%203174%20San%20Martin%20de%20Porres%20Lima&navigate=yes';
const UBER_URL = 'https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=Av.%20Jos%C3%A9%20Granda%203174%2C%20San%20Mart%C3%ADn%20de%20Porres%2C%20Lima';
const GCAL_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=Mis+50+A%C3%B1os+%E2%80%94+Juana' +
  '&dates=20270124T023000Z/20270124T083000Z' +
  '&location=Local+Golden+Twins%2C+Av.+Jos%C3%A9+Granda+3174%2C+S.M.P.%2C+Lima' +
  '&details=Celebraci%C3%B3n+de+los+50+a%C3%B1os+de+Juana.+Vestimenta+Elegante+(sin+dorado+ni+blanco).';
const RSVP_WHATSAPP = '51988288855';

function getTimeLeft() {
  const diff = Math.max(0, EVENT_TARGET_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function JuanaInvitationClient({
  hasIntroVideo = false,
  hasCalendarVideo = false,
  hasMusic = false,
  photos = [],
}) {
  // 'cover' -> 'intro-video' (si existe portada-intro.mp4) -> 'main'
  const [stage, setStage] = useState('cover');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  // RSVP Form
  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState('asistire');
  const [guestCount, setGuestCount] = useState('1');
  const [wishMessage, setWishMessage] = useState('');

  const audioRef = useRef(null);
  const introVideoRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const startMusic = async () => {
    if (!hasMusic || !audioRef.current) return;
    try {
      audioRef.current.volume = 0.72;
      await audioRef.current.play();
      setMusicPlaying(true);
    } catch {
      setMusicPlaying(false);
    }
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    if (musicPlaying) {
      audioRef.current.pause();
      setMusicPlaying(false);
    } else {
      await startMusic();
    }
  };

  const handleOpenInvitation = async () => {
    await startMusic();
    if (hasIntroVideo) {
      setStage('intro-video');
    } else {
      setStage('main');
    }
  };

  const handleSkipIntro = () => {
    if (introVideoRef.current) {
      introVideoRef.current.pause();
    }
    setStage('main');
  };

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    const cleanName = guestName.trim();
    if (!cleanName) return;
    const statusText =
      attendance === 'asistire'
        ? `Sí asistiré (${guestCount} ${Number(guestCount) === 1 ? 'persona' : 'personas'})`
        : 'Lamentablemente no podré asistir';
    const lines = [
      'Hola, confirmo mi asistencia a los 50 años de Juana:',
      `- Nombre: ${cleanName}`,
      `- Respuesta: ${statusText}`,
      wishMessage.trim() ? `- Mensaje: ${wishMessage.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    const url = `https://wa.me/${RSVP_WHATSAPP}?text=${encodeURIComponent(lines)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#4A3B2C]">
      {hasMusic && (
        <audio ref={audioRef} src="/media/musica.mp3" loop preload="auto" />
      )}

      {/* 1. PORTADA DE INICIO ("ABRE LA INVITACIÓN") */}
      {stage === 'cover' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#F4ECE0]">
          <img
            src="/media/portada-fallback.jpg"
            alt="Mis 50 Años — Juana"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7]/15 via-transparent to-[#EFE4D2]/85" />

          <div className="relative z-10 mt-auto mb-12 flex flex-col items-center px-6 text-center">
            <p className="mb-3 rounded-full border border-[#C8A04A]/50 bg-[#FDFBF7]/90 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B6914] shadow-sm backdrop-blur-sm">
              Sábado 23 de Enero · 2027
            </p>
            <button
              type="button"
              onClick={handleOpenInvitation}
              className="animate-float-slow inline-flex items-center gap-2.5 rounded-full border border-[#E6C97A] bg-gradient-to-r from-[#B8892D] via-[#D4AF37] to-[#B8892D] px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[#FDFBF7] shadow-[0_12px_35px_rgba(184,137,45,0.45)] transition hover:scale-105 active:scale-95"
            >
              <Sparkles className="h-4 w-4" />
              <span>Abrir Invitación</span>
            </button>
          </div>
        </div>
      )}

      {/* 2. VIDEO INTRO ANIMADO CON FLOW + BOTÓN "SALTAR" ARRIBA */}
      {stage === 'intro-video' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#F4ECE0]">
          <video
            ref={introVideoRef}
            src="/media/portada-intro.mp4"
            autoPlay
            playsInline
            muted={!hasMusic}
            onEnded={() => setStage('main')}
            onError={() => setStage('main')}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={handleSkipIntro}
            className="fixed right-4 top-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-[#C8A04A]/60 bg-[#FDFBF7]/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#6B4F12] shadow-lg backdrop-blur-md transition hover:bg-[#FDFBF7]"
          >
            <span>Saltar</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* 3. CONTENIDO PRINCIPAL DE LA INVITACIÓN */}
      {stage === 'main' && (
        <main className="mx-auto max-w-lg px-4 pb-24 pt-6">
          {/* Botón flotante música */}
          {hasMusic && (
            <button
              type="button"
              onClick={toggleMusic}
              className="fixed bottom-5 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#FDFBF7]/95 px-3.5 py-2 text-xs font-semibold text-[#6B4F12] shadow-lg backdrop-blur-md transition hover:scale-105"
              aria-label={musicPlaying ? 'Pausar música' : 'Reproducir música'}
            >
              {musicPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <Music className="h-3.5 w-3.5 text-[#B8892D]" />
              <span className="hidden sm:inline">A Thousand Years</span>
            </button>
          )}

          {/* Botón flotante Confirmar */}
          <a
            href="#confirmar"
            className="fixed bottom-5 right-4 z-40 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#B8892D] to-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#FDFBF7] shadow-lg transition hover:scale-105"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Confirmar</span>
          </a>

          {/* HERO EDITORIAL */}
          <section className="relative overflow-hidden rounded-[2rem] border border-[#E6D7BC] bg-gradient-to-b from-[#FAF5EB] via-[#FDFBF7] to-[#F5ECDC] p-6 text-center shadow-[0_14px_40px_rgba(163,128,62,0.12)]">
            <div className="mx-auto mb-5 overflow-hidden rounded-3xl border border-[#E5D3B3] shadow-md">
              <img
                src="/media/portada-fallback.jpg"
                alt="Mis 50 Años — Juana"
                className="aspect-[9/13] w-full object-cover"
              />
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9A7422]">
              Mis 50 Años
            </p>
            <h1 className="mt-1 font-script text-6xl text-[#B8892D]">Juana</h1>
            <p className="mt-1 font-serif text-lg italic text-[#7A5E2B]">
              Cincuenta y fabulosa
            </p>

            <div className="mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-[#C8A04A] to-transparent" />

            <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#5C4936]">
              Hay momentos en la vida que son especiales por sí solos. Pero compartirlos con los que más quiero los convierte en inolvidables.
            </p>
            <p className="mx-auto mt-3 max-w-sm font-serif text-base italic text-[#7A5E2B]">
              Acompáñame a celebrar medio siglo de juventud acumulada, tú eres parte importante de esta historia.
            </p>

            <div className="mt-6 rounded-2xl border border-[#E6D7BC] bg-[#FDFBF7]/90 px-4 py-3.5">
              <p className="text-xs font-medium leading-relaxed text-[#6E563B]">
                Esposo, papá e hija, se complacen en invitarlos a la celebración de sus 50 años.
              </p>
            </div>
          </section>

          {/* CUENTA REGRESIVA */}
          <section className="mt-6 rounded-[2rem] border border-[#E6D7BC] bg-gradient-to-br from-[#F7EFE1] to-[#FDFBF7] p-6 text-center shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9A7422]">
              Falta muy poco
            </p>
            <h2 className="mt-1 font-serif text-xl font-semibold text-[#4A3B2C]">
              Sábado 23 de Enero · 2027
            </h2>
            <p className="text-xs text-[#7B654C]">9:30 p. m.</p>

            <div className="mt-5 grid grid-cols-4 gap-2.5">
              {[
                { label: 'Días', value: timeLeft.days },
                { label: 'Horas', value: timeLeft.hours },
                { label: 'Min', value: timeLeft.minutes },
                { label: 'Seg', value: timeLeft.seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#E5D3B3] bg-[#FDFBF7] px-2 py-3 shadow-inner"
                >
                  <div className="font-serif text-2xl font-bold text-[#9A7422]">
                    {String(item.value).padStart(2, '0')}
                  </div>
                  <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#7B654C]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CALENDARIO ANIMADO (FLOW) */}
          <section className="mt-6 rounded-[2rem] border border-[#E6D7BC] bg-[#FDFBF7] p-5 text-center shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9A7422]">
              Reserva la fecha
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#4A3B2C]">
              Enero 2027
            </h2>

            <div className="mt-4 overflow-hidden rounded-3xl border border-[#E5D3B3] bg-[#F5ECDC] shadow-md">
              {hasCalendarVideo ? (
                <video
                  src="/media/calendario-enero-2027.mp4"
                  poster="/media/calendario-fallback.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full object-cover"
                />
              ) : (
                <img
                  src="/media/calendario-fallback.jpg"
                  alt="Calendario Enero 2027 — Sábado 23"
                  className="w-full object-cover"
                />
              )}
            </div>

            <a
              href={GCAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#C8A04A] bg-[#FAF3E4] px-5 py-2.5 text-xs font-bold text-[#7A5915] transition hover:bg-[#C8A04A] hover:text-[#FDFBF7]"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>Agendar en Google Calendar</span>
            </a>
          </section>

          {/* LUGAR Y CÓMO LLEGAR */}
          <section className="mt-6 rounded-[2rem] border border-[#E6D7BC] bg-gradient-to-b from-[#FAF5EB] to-[#FDFBF7] p-6 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#DFC690] bg-[#FDFBF7] text-[#B8892D]">
              <MapPin className="h-5 w-5" />
            </div>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9A7422]">
              Recepción
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#4A3B2C]">
              Local Golden Twins
            </h2>
            <p className="mt-1.5 text-sm text-[#6B5640]">
              Av. José Granda 3174 – San Martín de Porres (S.M.P.)
            </p>
            <p className="mt-1 text-xs font-semibold text-[#9A7422]">
              Sábado 23 de enero de 2027 · 9:30 p. m.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#B8892D] to-[#D4AF37] px-5 py-2.5 text-xs font-bold text-[#FDFBF7] shadow-sm transition hover:opacity-90"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Ver en Google Maps</span>
              </a>
              <a
                href={WAZE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4B46A] bg-[#FDFBF7] px-4 py-2.5 text-xs font-bold text-[#6E521A] transition hover:bg-[#FAF1DF]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Waze</span>
              </a>
              <a
                href={UBER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4B46A] bg-[#FDFBF7] px-4 py-2.5 text-xs font-bold text-[#6E521A] transition hover:bg-[#FAF1DF]"
              >
                <Car className="h-3.5 w-3.5" />
                <span>Ir en Uber</span>
              </a>
            </div>
          </section>

          {/* ITINERARIO */}
          <section className="mt-6 rounded-[2rem] border border-[#E6D7BC] bg-[#FDFBF7] p-6 shadow-sm">
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9A7422]">
                Programa de la noche
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#4A3B2C]">
                Itinerario
              </h2>
            </div>

            <div className="mt-5 space-y-3">
              {[
                { time: '9:30 p. m.', title: 'Recepción', desc: 'Bienvenida a familiares y amigos en el local.' },
                { time: '10:30 p. m.', title: 'Ceremonia', desc: 'Palabras especiales y celebración de los 50 años.' },
              ].map((step) => (
                <div
                  key={step.time}
                  className="flex items-center gap-4 rounded-2xl border border-[#EDE1CA] bg-[#FAF6EE] px-4 py-3.5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#DFC690] bg-[#FDFBF7] text-[#B8892D]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#9A7422]">
                      {step.time}
                    </p>
                    <h3 className="font-serif text-base font-semibold text-[#4A3B2C]">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#6E563B]">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CÓDIGO DE VESTIMENTA */}
          <section className="mt-6 rounded-[2rem] border border-[#E6D7BC] bg-gradient-to-br from-[#FAF3E4] to-[#FDFBF7] p-6 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#DFC690] bg-[#FDFBF7] text-[#B8892D]">
              <Shirt className="h-5 w-5" />
            </div>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9A7422]">
              Código de Vestimenta
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#4A3B2C]">
              Elegante
            </h2>
            <div className="mt-4 rounded-2xl border border-[#E2C98F] bg-[#FDFBF7] px-4 py-3 text-xs leading-relaxed text-[#6E521A]">
              Con mucho cariño, reservamos los colores <strong>dorado y blanco</strong> exclusivamente para la cumpleañera.
            </div>
          </section>

          {/* DETALLES Y REGALOS (PRESENCIAL) */}
          <section className="mt-6 rounded-[2rem] border border-[#E6D7BC] bg-[#FDFBF7] p-6 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#DFC690] bg-[#FAF3E4] text-[#B8892D]">
              <Gift className="h-5 w-5" />
            </div>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9A7422]">
              Presentes
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#4A3B2C]">
              Mesa de Regalos
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#5C4936]">
              Tu presencia es mi mejor regalo; si deseas tener un detalle especial, contaremos con un espacio para presentes en el local.
            </p>
          </section>

          {/* GALERÍA DE FOTOS (SE ACTIVA AUTOMÁTICAMENTE AL SUBIR FOTOS A /public/fotos/) */}
          {photos.length > 0 && (
            <section className="mt-6 rounded-[2rem] border border-[#E6D7BC] bg-[#FDFBF7] p-6 text-center shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9A7422]">
                Recuerdos
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#4A3B2C]">
                Galería de Fotos
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {photos.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setLightboxPhoto(src)}
                    className="overflow-hidden rounded-2xl border border-[#E5D3B3] bg-[#F5ECDC] transition hover:scale-[1.02]"
                  >
                    <img
                      src={src}
                      alt={`Recuerdo ${idx + 1} de Juana`}
                      className="aspect-square w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* CONFIRMACIÓN DE ASISTENCIA (WHATSAPP DE SU HIJA 988 288 855) */}
          <section
            id="confirmar"
            className="mt-6 scroll-mt-6 rounded-[2rem] border border-[#DFC690] bg-gradient-to-b from-[#FAF3E4] to-[#FDFBF7] p-6 shadow-sm"
          >
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9A7422]">
                RSVP
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-[#4A3B2C]">
                Confirmar Asistencia
              </h2>
              <p className="mt-1 text-xs text-[#6E563B]">
                Confirma tu asistencia enviando tus datos directo por WhatsApp.
              </p>
            </div>

            <form onSubmit={handleRsvpSubmit} className="mt-5 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#5C4936]">
                  Tu nombre y apellido
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Ej. María Torres"
                  className="w-full rounded-xl border border-[#DFC690] bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#4A3B2C] outline-none focus:border-[#B8892D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAttendance('asistire')}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                    attendance === 'asistire'
                      ? 'border-[#B8892D] bg-[#B8892D] text-[#FDFBF7]'
                      : 'border-[#DFC690] bg-[#FDFBF7] text-[#6E521A]'
                  }`}
                >
                  Sí, asistiré
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance('no')}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                    attendance === 'no'
                      ? 'border-[#9A7422] bg-[#9A7422] text-[#FDFBF7]'
                      : 'border-[#DFC690] bg-[#FDFBF7] text-[#6E521A]'
                  }`}
                >
                  No podré asistir
                </button>
              </div>

              {attendance === 'asistire' && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#5C4936]">
                    Cantidad de personas
                  </label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full rounded-xl border border-[#DFC690] bg-[#FDFBF7] px-3.5 py-2.5 text-sm text-[#4A3B2C] outline-none focus:border-[#B8892D]"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={String(n)}>
                        {n} {n === 1 ? 'persona' : 'personas'}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#5C4936]">
                  Mensaje para Juana (opcional)
                </label>
                <textarea
                  rows={2}
                  value={wishMessage}
                  onChange={(e) => setWishMessage(e.target.value)}
                  placeholder="Escribe un saludo o buen deseo..."
                  className="w-full rounded-xl border border-[#DFC690] bg-[#FDFBF7] px-3.5 py-2 text-sm text-[#4A3B2C] outline-none focus:border-[#B8892D]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B8892D] via-[#D4AF37] to-[#B8892D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#FDFBF7] shadow-md transition hover:opacity-95"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Confirmar por WhatsApp</span>
              </button>
            </form>
          </section>

          {/* CIERRE */}
          <footer className="mt-8 text-center">
            <Heart className="mx-auto h-5 w-5 text-[#C8A04A]" />
            <p className="mt-2 font-script text-3xl text-[#B8892D]">Te espero</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#8A7358]">
              Juana · Mis 50 Años
            </p>
          </footer>
        </main>
      )}

      {/* LIGHTBOX GALERÍA */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A3B2C]/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxPhoto(null)}
        >
          <div className="relative max-w-lg overflow-hidden rounded-3xl bg-[#FDFBF7] p-2 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              className="absolute right-4 top-4 rounded-full bg-[#FDFBF7]/90 p-2 text-[#4A3B2C] shadow"
              aria-label="Cerrar foto"
            >
              <X className="h-4 w-4" />
            </button>
            <img src={lightboxPhoto} alt="Foto ampliada" className="max-h-[80vh] w-auto rounded-2xl object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
