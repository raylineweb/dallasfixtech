import './index.css';
import { DottedSurface } from '@/components/ui/dotted-surface';
import { LogoCloud } from '@/components/ui/logo-cloud-4';
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid';
import { OfferCarousel } from '@/components/ui/offer-carousel';
import { GlobeSection } from '@/components/ui/globe';
import { TestimonialsMarquee } from '@/components/ui/testimonials-marquee';
import { SiteFooter } from '@/components/sections/site-footer';
import {
  Cpu,
  HardDrive,
  Shield,
  Monitor,
  Smartphone,
} from 'lucide-react';

// ── Brand Logos ───────────────────────────────────────────
const brandLogos = [
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    alt: 'Apple',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg',
    alt: 'Samsung',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    alt: 'Google',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
    alt: 'Microsoft',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/20/LG_symbol.svg',
    alt: 'LG',
  },
  {
    src: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_Logo.svg',
    alt: 'Dell',
  },
];

// ── Services Bento ────────────────────────────────────────
const services = [
  {
    Icon: Cpu,
    name: 'Hardware Repair',
    description:
      'Expert diagnosis and repair of motherboards, batteries, charging ports, buttons, and all physical components across iPhones, Samsungs, and PCs.',
    href: '#contact',
    cta: 'Get a Quote',
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-transparent" />
    ),
    className: 'lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3',
  },
  {
    Icon: HardDrive,
    name: 'Data Recovery',
    description:
      'Professional recovery of photos, contacts, files and critical data from damaged, water-logged, or failed drives and devices.',
    href: '#contact',
    cta: 'Recover My Data',
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-transparent" />
    ),
    className: 'lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3',
  },
  {
    Icon: Shield,
    name: 'Software Repair',
    description:
      'Virus removal, OS reinstallation, factory resets, software unlock, and system optimization to get your device running like new.',
    href: '#contact',
    cta: 'Fix My Software',
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-transparent to-transparent" />
    ),
    className: 'lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4',
  },
  {
    Icon: Monitor,
    name: 'IT Support',
    description:
      'On-site and remote IT support, network setup, printer configuration, and business tech solutions for Dallas-area companies.',
    href: '#contact',
    cta: 'Get Support',
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-transparent to-transparent" />
    ),
    className: 'lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2',
  },
  {
    Icon: Smartphone,
    name: 'Screen Replacement',
    description:
      'Same-day OEM-quality screen replacements for iPhone, Samsung Galaxy, Google Pixel, and most major Android devices.',
    href: '#contact',
    cta: 'Book a Repair',
    background: (
      <div className="absolute inset-0 bg-gradient-to-br from-rose-900/20 via-transparent to-transparent" />
    ),
    className: 'lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4',
  },
];

// ── App ───────────────────────────────────────────────────
function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-zinc-950 text-white dark">

      {/* ── ANIMATED DOT BACKGROUND ──────────────────────────────── */}
      <DottedSurface />

      {/* ════════════════════════════════════════════════════════════
          PHASE 1 — TOP HALF
      ════════════════════════════════════════════════════════════ */}

      {/* ── HERO ───────────────────────────────────────────────────── */}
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
            className="inline-flex items-center justify-center gap-2 rounded-full bg-purple-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/40 transition hover:bg-purple-500 hover:shadow-purple-700/40 active:scale-95"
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
      <section className="relative border-t border-zinc-800/50 px-4 py-4">
        <LogoCloud
          logos={brandLogos}
          title="We Service The World's Most Popular Brands"
          subtitle="Trusted Expertise"
        />
      </section>

      {/* ── SERVICES BENTO GRID ──────────────────────────────────── */}
      <section id="services" className="relative px-4 py-24 md:px-8 lg:px-16">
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
              technicians have you covered — fast, reliable, and backed by a
              90-day warranty.
            </p>
          </div>

          <BentoGrid className="lg:grid-rows-3">
            {services.map((feature) => (
              <BentoCard key={feature.name} {...feature} />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          PHASE 2 — BOTTOM HALF
      ════════════════════════════════════════════════════════════ */}

      {/* ── OFFER CAROUSEL ───────────────────────────────────────── */}
      <div className="border-t border-zinc-800/50">
        <OfferCarousel />
      </div>

      {/* ── GLOBE / COVERAGE AREA ────────────────────────────────── */}
      <GlobeSection />

      {/* ── TESTIMONIALS MARQUEE ─────────────────────────────────── */}
      <TestimonialsMarquee />

      {/* ── FOOTER ───────────────────────────────────────────────── */}
      <SiteFooter />

      {/* ── RAYLINE STUDIO WATERMARK ─────────────────────────────── */}
      <div
        className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/60 backdrop-blur-md shadow-lg shadow-black/30 select-none"
        aria-label="Demo built by Rayline Studio"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
        Demo by Rayline Studio
      </div>
    </div>
  );
}

export default App;
