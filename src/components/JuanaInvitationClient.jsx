'use client';

import { useActionState, useEffect, useOptimistic, useRef, useState, useTransition } from 'react';
import {
  Calendar,
  CalendarPlus,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Gift,
  Heart,
  MapPin,
  MessageCircle,
  Minus,
  Music,
  Navigation,
  Plus,
  Share2,
  Shirt,
  Sparkles,
  Volume2,
  VolumeX,
  Wine,
  X,
} from 'lucide-react';

// Sábado 23 de enero de 2027, 9:30 p. m. hora Lima (UTC-5)
const EVENT_TARGET_MS = Date.parse('2027-01-23T21:30:00-05:00');
const ADDRESS_TEXT =
  'Local de Recepciones Golden Twins, Av. José Granda 3174, San Martín de Porres, Lima';
const MAPS_URL = 'https://maps.app.goo.gl/fbeqfGCj4bhm226B7';
const WAZE_URL =
  'https://waze.com/ul?q=Local%20Golden%20Twins%20Av%20Jose%20Granda%203174%20San%20Martin%20de%20Porres%20Lima&navigate=yes';
const UBER_URL =
  'https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=Av.%20Jos%C3%A9%20Granda%203174%2C%20San%20Mart%C3%ADn%20de%20Porres%2C%20Lima';
const GCAL_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=Mis+50+A%C3%B1os+%E2%80%94+Juana' +
  '&dates=20270124T023000Z/20270124T083000Z' +
  '&location=Local+Golden+Twins%2C+Av.+Jos%C3%A9+Granda+3174%2C+S.M.P.%2C+Lima' +
  '&details=Celebraci%C3%B3n+de+los+50+a%C3%B1os+de+Juana.+Vestimenta+Elegante+(reservar+dorado+y+blanco+para+la+cumplea%C3%B1era).';
const RSVP_WHATSAPP = '51988288855';
const CYP_WHATSAPP_URL =
  'https://wa.me/51969277412?text=' +
  encodeURIComponent(
    'Hola CyP Invitaciones, vi la invitación digital de los 50 años de Juana y me gustaría cotizar una para mi evento.'
  );

const AMBIENT_MOTES = [
  { left: '8%', top: '18%', size: 5, dur: '12s', delay: '0s' },
  { left: '84%', top: '14%', size: 7, dur: '14s', delay: '1.5s' },
  { left: '22%', top: '42%', size: 4, dur: '11s', delay: '3s' },
  { left: '91%', top: '46%', size: 6, dur: '13s', delay: '0.8s' },
  { left: '14%', top: '72%', size: 6, dur: '15s', delay: '2.2s' },
  { left: '78%', top: '78%', size: 5, dur: '10s', delay: '4s' },
];

const DRESS_SUGGESTIONS = [
  { name: 'Verde Esmeralda', hex: '#1E5A46', tip: 'Sofisticado y radiante bajo luces cálidas.' },
  { name: 'Azul Noche', hex: '#1F3457', tip: 'Clásico de gala, ideal para noche.' },
  { name: 'Vino Borgoña', hex: '#6B2235', tip: 'Elegante y cálido, contrasta hermoso con dorado.' },
  { name: 'Rosa Palo', hex: '#C9979E', tip: 'Romántico, suave y súper fotogénico.' },
  { name: 'Taupe', hex: '#8F7E6D', tip: 'Neutro fino que armoniza sin competir con el blanco.' },
];

function getTimeLeft() {
  const diff = Math.max(0, EVENT_TARGET_MS - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function GoldFiligreeDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent via-[#C8A04A]/70 to-[#C8A04A]" />
      <svg
        width="26"
        height="14"
        viewBox="0 0 26 14"
        fill="none"
        className="shrink-0 text-[#C8A04A]"
      >
        <path
          d="M13 1L16.2 7L13 13L9.8 7L13 1Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="rgba(200,160,74,0.18)"
        />
        <circle cx="3.5" cy="7" r="1.5" fill="currentColor" opacity="0.65" />
        <circle cx="22.5" cy="7" r="1.5" fill="currentColor" opacity="0.65" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent via-[#C8A04A]/70 to-[#C8A04A]" />
    </div>
  );
}

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-item ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

function launchGoldConfetti(burstY = 0.62, count = 56) {
  if (typeof window === 'undefined') return;
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '90';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.scale(dpr, dpr);

  const colors = ['#D4AF37', '#F2DFB2', '#C59B43', '#FFFDF8', '#E5C478'];
  const particles = Array.from({ length: count }, () => ({
    x: window.innerWidth * (0.2 + Math.random() * 0.6),
    y: window.innerHeight * burstY,
    vx: (Math.random() - 0.5) * 9,
    vy: -(Math.random() * 11 + 4.5),
    size: Math.random() * 6 + 3.5,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 1,
  }));

  let frame = 0;
  function tick() {
    frame += 1;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    let alive = false;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.vx *= 0.99;
      p.rot += p.vrot;
      if (frame > 48) p.alpha = Math.max(0, p.alpha - 0.025);
      if (p.alpha > 0.02 && p.y < window.innerHeight + 20) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
        ctx.restore();
      }
    }
    if (alive && frame < 130) {
      requestAnimationFrame(tick);
    } else {
      canvas.remove();
    }
  }
  requestAnimationFrame(tick);
}

