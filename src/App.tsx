import './index.css';
import { DottedSurface } from '@/components/ui/dotted-surface';
import { LogoCloud } from '@/components/ui/logo-cloud-4';
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid';
import { OfferCarousel } from '@/components/ui/offer-carousel';
import { TestimonialsMarquee } from '@/components/ui/testimonials-marquee';
import { SiteFooter } from '@/components/sections/site-footer';
import {
  Cpu,
  HardDrive,
  Shield,
  Monitor,
  Smartphone,
} from 'lucide-react';

// ── Brand Logos — Simple Icons CDN (reliable, monochrome-ready) ──
// All come as flat SVGs; our logo-cloud applies brightness-0 invert for white
const brandLogos = [
  { src: 'https://cdn.simpleicons.org/apple/ffffff', alt: 'Apple' },
  { src: 'https://cdn.simpleicons.org/samsung/ffffff', alt: 'Samsung' },
  { src: 'https://cdn.simpleicons.org/google/ffffff', alt: 'Google' },
  { src: 'https://cdn.simpleicons.org/microsoft/ffffff', alt: 'Microsoft' },
  { src: 'https://cdn.simpleicons.org/lg/ffffff', alt: 'LG' },
  { src: 'https://cdn.simpleicons.org/dell/ffffff', alt: 'Dell' },
  { src: 'https://cdn.simpleicons.org/hp/ffffff', alt: 'HP' },
  { src: 'https://cdn.simpleicons.org/lenovo/ffffff', alt: 'Lenovo' },
  { src: 'https://cdn.simpleicons.org/asus/ffffff', alt: 'ASUS' },
  { src: 'https://cdn.simpleicons.org/sony/ffffff', alt: 'Sony' },
  { src: 'https://cdn.simpleicons.org/motorola/ffffff', alt: 'Motorola' },
  { src: 'https://cdn.simpleicons.org/acer/ffffff', alt: 'Acer' },
];

// ── Services Bento — images at 40% opacity for clear visibility ──
const services = [
  {
    Icon: Cpu,
    name: 'Hardware Repair',
    description:
      'Expert diagnosis and repair of motherboards, batteries, charging ports, and all physical components across iPhones, Samsungs, and PCs.',
    href: '#contact',
    cta: 'Get a Quote',
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&auto=format&fit=crop&q=80"
          alt="Circuit board hardware repair"
          className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
      </div>
    ),
    className: 'lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3',
  },
  {
    Icon: HardDrive,
    name: 'Data Recovery',
    description:
      'Professional recovery of photos, contacts, and critical data from damaged, water-logged, or failed drives and devices.',
    href: '#contact',
    cta: 'Recover My Data',
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=700&auto=format&fit=crop&q=80"
          alt="Hard drive data recovery"
          className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
      </div>
    ),
    className: 'lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3',
  },
  {
    Icon: Shield,
    name: 'Software Repair',
    description:
      'Virus removal, OS reinstall, factory resets, and system optimization to get your device running like new.',
    href: '#contact',
    cta: 'Fix My Software',
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&auto=format&fit=crop&q=80"
          alt="Software code on screen"
          className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
      </div>
    ),
    className: 'lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4',
  },
  {
    Icon: Monitor,
    name: 'IT Support',
    description:
      'On-site and remote IT support, network setup, and business tech solutions for Dallas-area companies.',
    href: '#contact',
    cta: 'Get Support',
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&auto=format&fit=crop&q=80"
          alt="IT server room support"
          className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
      </div>
    ),
    className: 'lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2',
  },
  {
    Icon: Smartphone,
    name: 'Screen Replacement',
    description:
      'Same-day OEM-quality screen replacements for iPhone, Samsung Galaxy, Google Pixel, and most Android devices.',
    href: '#contact',
    cta: 'Book a Repair',
    background: (
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&auto=format&fit=crop&q=80"
          alt="Phone screen replacement"
          className="absolute inset-0 h-full w-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
      </div>
    ),
    className: 'lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4',
  },
];

// ── App ───────────────────────────────────────────────────
function App() {
  return (
    // KEY FIX: NO bg-zinc-950 here — body CSS handles the base dark bg.
    // Without this, the fixed DottedSurface canvas (z-index: -10) was being
    // painted OVER by this wrapper's background-color, hiding it entirely.
    <div className="relative min-h-screen overflow-x-hidden text-white dark">

      {/* ── ANIMATED DOT BACKGROUND ──────────────────────────────── */}
      {/* Fixed canvas at z-index:-10, visible because wrapper has no bg */}
      <DottedSurface />

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[100px]"
        />

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-sm font-medium text-purple-300 backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
          Phase 0 Demo · Dallas, TX
        </div>

        <h1 className="relative mb-4 bg-gradient-to-b from-white via-white/90 to-white/50 bg-clip-text text-6xl font-black tracking-tight text-transparent sm:text-7xl md:text-8xl lg:text-9xl">
          Dallas
          <br />
          <span className="bg-gradient-to-r from-purple-400 via-purple-300 to-purple-500 bg-clip-text text-transparent">
            Fix Tech
          </span>
        </h1>

        <p className="mb-10 max-w-xl text-lg text-zinc-400 sm:text-xl">
          Certified iPhone, Samsung, &amp; PC Repair —{' '}
          <span className="text-purple-300 font-medium">Same Day Service</span> in
          Dallas, TX
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href="#services"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-purple-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:bg-purple-500 active:scale-95"
          >
            View Services
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/60 px-7 py-3 text-sm font-semibold text-zinc-200 backdrop-blur-sm transition hover:border-purple-500/50 hover:text-white active:scale-95"
          >
            Get a Quote
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="h-6 w-px bg-gradient-to-b from-zinc-600 to-transparent" />
        </div>
      </section>

      {/* ── BRAND TRUST / LOGO CLOUD ─────────────────────────────── */}
      <section className="relative border-t border-zinc-800/50 bg-zinc-950/70 px-4 py-4 backdrop-blur-sm">
        <LogoCloud
          logos={brandLogos}
          title="We Service The World's Most Popular Brands"
          subtitle="Trusted Expertise"
        />
      </section>

      {/* ── SERVICES BENTO GRID ──────────────────────────────────── */}
      <section id="services" className="relative bg-zinc-950/70 px-4 py-24 backdrop-blur-sm md:px-8 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-purple-400">
              What We Do
            </p>
            <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">
              Expert Repair Services
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-400">
              From cracked screens to complex data recovery, our certified
              technicians have you covered — fast, reliable, backed by a 90-day warranty.
            </p>
          </div>

          <BentoGrid className="lg:grid-rows-3">
            {services.map((feature) => (
              <BentoCard key={feature.name} {...feature} />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* ── OFFER CAROUSEL ───────────────────────────────────────── */}
      <div className="border-t border-zinc-800/50 bg-zinc-950/70 backdrop-blur-sm">
        <OfferCarousel />
      </div>

      {/* ── TESTIMONIALS MARQUEE ─────────────────────────────────── */}
      <TestimonialsMarquee />

      {/* ── FOOTER ───────────────────────────────────────────────── */}
      <SiteFooter />

      {/* ── RAYLINE STUDIO WATERMARK (links to raylineweb.github.io) */}
      <a
        href="https://raylineweb.github.io/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs font-medium text-white/60 backdrop-blur-md shadow-lg transition hover:border-purple-500/30 hover:text-white/80"
        aria-label="Demo built by Rayline Studio"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
        Demo by Rayline Studio
      </a>
    </div>
  );
}

export default App;
