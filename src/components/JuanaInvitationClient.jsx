'use client';

import { useActionState, useEffect, useOptimistic, useRef, useState, useTransition } from 'react';
import {
  Calendar,
  CalendarPlus,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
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
const MAX_GUESTS = 2;
const CYP_WHATSAPP_URL =
  'https://wa.me/51969277412?text=' +
  encodeURIComponent(
    'Hola CyP Invitaciones, vi la invitación digital de los 50 años de Juana y me gustaría cotizar una para mi evento.'
  );

const PHOTO_CAPTIONS = [
  'Radiante celebrando medio siglo de vida',
  'Elegancia, luz y alegría en cada etapa',
  'Mi mayor bendición: siempre juntos en familia',
  'Compartiendo risas y momentos inolvidables',
  'Recuerdos felices que llenan el corazón',
  'El amor incondicional de papá, siempre a mi lado',
  'Ejemplo de amor y unión que atesoro por siempre',
  'Instantes en familia que nunca se olvidan',
  'Creciendo juntas entre abrazos y sonrisas',
  'Caminando de la mano en esta hermosa historia',
];

const AMBIENT_MOTES = [
  { left: '8%', top: '18%', size: 5, dur: '12s', delay: '0s' },
  { left: '84%', top: '14%', size: 7, dur: '14s', delay: '1.5s' },
  { left: '22%', top: '42%', size: 4, dur: '11s', delay: '3s' },
  { left: '91%', top: '46%', size: 6, dur: '13s', delay: '0.8s' },
  { left: '14%', top: '72%', size: 6, dur: '15s', delay: '2.2s' },
  { left: '78%', top: '78%', size: 5, dur: '10s', delay: '4s' },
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

function GoldFiligreeDivider({ className = '', light = false }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span
        className={`h-[1.5px] w-12 ${
          light
            ? 'bg-gradient-to-r from-transparent via-[#F5DFA4]/80 to-[#F5DFA4]'
            : 'bg-gradient-to-r from-transparent via-[#B88B2E]/80 to-[#B88B2E]'
        }`}
      />
      <svg
        width="26"
        height="14"
        viewBox="0 0 26 14"
        fill="none"
        className={`shrink-0 ${light ? 'text-[#F5DFA4]' : 'text-[#A87A1D]'}`}
      >
        <path
          d="M13 1L16.2 7L13 13L9.8 7L13 1Z"
          stroke="currentColor"
          strokeWidth="1.3"
          fill={light ? 'rgba(245,223,164,0.28)' : 'rgba(200,160,74,0.24)'}
        />
        <circle cx="3.5" cy="7" r="1.6" fill="currentColor" opacity="0.75" />
        <circle cx="22.5" cy="7" r="1.6" fill="currentColor" opacity="0.75" />
      </svg>
      <span
        className={`h-[1.5px] w-12 ${
          light
            ? 'bg-gradient-to-l from-transparent via-[#F5DFA4]/80 to-[#F5DFA4]'
            : 'bg-gradient-to-l from-transparent via-[#B88B2E]/80 to-[#B88B2E]'
        }`}
      />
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
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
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

function launchGoldConfetti(burstY = 0.62, count = 58) {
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

  const colors = ['#D4AF37', '#F2DFB2', '#B58524', '#FFFDF8', '#E5C478'];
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
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const [attendance, setAttendance] = useState('si');
  const [guests, setGuests] = useState(1);
  const [, startTransition] = useTransition();

  const audioRef = useRef(null);
  const introVideoRef = useRef(null);
  const progressBarRef = useRef(null);
  const touchStartXRef = useRef(0);

  const [rsvpState, submitRsvpAction, isPending] = useActionState(
    async (_prev, formData) => {
      const guestName = String(formData.get('guestName') || '').trim();
      const status = String(formData.get('attendance') || 'si');
      const count = Math.min(MAX_GUESTS, Math.max(1, Number(formData.get('guests') || 1)));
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
        lines.push(`Cantidad de personas: ${count} (máximo ${MAX_GUESTS})`);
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

  // Keyboard navigation for fullscreen gallery lightbox
  useEffect(() => {
    if (lightboxIndex === null || photos.length === 0) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i + 1) % photos.length);
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, photos.length]);

  const startMusic = async () => {
    if (!hasMusic || !audioRef.current) return;
    try {
      audioRef.current.volume = 0.74;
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
      launchGoldConfetti(0.32, 34);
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
      url:
        typeof window !== 'undefined'
          ? window.location.origin
          : 'https://juana-50-years.vercel.app',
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
      // Cancelled
    }
  };

  const handleToastJuana = () => {
    setToasted(true);
    launchGoldConfetti(0.5, 45);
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

  const nextLightbox = () => {
    if (photos.length === 0) return;
    setLightboxIndex((i) => (i + 1) % photos.length);
  };

  const prevLightbox = () => {
    if (photos.length === 0) return;
    setLightboxIndex((i) => (i - 1 + photos.length) % photos.length);
  };

  return (
    <div className="relative min-h-screen text-[#241910]">
      {hasMusic && (
        <audio ref={audioRef} src="/media/musica.mp3" loop preload="auto" playsInline />
      )}

      {/* ============================================================
          STAGE 1 & 2: SEAMLESS COVER + OPENING DOORS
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
            <>
              {/* Ambient golden dust motes floating over the closed doors */}
              <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
                {AMBIENT_MOTES.map((m, idx) => (
                  <span
                    key={`cover-mote-${idx}`}
                    className="gold-mote absolute rounded-full bg-gradient-to-br from-[#FFF4CC] to-[#C89B3C] shadow-[0_0_8px_rgba(212,175,55,0.6)]"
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

              {/* Delicate luxury gold filigree border framing the screen */}
              <div
                className="pointer-events-none absolute inset-3.5 z-10 rounded-[26px] border border-[#D4AF37]/50 shadow-[inset_0_0_0_4px_rgba(255,252,244,0.22)]"
                aria-hidden="true"
              >
                <span className="absolute -left-1 -top-1 h-2.5 w-2.5 rotate-45 border border-[#C89B3C] bg-[#FFFDF8]" />
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rotate-45 border border-[#C89B3C] bg-[#FFFDF8]" />
                <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 rotate-45 border border-[#C89B3C] bg-[#FFFDF8]" />
                <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rotate-45 border border-[#C89B3C] bg-[#FFFDF8]" />
              </div>

              <div className="relative z-20 flex h-full w-full max-w-md flex-col items-center justify-between px-6 pb-9 pt-8">
                {/* Discreet top gala badge leaving the doors center 100% clear */}
                <div
                  className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#B88B2E]/55 bg-[#FFFDF8]/92 px-4 py-1.5 text-[10px] font-bold tracking-[0.26em] text-[#6B4708] uppercase shadow-sm backdrop-blur-md"
                  style={{ animationDelay: '100ms' }}
                >
                  <Sparkles className="h-3 w-3 text-[#B58524]" />
                  <span>Invitación Especial</span>
                  <Sparkles className="h-3 w-3 text-[#B58524]" />
                </div>

                {/* Bottom staggered CTA dock with breathing golden pulse */}
                <div className="w-full rounded-[28px] border border-[#D4AF37]/30 bg-gradient-to-t from-[#FDFBF7]/96 via-[#FDFBF7]/90 to-[#FDFBF7]/72 px-5 pb-4 pt-5 text-center shadow-[0_16px_40px_-18px_rgba(95,61,6,0.38)] backdrop-blur-md">
                  <p
                    className="hero-stagger mb-3 inline-flex items-center gap-2 rounded-full border border-[#B88B2E]/45 bg-[#FFFDF8] px-4 py-1 text-[11px] font-bold tracking-[0.2em] text-[#6B4708] uppercase shadow-sm"
                    style={{ animationDelay: '220ms' }}
                  >
                    Sábado 23 de Enero · 2027
                  </p>

                  <div className="hero-stagger" style={{ animationDelay: '340ms' }}>
                    <button
                      type="button"
                      onClick={handleOpenInvitation}
                      className="btn-gold-luxury cover-cta-pulse group flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-bold tracking-[0.2em] text-[#FFFDF9] uppercase"
                    >
                      <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                      <span>Abrir Invitación</span>
                    </button>
                  </div>

                  <p
                    className="hero-stagger mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-semibold tracking-wide text-[#3F2E1E]"
                    style={{ animationDelay: '440ms' }}
                  >
                    <Music className="h-3.5 w-3.5 text-[#966a16]" />
                    <span>
                      {videoReady || !hasIntroVideo
                        ? 'Toca para abrir con música y animación'
                        : 'Preparando tu invitación...'}
                    </span>
                  </p>
                </div>
              </div>
            </>
          )}

          {stage === 'intro' && (
            <button
              type="button"
              onClick={finishIntroSmoothly}
              className="fixed right-5 top-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#B88B2E]/55 bg-[#FFFDF8]/95 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-[#4A310B] uppercase shadow-md backdrop-blur-md transition active:scale-95"
            >
              <span>Saltar</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </section>
      )}

      {/* ============================================================
          STAGE 3: HAUTE COUTURE MOTION-DESIGN INVITATION (ZERO OVERLAP)
         ============================================================ */}
      {stage === 'main' && (
        <main className="relative mx-auto min-h-screen max-w-lg overflow-hidden pb-14">
          {/* Top golden scroll-progress hairline */}
          <div className="fixed left-0 right-0 top-0 z-40 h-[3px] bg-[#E8DCC4]/50">
            <div
              ref={progressBarRef}
              className="h-full origin-left bg-gradient-to-r from-[#966a16] via-[#E3C167] to-[#966a16]"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          {/* Ambient floating golden dust motes */}
          <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
            {AMBIENT_MOTES.map((m, idx) => (
              <span
                key={idx}
                className="gold-mote absolute rounded-full bg-gradient-to-br from-[#F2DFB0] to-[#C8A04A] blur-[0.5px]"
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

          {/* Top-right compact music pill (only floating control — zero bottom overlap) */}
          {hasMusic && (
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={musicPlaying ? 'Pausar música' : 'Reproducir música'}
              className="fixed right-4 top-4 z-40 flex items-center gap-2 rounded-full border border-[#B88B2E]/50 bg-[#FFFDF8]/95 px-3.5 py-2 text-[#5E3E09] shadow-[0_8px_24px_-8px_rgba(108,76,22,0.38)] backdrop-blur-md transition active:scale-95"
            >
              {musicPlaying ? (
                <>
                  <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                    <span className="eq-bar-1 h-full w-[2.5px] origin-bottom rounded-full bg-[#B58524]" />
                    <span className="eq-bar-2 h-full w-[2.5px] origin-bottom rounded-full bg-[#8F6311]" />
                    <span className="eq-bar-3 h-full w-[2.5px] origin-bottom rounded-full bg-[#D1A844]" />
                  </span>
                  <span className="max-w-[115px] truncate text-[11px] font-bold tracking-wide text-[#5E3E09]">
                    Get Right · JLo
                  </span>
                  <Volume2 className="h-3.5 w-3.5 text-[#8A5E10]" />
                </>
              ) : (
                <>
                  <Music className="h-3.5 w-3.5 text-[#7A530D]" />
                  <span className="text-[11px] font-bold tracking-wide text-[#5E3E09]">
                    Música
                  </span>
                  <VolumeX className="h-3.5 w-3.5 text-[#7A530D]/80" />
                </>
              )}
            </button>
          )}

          {/* --------------------------------------------------------
              ARCHITECTURAL ARCH HERO (STAGGERED MOTION CHOREOGRAPHY)
             -------------------------------------------------------- */}
          <header className="relative z-10 px-5 pb-8 pt-16 text-center">
            <div className="relative mx-auto rounded-t-[170px] rounded-b-[32px] border border-[#C8A04A]/45 bg-gradient-to-b from-[#FFFDF9]/95 via-[#FCF7EC]/90 to-[#F6EBD5]/70 px-5 pb-8 pt-10 shadow-[0_24px_60px_-28px_rgba(108,76,22,0.34)]">
              {/* Inner hairline arch */}
              <div
                className="pointer-events-none absolute inset-2.5 rounded-t-[160px] rounded-b-[24px] border border-[#C8A04A]/25"
                aria-hidden="true"
              />

              {/* Rotating filigree crest + 50 medallion */}
              <div
                className="hero-stagger relative mx-auto mb-5 flex h-24 w-24 items-center justify-center"
                style={{ animationDelay: '0ms' }}
              >
                <svg
                  viewBox="0 0 100 100"
                  className="animate-spin-luxury absolute inset-0 h-full w-full text-[#C8A04A]/55"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                </svg>
                <span
                  className="animate-pulse-halo absolute inset-2 rounded-full border border-[#B88B2E]/50 bg-[#F7EEDB]/75"
                  aria-hidden="true"
                />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#B88B2E]/80 bg-gradient-to-br from-[#FFFDF9] via-[#FAF0DA] to-[#ECD9AF] shadow-inner">
                  <span className="font-serif-editorial text-2xl font-bold tracking-tight text-[#734D0B]">
                    50
                  </span>
                </div>
              </div>

              <p
                className="hero-stagger text-xs font-bold tracking-[0.34em] text-[#734D0B] uppercase"
                style={{ animationDelay: '100ms' }}
              >
                Mis 50 Años
              </p>

              {/* Generous px-8 py-2 prevents Great Vibes 'J' from EVER clipping */}
              <h1
                className="hero-stagger font-script-luxury text-gold-foil mt-1 inline-block px-8 py-2 text-7xl leading-tight sm:text-8xl"
                style={{ animationDelay: '180ms' }}
              >
                Juana
              </h1>

              <p
                className="hero-stagger font-serif-editorial -mt-1 text-2xl font-semibold italic tracking-wide text-[#3B2917]"
                style={{ animationDelay: '260ms' }}
              >
                Cincuenta y fabulosa
              </p>

              <GoldFiligreeDivider className="hero-stagger my-5" />

              {/* Clean single-line date pill */}
              <div
                className="hero-stagger inline-flex items-center justify-center rounded-full border border-[#B88B2E]/50 bg-[#FFFDF9] px-4 py-2 text-[11px] font-bold tracking-[0.11em] text-[#3B2917] uppercase shadow-sm whitespace-nowrap"
                style={{ animationDelay: '340ms' }}
              >
                Sábado 23 de Enero 2027 · 9:30 p. m.
              </div>

              {/* Interactive Quick-Nav Dock */}
              <nav
                aria-label="Accesos rápidos de la invitación"
                className="hero-stagger mt-6 grid grid-cols-4 gap-2"
                style={{ animationDelay: '420ms' }}
              >
                {[
                  { href: '#fecha', label: 'Fecha', Icon: Calendar },
                  { href: '#ubicacion', label: 'Lugar', Icon: MapPin },
                  { href: '#confirmar', label: 'Confirmar', Icon: CheckCircle2 },
                  { href: '#itinerario', label: 'Programa', Icon: Clock },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={href}
                    href={href}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#C8A04A]/40 bg-[#FFFDF9]/95 px-2 py-3 text-[#4A3210] shadow-sm transition hover:border-[#B88B2E] active:scale-95"
                  >
                    <Icon className="h-4 w-4 text-[#966a16]" />
                    <span className="text-[10px] font-bold tracking-[0.06em] uppercase">
                      {label}
                    </span>
                  </a>
                ))}
              </nav>

              <div
                className="hero-stagger mt-3.5 flex items-center justify-center gap-2.5"
                style={{ animationDelay: '500ms' }}
              >
                <a
                  href={GCAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#B88B2E]/50 bg-[#FFFDF8] px-4 py-2 text-xs font-bold tracking-wide text-[#5E3E09] shadow-sm transition active:scale-95"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-[#966a16]" />
                  <span>Agendar</span>
                </a>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#B88B2E]/50 bg-[#FFFDF8] px-4 py-2 text-xs font-bold tracking-wide text-[#5E3E09] shadow-sm transition active:scale-95"
                >
                  {sharedLink ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#734D0B]" />
                      <span>Enlace copiado</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5 text-[#966a16]" />
                      <span>Compartir</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-center gap-1 text-[10px] font-bold tracking-[0.22em] text-[#594022] uppercase">
              <span>Desliza para descubrir</span>
              <ChevronDown className="animate-bounce-soft h-4 w-4 text-[#966a16]" />
            </div>
          </header>

          {/* --------------------------------------------------------
              DEDICATORIA & ANFITRIONES (FULL-BLEED CHAMPAGNE SILK BAND)
             -------------------------------------------------------- */}
          <section className="champagne-band relative z-10 my-3 px-7 py-10 text-center">
            <Reveal>
              <span
                className="font-serif-editorial block text-6xl leading-none text-[#B88B2E]/45 select-none"
                aria-hidden="true"
              >
                “
              </span>
              <p className="-mt-3 text-[15px] font-semibold leading-relaxed text-[#2C1F13]">
                Hay momentos en la vida que son especiales por sí solos. Pero compartirlos con los
                que más quiero los convierte en inolvidables.
              </p>

              <p className="font-serif-editorial mt-4 text-[19px] font-bold italic leading-relaxed text-[#241910]">
                Acompáñame a celebrar medio siglo de juventud acumulada, tú eres parte importante de
                esta historia.
              </p>

              <GoldFiligreeDivider className="my-6" />

              <p className="text-[11px] font-bold tracking-[0.26em] text-[#734D0B] uppercase">
                Con todo cariño
              </p>
              <p className="mx-auto mt-2 max-w-sm text-[15px] font-bold leading-relaxed text-[#241910]">
                Papá, esposo e hija se complacen en invitarlos a la celebración de los 50 años de
                Juana.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleToastJuana}
                  className={`inline-flex items-center gap-2 rounded-full border-2 px-5 py-2.5 text-xs font-bold tracking-wide shadow-sm transition active:scale-95 ${
                    toasted
                      ? 'border-[#966a16] bg-[#FFFDF8] text-[#5C3D08]'
                      : 'border-[#B88B2E]/65 bg-[#FFFDF8]/95 text-[#5E3E09]'
                  }`}
                >
                  <Wine className="h-4 w-4 text-[#966a16]" />
                  <span>
                    {toasted ? '¡Salud por los 50 años de Juana!' : 'Toca para brindar por Juana'}
                  </span>
                </button>
              </div>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              1. CUENTA REGRESIVA (HIGH-CONTRAST ANTIQUE-GOLD LUXE BAND)
             -------------------------------------------------------- */}
          <section id="fecha" className="relative z-10 px-5 py-7 text-center">
            <Reveal>
              <div className="gold-luxe-band rounded-[30px] px-5 py-8 text-[#FFFDF8]">
                <p className="text-[11px] font-bold tracking-[0.28em] text-[#FCEBBF] uppercase">
                  Falta muy poco
                </p>
                <h2 className="font-serif-editorial mt-1 text-3xl font-bold text-[#FFFDF8]">
                  Cuenta Regresiva
                </h2>
                <p className="mt-1 text-xs font-semibold tracking-wide text-[#F9E7BA]">
                  Sábado 23 de enero de 2027 · 9:30 p. m.
                </p>

                <div className="mt-6 grid grid-cols-4 gap-2.5">
                  {[
                    {
                      label: 'Días',
                      value: timeLeft ? String(timeLeft.days).padStart(2, '0') : '--',
                    },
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
                      className="rounded-2xl border border-[#FFF3D1]/35 bg-[#FFFDF8]/96 px-2 py-4 shadow-md"
                    >
                      <div className="font-serif-editorial text-3xl font-bold tabular-nums text-[#6B4506]">
                        {item.value}
                      </div>
                      <div className="mt-1 text-[10px] font-bold tracking-[0.16em] text-[#3B2917] uppercase">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              2. RESERVA LA FECHA (GILDED ARCH CALENDAR SHOWCASE)
             -------------------------------------------------------- */}
          <section className="relative z-10 px-5 py-6 text-center">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.26em] text-[#734D0B] uppercase">
                Reserva la fecha
              </p>
              <h2 className="font-serif-editorial text-gold-foil mt-1 text-3xl font-bold">
                Enero 2027
              </h2>

              <div className="relative mx-auto mt-5 max-w-[335px] overflow-hidden rounded-t-[150px] rounded-b-[28px] border-2 border-[#C8A04A]/55 bg-[#FFFDF8] p-2.5 shadow-[0_22px_48px_-22px_rgba(108,76,22,0.38)]">
                <div className="overflow-hidden rounded-t-[140px] rounded-b-[20px]">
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
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#B88B2E]/65 bg-[#FFFDF8] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#5C3D08] uppercase shadow-sm transition hover:bg-[#FAF1DE] active:scale-95"
              >
                <CalendarPlus className="h-4 w-4 text-[#966a16]" />
                <span>Agendar en Google Calendar</span>
              </a>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              3. UBICACIÓN AL LOCAL (EDITORIAL FULL-BLEED BALLROOM)
             -------------------------------------------------------- */}
          <section id="ubicacion" className="champagne-band relative z-10 my-4 px-5 py-9 text-center">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.26em] text-[#734D0B] uppercase">
                Ubicación del local
              </p>
              <h2 className="font-serif-editorial text-gold-foil mt-1 text-3xl font-bold">
                Local Golden Twins
              </h2>
              <p className="mt-2 text-[15px] font-bold leading-relaxed text-[#241910]">
                Av. José Granda 3174 — San Martín de Porres (S.M.P.)
              </p>
              <p className="mt-0.5 text-xs font-bold tracking-[0.12em] text-[#734D0B] uppercase">
                Sábado 23 de enero de 2027 · 9:30 p. m.
              </p>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver ubicación de Local Golden Twins en Google Maps"
                className="group relative mt-5 block overflow-hidden rounded-[26px] border-2 border-[#C8A04A]/50 bg-[#FFFDF8] p-1.5 shadow-[0_20px_44px_-22px_rgba(108,76,22,0.42)] transition active:scale-[0.99]"
              >
                <div className="relative overflow-hidden rounded-[20px]">
                  <img
                    src="/media/recepcion-salon.jpg"
                    alt="Salón de recepciones Golden Twins en acuarela blanca y dorada"
                    loading="lazy"
                    className="block h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#B88B2E]/60 bg-[#FFFDF8]/96 px-4 py-1 text-[10px] font-bold tracking-[0.12em] text-[#5C3D08] uppercase shadow-sm">
                    Tocar para ver en Google Maps
                  </span>
                </div>
              </a>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-luxury inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#FFFDF9] uppercase"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Abrir en Google Maps</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={WAZE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#B88B2E]/55 bg-[#FFFDF8] px-4 py-3 text-xs font-bold text-[#4A3210] shadow-sm transition active:scale-95"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#966a16]" />
                    <span>Ir con Waze</span>
                  </a>

                  <a
                    href={UBER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#B88B2E]/55 bg-[#FFFDF8] px-4 py-3 text-xs font-bold text-[#4A3210] shadow-sm transition active:scale-95"
                  >
                    <Car className="h-3.5 w-3.5 text-[#966a16]" />
                    <span>Pedir Uber</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#6E4909]"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#6E4909]" />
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
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              4. CONFIRMACIÓN DE ASISTENCIA (TOPE MÁXIMO 2 PERSONAS)
             -------------------------------------------------------- */}
          <section id="confirmar" className="relative z-10 px-5 py-7">
            <Reveal>
              <div className="glass-ivory rounded-[30px] px-6 py-8">
                <div className="text-center">
                  <p className="text-xs font-bold tracking-[0.26em] text-[#734D0B] uppercase">
                    RSVP
                  </p>
                  <h2 className="font-serif-editorial text-gold-foil mt-1 text-3xl font-bold">
                    Confirmación de Asistencia
                  </h2>
                  <p className="mt-2 text-xs font-semibold leading-relaxed text-[#42301E]">
                    Confirma tu asistencia enviando tus datos directamente por WhatsApp.
                  </p>
                  <p className="mt-2 inline-flex items-center rounded-full border border-[#B88B2E]/50 bg-[#FAF2E1] px-3.5 py-1 text-[11px] font-bold text-[#6E4909]">
                    Reserva habilitada hasta {MAX_GUESTS} personas por invitación
                  </p>
                </div>

                {optimisticSummary ? (
                  <div className="mt-6 rounded-2xl border border-[#B88B2E]/50 bg-[#FFFDF8] p-6 text-center shadow-sm">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F5E8C8] text-[#78510B]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif-editorial mt-3 text-2xl font-bold text-[#241910]">
                      ¡Gracias, {optimisticSummary.guestName}!
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-[#3B2917]">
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
                        className="btn-gold-luxury mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#FFFDF9] uppercase"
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
                        className="mb-1.5 block text-xs font-bold tracking-wide text-[#3B2917]"
                      >
                        Tu nombre y apellido
                      </label>
                      <input
                        id="guestName"
                        name="guestName"
                        type="text"
                        required
                        placeholder="Ej. María Torres"
                        className="w-full rounded-2xl border border-[#B88B2E]/50 bg-[#FFFDF9] px-4 py-3.5 text-sm font-semibold text-[#241910] placeholder:text-[#8E7659] focus:border-[#966a16] focus:outline-none focus:ring-2 focus:ring-[#C8A04A]/25"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAttendance('si')}
                        className={`rounded-2xl border px-4 py-3 text-xs font-bold transition ${
                          attendance === 'si'
                            ? 'border-[#966a16] bg-gradient-to-r from-[#966a16] to-[#C69939] text-[#FFFDF9] shadow-md'
                            : 'border-[#B88B2E]/45 bg-[#FFFDF8] text-[#3B2917]'
                        }`}
                      >
                        Sí, asistiré
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttendance('no')}
                        className={`rounded-2xl border px-4 py-3 text-xs font-bold transition ${
                          attendance === 'no'
                            ? 'border-[#966a16] bg-[#EBDDC3] text-[#2C1F13]'
                            : 'border-[#B88B2E]/45 bg-[#FFFDF8] text-[#3B2917]'
                        }`}
                      >
                        No podré asistir
                      </button>
                    </div>

                    {attendance === 'si' && (
                      <div className="flex items-center justify-between rounded-2xl border border-[#B88B2E]/40 bg-[#FFFDF9] px-4 py-3">
                        <div>
                          <span className="block text-xs font-bold text-[#3B2917]">
                            Cantidad de personas
                          </span>
                          <span className="text-[11px] font-bold text-[#734D0B]">
                            Tope máximo: {MAX_GUESTS} personas
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            disabled={guests <= 1}
                            aria-label="Disminuir personas"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B88B2E]/55 bg-[#FAF3E6] text-[#5C3D08] transition active:scale-90 disabled:opacity-40"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center font-serif-editorial text-lg font-bold text-[#241910]">
                            {guests}
                          </span>
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
                            disabled={guests >= MAX_GUESTS}
                            aria-label="Aumentar personas"
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B88B2E]/55 bg-[#FAF3E6] text-[#5C3D08] transition active:scale-90 disabled:opacity-40"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="guestNote"
                        className="mb-1.5 block text-xs font-bold tracking-wide text-[#3B2917]"
                      >
                        Mensaje para Juana (opcional)
                      </label>
                      <textarea
                        id="guestNote"
                        name="guestNote"
                        rows={2}
                        placeholder="Escribe un saludo o buen deseo..."
                        className="w-full resize-none rounded-2xl border border-[#B88B2E]/50 bg-[#FFFDF9] px-4 py-3 text-sm font-medium text-[#241910] placeholder:text-[#8E7659] focus:border-[#966a16] focus:outline-none focus:ring-2 focus:ring-[#C8A04A]/25"
                      />
                    </div>

                    {rsvpState.error && (
                      <p className="text-center text-xs font-bold text-[#9E3518]">
                        {rsvpState.error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isPending}
                      className="btn-gold-luxury inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-xs font-bold tracking-[0.18em] text-[#FFFDF9] uppercase disabled:opacity-60"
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
              5. CÓDIGO DE VESTIMENTA (EDITORIAL OPEN SHOWCASE)
             -------------------------------------------------------- */}
          <section className="relative z-10 px-6 py-7 text-center">
            <Reveal>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#B88B2E]/55 bg-gradient-to-br from-[#FFFDF8] to-[#F3E2BA] text-[#7D550E] shadow-sm">
                <Shirt className="h-5 w-5" />
              </div>

              <p className="mt-4 text-xs font-bold tracking-[0.26em] text-[#734D0B] uppercase">
                Código de vestimenta
              </p>
              <h2 className="font-serif-editorial text-gold-foil mt-1 text-4xl font-bold">
                Elegante
              </h2>
              <p className="mt-1 text-xs font-bold tracking-[0.18em] text-[#42301E] uppercase">
                Traje formal y vestido de gala
              </p>

              <div className="mt-5 overflow-hidden rounded-[26px] border-2 border-[#C8A04A]/50 bg-[#FFFDF8] p-2 shadow-[0_18px_40px_-20px_rgba(108,76,22,0.34)]">
                <img
                  src="/media/vestimenta-elegante.jpg"
                  alt="Referencia de vestimenta elegante: traje formal y vestido largo de noche"
                  loading="lazy"
                  className="block h-auto w-full rounded-[18px] object-cover"
                />
              </div>

              <p className="mx-auto mt-5 max-w-sm text-[15px] font-semibold leading-relaxed text-[#2C1F13]">
                Asistencia en vestimenta estrictamente{' '}
                <strong className="font-bold text-[#6E4909] uppercase">Elegante</strong>. Con mucho
                cariño, reservamos los colores{' '}
                <strong className="font-bold text-[#6E4909]">dorado</strong> y{' '}
                <strong className="font-bold text-[#6E4909]">blanco</strong> exclusivamente para la
                cumpleañera.
              </p>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              6. ITINERARIO (CHAMPAGNE SILK VERTICAL TIMELINE)
             -------------------------------------------------------- */}
          <section id="itinerario" className="champagne-band relative z-10 my-4 px-6 py-9">
            <Reveal>
              <div className="text-center">
                <p className="text-xs font-bold tracking-[0.26em] text-[#734D0B] uppercase">
                  Programa de la noche
                </p>
                <h2 className="font-serif-editorial text-gold-foil mt-1 text-3xl font-bold">
                  Itinerario
                </h2>
              </div>

              <div className="relative mx-auto mt-7 max-w-sm pl-10">
                <div
                  className="absolute bottom-3 left-[15px] top-3 w-[2px] bg-gradient-to-b from-[#CFA23E] via-[#966a16] to-[#CFA23E]/35"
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
                        className="absolute -left-10 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#B88B2E]/80 bg-[#FFFDF8] text-[#734D0B] shadow-sm"
                        aria-hidden="true"
                      >
                        <Clock className="h-3.5 w-3.5" />
                      </span>
                      <div className="rounded-2xl border border-[#B88B2E]/40 bg-[#FFFDF9]/96 px-4 py-4 shadow-sm">
                        <span className="text-xs font-bold tracking-[0.18em] text-[#734D0B] uppercase">
                          {step.time}
                        </span>
                        <h3 className="font-serif-editorial mt-0.5 text-xl font-bold text-[#241910]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold leading-relaxed text-[#3F2E1E]">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              7. MESA DE REGALOS (MINIMALIST CREST SECTION)
             -------------------------------------------------------- */}
          <section className="relative z-10 px-7 py-8 text-center">
            <Reveal>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#B88B2E]/55 bg-gradient-to-br from-[#FFFDF8] to-[#F3E2BA] text-[#7D550E] shadow-sm">
                <Gift className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-bold tracking-[0.26em] text-[#734D0B] uppercase">
                Presentes
              </p>
              <h2 className="font-serif-editorial text-gold-foil mt-1 text-3xl font-bold">
                Mesa de Regalos
              </h2>
              <GoldFiligreeDivider className="my-4" />
              <p className="mx-auto max-w-sm text-[15px] font-semibold leading-relaxed text-[#2C1F13]">
                Tu presencia es mi mejor regalo; si deseas tener un detalle especial, contaremos con
                un espacio para presentes en el local.
              </p>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              8. GALERÍA DE RECUERDOS (10 FOTOS CON FRASES + VISOR SWIPE)
             -------------------------------------------------------- */}
          {photos.length > 0 && (
            <section className="champagne-band relative z-10 my-4 px-5 py-9 text-center">
              <Reveal>
                <p className="text-xs font-bold tracking-[0.26em] text-[#734D0B] uppercase">
                  Momentos especiales
                </p>
                <h2 className="font-serif-editorial text-gold-foil mt-1 text-3xl font-bold">
                  Galería de Recuerdos
                </h2>
                <p className="mt-1.5 text-xs font-semibold text-[#42301E]">
                  Desliza o toca cualquier foto para verla en pantalla completa
                </p>

                <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
                  {photos.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setLightboxIndex(index)}
                      className="w-[80%] shrink-0 snap-center overflow-hidden rounded-[24px] border border-[#B88B2E]/50 bg-[#FFFDF9] p-2.5 text-left shadow-[0_16px_38px_-18px_rgba(108,76,22,0.4)] transition active:scale-[0.98]"
                    >
                      <div className="relative overflow-hidden rounded-[18px]">
                        <img
                          src={src}
                          alt={PHOTO_CAPTIONS[index] || `Recuerdo ${index + 1} de Juana`}
                          loading="lazy"
                          className="aspect-square w-full object-cover object-top"
                        />
                        <span className="absolute right-3 top-3 rounded-full border border-[#B88B2E]/50 bg-[#FFFDF8]/95 px-2.5 py-0.5 text-[10px] font-bold text-[#5C3D08] shadow-sm">
                          {index + 1} / {photos.length}
                        </span>
                      </div>
                      <p className="font-serif-editorial mt-3 px-1 pb-1 text-center text-sm font-semibold italic text-[#3B2917]">
                        “{PHOTO_CAPTIONS[index] || `Recuerdo especial #${index + 1}`}”
                      </p>
                    </button>
                  ))}
                </div>
              </Reveal>
            </section>
          )}

          {/* --------------------------------------------------------
              9. PALABRAS DE AGRADECIMIENTO
             -------------------------------------------------------- */}
          <section className="relative z-10 px-5 py-7 text-center">
            <Reveal>
              <div className="glass-ivory relative overflow-hidden rounded-[30px] px-7 py-9">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#B88B2E]/55 bg-gradient-to-br from-[#FFFDF8] to-[#F3E2BA] text-[#7D550E] shadow-sm">
                  <Sparkles className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-bold tracking-[0.26em] text-[#734D0B] uppercase">
                  Con gratitud
                </p>
                <h2 className="font-serif-editorial text-gold-foil mt-1 text-3xl font-bold">
                  Palabras de Agradecimiento
                </h2>
                <GoldFiligreeDivider className="my-4" />
                <p className="text-[15px] font-semibold leading-relaxed text-[#2C1F13]">
                  Gracias a Dios por permitirme celebrar medio siglo de vida, salud y bendiciones, y
                  a mi querida familia y amigos por acompañarme con tanto cariño en cada etapa de mi
                  camino.
                </p>
                <p className="font-serif-editorial mt-3 text-[18px] font-bold italic leading-relaxed text-[#241910]">
                  Su presencia, sus abrazos y sus buenos deseos harán de esta noche un recuerdo que
                  guardaré por siempre en mi corazón.
                </p>
              </div>
            </Reveal>
          </section>

          {/* --------------------------------------------------------
              10. CIERRE + CRÉDITO CYP INVITACIONES
             -------------------------------------------------------- */}
          <footer className="relative z-10 px-6 pb-8 pt-6 text-center">
            <Reveal>
              <Heart className="mx-auto h-5 w-5 text-[#966a16]" />
              <p className="font-script-luxury text-gold-foil mt-1 inline-block px-6 py-2 text-5xl">
                Te espero
              </p>
              <p className="mt-1 text-xs font-bold tracking-[0.28em] text-[#3F2E1E] uppercase">
                Juana · Mis 50 Años
              </p>
              <GoldFiligreeDivider className="my-5" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#594022] uppercase">
                Sábado 23 de Enero · 2027 · Lima
              </p>
              <div className="mt-6">
                <a
                  href={CYP_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#B88B2E]/40 bg-[#FFFDF8]/95 px-4 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-[#594022] transition hover:border-[#B88B2E]/75 hover:text-[#3B2917]"
                >
                  <span>Elaborado por</span>
                  <strong className="font-bold text-[#734D0B]">CyP Invitaciones</strong>
                </a>
              </div>
            </Reveal>
          </footer>
        </main>
      )}

      {/* ============================================================
          INTERACTIVE SWIPEABLE FULLSCREEN PHOTO LIGHTBOX
         ============================================================ */}
      {lightboxIndex !== null && photos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
          onTouchStart={(e) => {
            touchStartXRef.current = e.changedTouches[0]?.clientX ?? 0;
          }}
          onTouchEnd={(e) => {
            const endX = e.changedTouches[0]?.clientX ?? 0;
            const delta = endX - touchStartXRef.current;
            if (Math.abs(delta) > 45) {
              if (delta < 0) nextLightbox();
              else prevLightbox();
            }
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#241910]/90 px-4 py-6 backdrop-blur-md"
        >
          {/* Top counter + close */}
          <div className="fixed inset-x-0 top-4 z-10 flex items-center justify-between px-5">
            <span className="rounded-full border border-[#E4C983]/45 bg-[#FFFDF8]/95 px-3.5 py-1 text-xs font-bold text-[#5C3D08] shadow">
              {lightboxIndex + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Cerrar foto"
              className="rounded-full bg-[#FFFDF8] p-2.5 text-[#241910] shadow-lg transition active:scale-90"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Photo + Prev/Next arrows */}
          <div
            className="relative flex w-full max-w-md items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prevLightbox}
              aria-label="Foto anterior"
              className="absolute left-1 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E4C983]/60 bg-[#FFFDF8]/92 text-[#5C3D08] shadow-lg transition active:scale-90"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              key={photos[lightboxIndex]}
              src={photos[lightboxIndex]}
              alt={PHOTO_CAPTIONS[lightboxIndex] || `Recuerdo ${lightboxIndex + 1}`}
              className="animate-photo-fade max-h-[68vh] max-w-full rounded-3xl border-2 border-[#E4C983] object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={nextLightbox}
              aria-label="Foto siguiente"
              className="absolute right-1 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#E4C983]/60 bg-[#FFFDF8]/92 text-[#5C3D08] shadow-lg transition active:scale-90"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Caption card inside fullscreen viewer */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-5 max-w-sm rounded-2xl border border-[#E4C983]/45 bg-[#FFFDF8]/95 px-5 py-3 text-center shadow-lg"
          >
            <p className="font-serif-editorial text-base font-semibold italic text-[#241910]">
              “{PHOTO_CAPTIONS[lightboxIndex] || `Recuerdo especial #${lightboxIndex + 1}`}”
            </p>
            <p className="mt-1 text-[10px] font-bold tracking-[0.16em] text-[#734D0B] uppercase">
              Desliza o usa las flechas para cambiar de foto
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