export default function JuanaInvitationClient({
  hasIntroVideo,
  hasCalendarVideo,
  hasMusic,
  photos,
}) {
  const [stage, setStage] = useState('cover');
  const [introFading, setIntroFading] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [sharedLink, setSharedLink] = useState(false);
  const [toasted, setToasted] = useState(false);
  const [selectedColor, setSelectedColor] = useState(DRESS_SUGGESTIONS[0]);
  const [showFloatingRsvp, setShowFloatingRsvp] = useState(true);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const [attendance, setAttendance] = useState('si');
  const [guests, setGuests] = useState(1);
  const [, startTransition] = useTransition();

  const audioRef = useRef(null);
  const introVideoRef = useRef(null);
  const progressBarRef = useRef(null);
  const rsvpSectionRef = useRef(null);

  const [rsvpState, submitRsvpAction, isPending] = useActionState(
    async (_prev, formData) => {
      const guestName = String(formData.get('guestName') || '').trim();
      const status = String(formData.get('attendance') || 'si');
      const count = Number(formData.get('guests') || 1);
      const note = String(formData.get('guestNote') || '').trim();

      if (!guestName) {
        return {
          ok: false,
          error: 'Por favor escribe tu nombre y apellido para confirmar.',
          whatsappUrl: '',
          summary: null,
        };
      }

      const lines = [
        'Hola, confirmo respecto a los 50 años de Juana (Sábado 23 de enero de 2027):',
        `Nombre: ${guestName}`,
        `Asistencia: ${status === 'si' ? 'Sí asistiré' : 'No podré asistir'}`,
      ];
      if (status === 'si') {
        lines.push(`Cantidad de personas: ${count}`);
      }
      if (note) {
        lines.push(`Mensaje: ${note}`);
      }

      const whatsappUrl = `https://wa.me/${RSVP_WHATSAPP}?text=${encodeURIComponent(
        lines.join('\n')
      )}`;

      if (typeof window !== 'undefined') {
        if (status === 'si') {
          launchGoldConfetti(0.62, 64);
        }
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      }

      return {
        ok: true,
        error: '',
        whatsappUrl,
        summary: { guestName, status, count, note },
      };
    },
    { ok: false, error: '', whatsappUrl: '', summary: null }
  );

  const [optimisticSummary, setOptimisticSummary] = useOptimistic(rsvpState.summary);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (stage !== 'main') return;
    let rafId = 0;
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      rafId = 0;
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== 'main' || !rsvpSectionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setShowFloatingRsvp(!entries[0]?.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(rsvpSectionRef.current);
    return () => observer.disconnect();
  }, [stage]);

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

  const finishIntroSmoothly = () => {
    setIntroFading(true);
    setTimeout(() => {
      startTransition(() => {
        setStage('main');
        setIntroFading(false);
      });
    }, 520);
  };

  const handleOpenInvitation = () => {
    startMusic();
    if (hasIntroVideo && introVideoRef.current) {
      setStage('intro');
      const vid = introVideoRef.current;
      vid.currentTime = 0;
      vid.play().catch(() => {
        finishIntroSmoothly();
      });
    } else {
      startTransition(() => setStage('main'));
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS_TEXT);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Mis 50 Años · Juana — Cincuenta y Fabulosa',
      text: 'Te invito a celebrar los 50 años de Juana este sábado 23 de enero de 2027 en Local Golden Twins.',
      url: typeof window !== 'undefined' ? window.location.origin : 'https://juana-50-years.vercel.app',
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        setSharedLink(true);
        setTimeout(() => setSharedLink(false), 2400);
      }
    } catch {
      // User cancelled share sheet
    }
  };

  const handleToastJuana = () => {
    setToasted(true);
    launchGoldConfetti(0.5, 42);
  };

  const handleFormAction = (formData) => {
    const guestName = String(formData.get('guestName') || '').trim();
    if (guestName) {
      setOptimisticSummary({
        guestName,
        status: attendance,
        count: guests,
        note: String(formData.get('guestNote') || '').trim(),
      });
    }
    submitRsvpAction(formData);
  };

  return (
    <div className="relative min-h-screen text-[#4A3B2C]">
      {hasMusic && (
        <audio ref={audioRef} src="/media/musica.mp3" loop preload="auto" playsInline />
      )}

      {/* ============================================================
          STAGE 1 & 2: SEAMLESS COVER + OPENING DOORS (ZERO BLANK FLASH)
         ============================================================ */}
      {stage !== 'main' && (
        <section
          aria-label="Portada de invitación"
          className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#F7F1E6] transition-opacity duration-500 ${
            introFading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <img
            src="/media/portada-fallback.jpg"
            alt="Mis 50 Años — Juana · Cincuenta y fabulosa"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {hasIntroVideo && (
            <video
              ref={introVideoRef}
              src="/media/portada-intro.mp4"
              poster="/media/portada-fallback.jpg"
              preload="auto"
              playsInline
              muted
              onCanPlay={() => setVideoReady(true)}
              onEnded={finishIntroSmoothly}
              onError={finishIntroSmoothly}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                stage === 'intro' ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            />
          )}

          <div
            className={`pointer-events-none absolute inset-0 bg-[#FFF9EC] transition-opacity duration-500 ${
              introFading ? 'opacity-90' : 'opacity-0'
            }`}
          />

          {stage === 'cover' && (
            <div className="relative z-10 flex h-full w-full max-w-md flex-col items-center justify-end px-6 pb-10 pt-8">
              <div className="w-full rounded-[28px] bg-gradient-to-t from-[#FDFBF7]/95 via-[#FDFBF7]/85 to-transparent px-5 pb-4 pt-8 text-center backdrop-blur-[2px]">
                <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C8A04A]/35 bg-[#FFFDF8]/90 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#8E6A26] uppercase shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#C8A04A]" />
                  Sábado 23 de Enero · 2027
                </p>

                <button
                  type="button"
                  onClick={handleOpenInvitation}
                  className="btn-gold-luxury group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full px-8 py-4 text-sm font-semibold tracking-[0.2em] text-[#FFFDF9] uppercase"
                >
                  <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                  <span>Abrir Invitación</span>
                </button>

                <p className="mt-3 text-[11px] font-medium tracking-wide text-[#7A664D]">
                  {videoReady || !hasIntroVideo
                    ? 'Toca para abrir con música y animación'
                    : 'Preparando tu invitación...'}
                </p>
              </div>
            </div>
          )}

          {stage === 'intro' && (
            <button
              type="button"
              onClick={finishIntroSmoothly}
              className="fixed right-5 top-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#C8A04A]/45 bg-[#FFFDF8]/90 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-[#6E5324] uppercase shadow-md backdrop-blur-md transition active:scale-95"
            >
              <span>Saltar</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </section>
      )}

      {/* ============================================================
          STAGE 3: BOUTIQUE INTERACTIVE LUXURY INVITATION
         ============================================================ */}
      {stage === 'main' && (
        <main className="relative mx-auto min-h-screen max-w-lg overflow-hidden pb-28">
          {/* Top golden scroll-progress hairline */}
          <div className="fixed left-0 right-0 top-0 z-40 h-[3px] bg-[#E8DCC4]/40">
            <div
              ref={progressBarRef}
              className="h-full origin-left bg-gradient-to-r from-[#B88C32] via-[#E3C67A] to-[#B88C32]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          {/* Ambient floating golden dust motes */}
          <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
            {AMBIENT_MOTES.map((m, idx) => (
              <span
                key={idx}
                className="gold-mote absolute rounded-full bg-gradient-to-br from-[#F2DFB0] to-[#C8A04A] blur-[0.6px]"
                style={{
                  left: m.left,
                  top: m.top,
                  width: `${m.size}px`,
                  height: `${m.size}px`,
                  '--mote-dur': m.dur,
                  '--mote-delay': m.delay,
                }}
              />
            ))}
          </div>

          {/* Top-right compact interactive music pill with song name */}
          {hasMusic && (
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={musicPlaying ? 'Pausar música' : 'Reproducir música'}
              className="fixed right-4 top-4 z-40 flex items-center gap-2 rounded-full border border-[#C8A04A]/40 bg-[#FFFDF8]/92 px-3.5 py-2 text-[#7A5B22] shadow-[0_8px_24px_-8px_rgba(126,94,34,0.35)] backdrop-blur-md transition active:scale-95"
            >
              {musicPlaying ? (
                <>
                  <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                    <span className="eq-bar-1 h-full w-[2.5px] origin-bottom rounded-full bg-[#C8A04A]" />
                    <span className="eq-bar-2 h-full w-[2.5px] origin-bottom rounded-full bg-[#B58932]" />
                    <span className="eq-bar-3 h-full w-[2.5px] origin-bottom rounded-full bg-[#D8B460]" />
                  </span>
                  <span className="max-w-[110px] truncate text-[10px] font-semibold tracking-wide text-[#7E5D22]">
                    A Thousand Years
                  </span>
                  <Volume2 className="h-3.5 w-3.5 text-[#A47A27]" />
                </>
              ) : (
                <>
                  <Music className="h-3.5 w-3.5 text-[#9C7830]" />
                  <span className="text-[10px] font-semibold tracking-wide text-[#8B6B32]">
                    Música
                  </span>
                  <VolumeX className="h-3.5 w-3.5 text-[#9C7830]/75" />
                </>
              )}
            </button>
          )}

          {/* Smart bottom-right RSVP pill */}
          <a
            href="#confirmar"
            className={`btn-gold-luxury fixed bottom-5 right-4 z-40 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FFFDF9] uppercase transition-all duration-300 ${
              showFloatingRsvp
                ? 'translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-4 opacity-0'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Confirmar</span>
          </a>

          {/* --------------------------------------------------------
              1. GRAND EDITORIAL HERO + INTERACTIVE QUICK-ACTION DOCK
             -------------------------------------------------------- */}
          <header className="relative z-10 px-5 pb-8 pt-16 text-center">
            <Reveal>
              <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center">
                <span
                  className="animate-pulse-halo absolute inset-0 rounded-full border border-[#C8A04A]/45 bg-[#F7EEDB]/60"
                  aria-hidden="true"
                />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#C8A04A]/65 bg-gradient-to-br from-[#FFFDF9] via-[#FAF2E1] to-[#EFE0BE] shadow-inner">
                  <span className="font-serif-editorial text-2xl font-semibold tracking-tight text-[#9B7224]">
                    50
                  </span>
                </div>
              </div>

              <p className="text-[11px] font-semibold tracking-[0.34em] text-[#9E782F] uppercase">
                Mis 50 Años
              </p>

              <h1 className="font-script-luxury text-gold-foil mt-2 text-7xl leading-none sm:text-8xl">
                Juana
              </h1>

              <p className="font-serif-editorial mt-2 text-xl italic tracking-wide text-[#7A6142]">
                Cincuenta y fabulosa
              </p>

              <GoldFiligreeDivider className="my-5" />

              {/* Date strip */}
              <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#C8A04A]/35 bg-[#FFFDF9]/90 px-5 py-2 text-xs font-medium tracking-[0.16em] text-[#6B5232] uppercase shadow-sm">
                <span>Sábado 23 de Enero</span>
                <span className="text-[#C8A04A]">•</span>
                <span>2027</span>
                <span className="text-[#C8A04A]">•</span>
                <span>9:30 p. m.</span>
              </div>

              {/* INTERACTIVE QUICK-ACTION DOCK RIGHT AT THE TOP */}
              <nav
                aria-label="Accesos rápidos de la invitación"
                className="mt-6 grid grid-cols-4 gap-2"
              >
                {[
                  { href: '#fecha', label: 'Fecha', Icon: Calendar },
                  { href: '#ubicacion', label: 'Lugar', Icon: MapPin },
                  { href: '#itinerario', label: 'Programa', Icon: Clock },
                  { href: '#confirmar', label: 'Confirmar', Icon: CheckCircle2 },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={href}
                    href={href}
                    className="glass-ivory flex flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-3 text-[#7A5920] transition hover:border-[#C8A04A]/65 hover:bg-[#FFFDF8] active:scale-95"
                  >
                    <Icon className="h-4 w-4 text-[#B88C32]" />
                    <span className="text-[10px] font-semibold tracking-[0.1em] uppercase">
                      {label}
                    </span>
                  </a>
                ))}
              </nav>

              {/* Secondary interactive share button */}
              <div className="mt-3.5 flex items-center justify-center gap-2.5">
                <a
                  href={GCAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A04A]/40 bg-[#FFFDF8]/90 px-4 py-2 text-[11px] font-semibold tracking-wide text-[#7E5D22] shadow-sm transition hover:bg-[#FAF1DE] active:scale-95"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-[#B98E38]" />
                  <span>Agendar</span>
                </a>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A04A]/40 bg-[#FFFDF8]/90 px-4 py-2 text-[11px] font-semibold tracking-wide text-[#7E5D22] shadow-sm transition hover:bg-[#FAF1DE] active:scale-95"
                >
                  {sharedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#8E6A26]" />
                      <span>Enlace copiado</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5 text-[#B98E38]" />
                      <span>Compartir</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-7 flex flex-col items-center gap-1 text-[10px] font-medium tracking-[0.24em] text-[#9A805B] uppercase">
                <span>Desliza para descubrir</span>
                <ChevronDown className="animate-bounce-soft h-4 w-4 text-[#C8A04A]" />
              </div>
            </Reveal>
          </header>

          {/* --------------------------------------------------------
              2. DEDICATORIA, ANFITRIONES & BRINDIS INTERACTIVO
             -------------------------------------------------------- */}
          <section className="relative z-10 px-5 py-6">
            <Reveal>
              <div className="glass-ivory relative overflow-hidden rounded-[30px] px-7 py-9 text-center">
                <span
                  className="font-serif-editorial pointer-events-none absolute left-5 top-2 select-none text-7xl leading-none text-[#C8A04A]/18"
                  aria-hidden="true"
                >
                  “
                </span>

                <p className="relative text-[15px] leading-relaxed text-[#5C4936]">
                  Hay momentos en la vida que son especiales por sí solos. Pero compartirlos con
                  los que más quiero los convierte en inolvidables.
                </p>

                <p className="font-serif-editorial relative mt-4 text-[18px] italic leading-relaxed text-[#4A3B2C]">
                  Acompáñame a celebrar medio siglo de juventud acumulada, tú eres parte importante
                  de esta historia.
                </p>

                <GoldFiligreeDivider className="my-6" />

                <div className="rounded-2xl border border-[#C8A04A]/28 bg-gradient-to-r from-[#FAF3E6]/90 via-[#FFFDF8] to-[#FAF3E6]/90 px-5 py-4">
                  <p className="text-[10px] font-semibold tracking-[0.26em] text-[#9E782F] uppercase">
                    Con todo cariño
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#5A4632]">
                    Esposo, papá e hija, se complacen en invitarlos a la celebración de sus 50
                    años.
                  </p>
                </div>

                {/* Interactive Champagne Toast Button */}
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={handleToastJuana}
                    className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition active:scale-95 ${
                      toasted
                        ? 'border-[#C8A04A]/65 bg-[#FAF0D7] text-[#845E1A]'
                        : 'border-[#C8A04A]/45 bg-[#FFFDF8] text-[#7A5920] hover:bg-[#FAF1DE]'
                    }`}
                  >
                    <Wine className="h-4 w-4 text-[#B98E38]" />
                    <span>
                      {toasted
                        ? '¡Salud por los 50 años de Juana!'
                        : 'Toca para brindar por Juana'}
                    </span>
                  </button>
                </div>
              </div>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              3. CUENTA REGRESIVA (CHAMPAGNE GLASS TILES)
             -------------------------------------------------------- */}
          <section id="fecha" className="relative z-10 px-5 py-6 text-center">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E782F] uppercase">
                Falta muy poco
              </p>
              <h2 className="font-serif-editorial mt-1 text-3xl text-[#4A3B2C]">
                Cuenta Regresiva
              </h2>
              <p className="mt-1 text-xs tracking-wide text-[#846C4F]">
                Sábado 23 de enero de 2027 · 9:30 p. m.
              </p>

              <div className="mt-6 grid grid-cols-4 gap-2.5">
                {[
                  { label: 'Días', value: timeLeft ? String(timeLeft.days).padStart(2, '0') : '--' },
                  {
                    label: 'Horas',
                    value: timeLeft ? String(timeLeft.hours).padStart(2, '0') : '--',
                  },
                  {
                    label: 'Min',
                    value: timeLeft ? String(timeLeft.minutes).padStart(2, '0') : '--',
                  },
                  {
                    label: 'Seg',
                    value: timeLeft ? String(timeLeft.seconds).padStart(2, '0') : '--',
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="glass-ivory relative overflow-hidden rounded-2xl px-2 py-4"
                  >
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D8B460] to-transparent"
                      aria-hidden="true"
                    />
                    <div className="font-serif-editorial text-3xl font-semibold tabular-nums text-[#8F6820]">
                      {item.value}
                    </div>
                    <div className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#8B7356] uppercase">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              4. RESERVA LA FECHA — VIDEO LIMPIO DEL CALENDARIO ENERO 2027
             -------------------------------------------------------- */}
          <section className="relative z-10 px-5 py-6 text-center">
            <Reveal>
              <div className="glass-ivory rounded-[30px] px-5 py-8">
                <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E782F] uppercase">
                  Reserva la fecha
                </p>
                <h2 className="font-serif-editorial text-gold-foil mt-1 text-3xl font-semibold">
                  Enero 2027
                </h2>

                <div className="relative mx-auto mt-5 max-w-[340px] overflow-hidden rounded-[24px] border border-[#C8A04A]/40 bg-[#FBF7F0] p-1.5 shadow-[0_18px_40px_-20px_rgba(126,94,34,0.32)]">
                  <div className="overflow-hidden rounded-[18px]">
                    {hasCalendarVideo ? (
                      <video
                        src="/media/calendario-enero-2027.mp4"
                        poster="/media/calendario-fallback.jpg"
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="block h-auto w-full"
                      />
                    ) : (
                      <img
                        src="/media/calendario-fallback.jpg"
                        alt="Calendario Enero 2027 con el sábado 23 encerrado en dorado"
                        className="block h-auto w-full"
                      />
                    )}
                  </div>
                </div>

                <a
                  href={GCAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#C8A04A]/55 bg-[#FFFDF8] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#7A5920] uppercase shadow-sm transition hover:bg-[#FAF1DE] active:scale-95"
                >
                  <CalendarPlus className="h-4 w-4 text-[#B98E38]" />
                  <span>Agendar en Google Calendar</span>
                </a>
              </div>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              5. RECEPCIÓN — ILUSTRACIÓN ACUARELA SALÓN GOLDEN TWINS
             -------------------------------------------------------- */}
          <section id="ubicacion" className="relative z-10 px-5 py-6 text-center">
            <Reveal>
              <div className="glass-ivory rounded-[30px] px-6 py-8">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C8A04A]/45 bg-gradient-to-br from-[#FFFDF8] to-[#F3E5C5] text-[#9E7628] shadow-sm">
                  <MapPin className="h-5 w-5" />
                </div>

                <p className="mt-4 text-[11px] font-semibold tracking-[0.28em] text-[#9E782F] uppercase">
                  Recepción
                </p>
                <h2 className="font-serif-editorial mt-1 text-3xl text-[#4A3B2C]">
                  Local Golden Twins
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6B5742]">
                  Av. José Granda 3174 — San Martín de Porres (S.M.P.)
                </p>
                <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-[#9C762D] uppercase">
                  Sábado 23 de enero de 2027 · 9:30 p. m.
                </p>

                {/* Ilustración de lujo del salón de recepción (clic directo a Google Maps) */}
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ver ubicación de Local Golden Twins en Google Maps"
                  className="group relative mt-5 block overflow-hidden rounded-[24px] border border-[#C8A04A]/40 bg-[#FFFDF8] p-1.5 shadow-[0_18px_40px_-22px_rgba(126,94,34,0.35)] transition hover:border-[#C8A04A]/70 active:scale-[0.99]"
                >
                  <div className="relative overflow-hidden rounded-[18px]">
                    <img
                      src="/media/recepcion-salon.jpg"
                      alt="Salón de recepciones Golden Twins en acuarela blanca y dorada"
                      loading="lazy"
                      className="block h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#C8A04A]/45 bg-[#FFFDF8]/92 px-3.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#7D5B20] uppercase shadow-sm backdrop-blur-sm">
                      Tocar para ver en Google Maps
                    </span>
                  </div>
                </a>

                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-luxury inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFFDF9] uppercase"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Abrir en Google Maps</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={WAZE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C8A04A]/40 bg-[#FFFDF8] px-4 py-3 text-xs font-semibold text-[#6F5325] transition hover:bg-[#FAF1DE] active:scale-95"
                    >
                      <Navigation className="h-3.5 w-3.5 text-[#B98E38]" />
                      <span>Ir con Waze</span>
                    </a>

                    <a
                      href={UBER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C8A04A]/40 bg-[#FFFDF8] px-4 py-3 text-xs font-semibold text-[#6F5325] transition hover:bg-[#FAF1DE] active:scale-95"
                    >
                      <Car className="h-3.5 w-3.5 text-[#B98E38]" />
                      <span>Pedir Uber</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#8B6B32] transition hover:text-[#6B4E1C]"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8E6A26]" />
                        <span>¡Dirección copiada al portapapeles!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar dirección exacta</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              6. PROGRAMA DE LA NOCHE (ILLUMINATED VERTICAL TIMELINE)
             -------------------------------------------------------- */}
          <section id="itinerario" className="relative z-10 px-5 py-6">
            <Reveal>
              <div className="glass-ivory rounded-[30px] px-6 py-8">
                <div className="text-center">
                  <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E782F] uppercase">
                    Programa de la noche
                  </p>
                  <h2 className="font-serif-editorial mt-1 text-3xl text-[#4A3B2C]">Itinerario</h2>
                </div>

                <div className="relative mt-7 pl-9">
                  <div
                    className="absolute bottom-3 left-[15px] top-3 w-[2px] bg-gradient-to-b from-[#D9B664] via-[#C8A04A] to-[#D9B664]/30"
                    aria-hidden="true"
                  />

                  <div className="space-y-6">
                    {[
                      {
                        time: '9:30 P. M.',
                        title: 'Recepción',
                        desc: 'Bienvenida a familiares y amigos en Local Golden Twins.',
                      },
                      {
                        time: '10:30 P. M.',
                        title: 'Ceremonia',
                        desc: 'Palabras especiales, brindis y celebración por los 50 años de Juana.',
                      },
                    ].map((step) => (
                      <div key={step.title} className="relative">
                        <span
                          className="absolute -left-9 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A04A]/60 bg-[#FFFDF8] text-[#9E7628] shadow-sm"
                          aria-hidden="true"
                        >
                          <Clock className="h-3.5 w-3.5" />
                        </span>
                        <div className="rounded-2xl border border-[#C8A04A]/22 bg-[#FFFDF9]/85 px-4 py-3.5">
                          <span className="text-[11px] font-semibold tracking-[0.2em] text-[#A27A2C] uppercase">
                            {step.time}
                          </span>
                          <h3 className="font-serif-editorial mt-0.5 text-xl text-[#4A3B2C]">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#6E5942]">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              7. CÓDIGO DE VESTIMENTA (CON PALETA INTERACTIVA) & REGALOS
             -------------------------------------------------------- */}
          <section className="relative z-10 space-y-5 px-5 py-6 text-center">
            <Reveal>
              <div className="glass-ivory rounded-[30px] px-6 py-8">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C8A04A]/45 bg-gradient-to-br from-[#FFFDF8] to-[#F3E5C5] text-[#9E7628] shadow-sm">
                  <Shirt className="h-5 w-5" />
                </div>

                <p className="mt-4 text-[11px] font-semibold tracking-[0.28em] text-[#9E782F] uppercase">
                  Código de vestimenta
                </p>
                <h2 className="font-serif-editorial mt-1 text-3xl text-[#4A3B2C]">Elegante</h2>

                <div className="mt-4 rounded-2xl border border-[#C8A04A]/25 bg-[#FAF3E6]/75 px-4 py-3.5">
                  <p className="text-sm leading-relaxed text-[#5C4936]">
                    Con mucho cariño, reservamos los colores{' '}
                    <strong className="font-semibold text-[#8E6620]">dorado</strong> y{' '}
                    <strong className="font-semibold text-[#8E6620]">blanco</strong> exclusivamente
                    para la cumpleañera.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[11px] text-[#7D6547]">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A04A]/35 bg-[#FFFDF8] px-3 py-1">
                      <span className="h-3 w-3 rounded-full border border-[#D4AF37] bg-gradient-to-br from-[#E7CB7F] to-[#B78A2E]" />
                      Dorado (Reservado)
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A04A]/35 bg-[#FFFDF8] px-3 py-1">
                      <span className="h-3 w-3 rounded-full border border-[#D9CEB8] bg-[#FFFFFF]" />
                      Blanco (Reservado)
                    </span>
                  </div>
                </div>

                {/* Paleta interactiva sugerida para invitados */}
                <div className="mt-5">
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-[#9A7A42] uppercase">
                    Tonos sugeridos para invitados
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-3">
                    {DRESS_SUGGESTIONS.map((c) => {
                      const active = selectedColor.name === c.name;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c)}
                          aria-label={`Ver sugerencia de color ${c.name}`}
                          className={`h-8 w-8 rounded-full border-2 transition ${
                            active
                              ? 'scale-110 border-[#C8A04A] ring-2 ring-[#C8A04A]/35'
                              : 'border-[#FFFDF8] shadow-sm hover:scale-105'
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      );
                    })}
                  </div>
                  <p className="mt-2.5 text-xs text-[#6F5940]">
                    <strong className="font-semibold text-[#5B452C]">{selectedColor.name}:</strong>{' '}
                    {selectedColor.tip}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="glass-ivory rounded-[30px] px-6 py-8">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C8A04A]/45 bg-gradient-to-br from-[#FFFDF8] to-[#F3E5C5] text-[#9E7628] shadow-sm">
                  <Gift className="h-5 w-5" />
                </div>

                <p className="mt-4 text-[11px] font-semibold tracking-[0.28em] text-[#9E782F] uppercase">
                  Presentes
                </p>
                <h2 className="font-serif-editorial mt-1 text-3xl text-[#4A3B2C]">
                  Mesa de Regalos
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C4936]">
                  Tu presencia es mi mejor regalo; si deseas tener un detalle especial, contaremos
                  con un espacio para presentes en el local.
                </p>
              </div>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              8. GALERÍA DE RECUERDOS (AUTO-RENDER WHEN PHOTOS EXIST)
             -------------------------------------------------------- */}
          {photos.length > 0 && (
            <section className="relative z-10 px-5 py-6 text-center">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E782F] uppercase">
                  Momentos especiales
                </p>
                <h2 className="font-serif-editorial mt-1 text-3xl text-[#4A3B2C]">
                  Galería de Recuerdos
                </h2>

                <div className="mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3">
                  {photos.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setLightboxPhoto(src)}
                      className="w-[74%] shrink-0 snap-center overflow-hidden rounded-[24px] border border-[#C8A04A]/35 bg-[#FFFDF8] p-2 shadow-md transition active:scale-[0.98]"
                    >
                      <img
                        src={src}
                        alt={`Recuerdo ${index + 1} de Juana`}
                        loading="lazy"
                        className="aspect-[4/5] w-full rounded-[18px] object-cover"
                      />
                    </button>
                  ))}
                </div>
              </Reveal>
            </section>
          )}

          {/* --------------------------------------------------------
              9. CONFIRMAR ASISTENCIA (REACT 19 useActionState + CONFETTI)
             -------------------------------------------------------- */}
          <section id="confirmar" ref={rsvpSectionRef} className="relative z-10 px-5 py-6">
            <Reveal>
              <div className="glass-ivory rounded-[30px] px-6 py-8">
                <div className="text-center">
                  <p className="text-[11px] font-semibold tracking-[0.28em] text-[#9E782F] uppercase">
                    RSVP
                  </p>
                  <h2 className="font-serif-editorial mt-1 text-3xl text-[#4A3B2C]">
                    Confirmar Asistencia
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#7A654B]">
                    Confirma tu asistencia enviando tus datos directamente por WhatsApp.
                  </p>
                </div>

                {optimisticSummary ? (
                  <div className="mt-6 rounded-2xl border border-[#C8A04A]/40 bg-[#FFFDF8] p-6 text-center shadow-sm">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F5E8C8] text-[#9A7120]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif-editorial mt-3 text-2xl text-[#4A3B2C]">
                      ¡Gracias, {optimisticSummary.guestName}!
                    </h3>
                    <p className="mt-1.5 text-sm text-[#6B563E]">
                      {optimisticSummary.status === 'si'
                        ? `Hemos preparado tu confirmación para ${optimisticSummary.count} ${
                            optimisticSummary.count === 1 ? 'persona' : 'personas'
                          }.`
                        : 'Gracias por avisarnos con anticipación.'}
                    </p>
                    {rsvpState.whatsappUrl && (
                      <a
                        href={rsvpState.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold-luxury mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFFDF9] uppercase"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Abrir WhatsApp ahora</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <form action={handleFormAction} className="mt-6 space-y-4">
                    <input type="hidden" name="attendance" value={attendance} />
                    <input type="hidden" name="guests" value={guests} />

                    <div>
                      <label
                        htmlFor="guestName"
                        className="mb-1.5 block text-xs font-semibold tracking-wide text-[#6E563A]"
                      >
                        Tu nombre y apellido
                      </label>
                      <input
                        id="guestName"
                        name="guestName"
                        type="text"
                        required
                        placeholder="Ej. María Torres"
                        className="w-full rounded-2xl border border-[#C8A04A]/35 bg-[#FFFDF9] px-4 py-3.5 text-sm text-[#4A3B2C] placeholder:text-[#B09B80] focus:border-[#C8A04A] focus:outline-none focus:ring-2 focus:ring-[#C8A04A]/20"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAttendance('si')}
                        className={`rounded-2xl border px-4 py-3 text-xs font-semibold transition ${
                          attendance === 'si'
                            ? 'border-[#B98E38] bg-gradient-to-r from-[#B88C32] to-[#CFA64A] text-[#FFFDF9] shadow-md'
                            : 'border-[#C8A04A]/35 bg-[#FFFDF8] text-[#6E563A]'
                        }`}
                      >
                        Sí, asistiré
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttendance('no')}
                        className={`rounded-2xl border px-4 py-3 text-xs font-semibold transition ${
                          attendance === 'no'
                            ? 'border-[#B98E38] bg-[#EDE2CE] text-[#5A442B]'
                            : 'border-[#C8A04A]/35 bg-[#FFFDF8] text-[#6E563A]'
                        }`}
                      >
                        No podré asistir
                      </button>
                    </div>

                    {attendance === 'si' && (
                      <div className="flex items-center justify-between rounded-2xl border border-[#C8A04A]/30 bg-[#FFFDF9] px-4 py-3">
                        <span className="text-xs font-semibold text-[#6E563A]">
                          Cantidad de personas
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            aria-label="Disminuir personas"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A04A]/45 bg-[#FAF3E6] text-[#7E5D21] transition active:scale-90"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center font-serif-editorial text-lg font-semibold text-[#4A3B2C]">
                            {guests}
                          </span>
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.min(10, g + 1))}
                            aria-label="Aumentar personas"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A04A]/45 bg-[#FAF3E6] text-[#7E5D21] transition active:scale-90"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="guestNote"
                        className="mb-1.5 block text-xs font-semibold tracking-wide text-[#6E563A]"
                      >
                        Mensaje para Juana (opcional)
                      </label>
                      <textarea
                        id="guestNote"
                        name="guestNote"
                        rows={2}
                        placeholder="Escribe un saludo o buen deseo..."
                        className="w-full resize-none rounded-2xl border border-[#C8A04A]/35 bg-[#FFFDF9] px-4 py-3 text-sm text-[#4A3B2C] placeholder:text-[#B09B80] focus:border-[#C8A04A] focus:outline-none focus:ring-2 focus:ring-[#C8A04A]/20"
                      />
                    </div>

                    {rsvpState.error && (
                      <p className="text-center text-xs font-medium text-[#A44A2A]">
                        {rsvpState.error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isPending}
                      className="btn-gold-luxury inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-xs font-semibold tracking-[0.18em] text-[#FFFDF9] uppercase disabled:opacity-60"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>{isPending ? 'Enviando...' : 'Confirmar por WhatsApp'}</span>
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              10. CLOSING SIGNATURE + DISCREET CYP INVITACIONES CREDIT
             -------------------------------------------------------- */}
          <footer className="relative z-10 px-6 pb-8 pt-6 text-center">
            <Reveal>
              <Heart className="mx-auto h-5 w-5 text-[#C8A04A]" />
              <p className="font-script-luxury text-gold-foil mt-2 text-5xl">Te espero</p>
              <p className="mt-1 text-[11px] font-semibold tracking-[0.3em] text-[#8E7454] uppercase">
                Juana · Mis 50 Años
              </p>
              <GoldFiligreeDivider className="my-5" />
              <p className="text-[10px] tracking-[0.18em] text-[#A99273] uppercase">
                Sábado 23 de Enero · 2027 · Lima
              </p>
              <div className="mt-6">
                <a
                  href={CYP_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A04A]/25 bg-[#FFFDF8]/80 px-3.5 py-1.5 text-[10px] tracking-[0.12em] text-[#8E7454] transition hover:border-[#C8A04A]/55 hover:text-[#6E5120]"
                >
                  <span>Elaborado por</span>
                  <strong className="font-semibold text-[#9B7224]">CyP Invitaciones</strong>
                </a>
              </div>
            </Reveal>
          </footer>
        </main>
      )}

      {/* Lightbox modal for gallery photos */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A3B2C]/80 p-5 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Cerrar foto"
            className="fixed right-5 top-5 rounded-full bg-[#FFFDF8] p-2.5 text-[#4A3B2C] shadow-lg"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxPhoto}
            alt="Recuerdo ampliado de Juana"
            className="max-h-[82vh] max-w-full rounded-3xl border-2 border-[#E4C983] object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
