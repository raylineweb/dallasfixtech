import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Zap, Monitor, Smartphone, HardDrive, Wifi, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

type Offer = {
    id: number;
    icon: React.ComponentType<{ className?: string }>;
    tag: string;
    title: string;
    subtitle: string;
    price: string;
    priceNote: string;
    color: string;
    gradient: string;
    badge?: string;
};

const offers: Offer[] = [
    {
        id: 1,
        icon: Smartphone,
        tag: 'Most Popular',
        title: 'Apple Device Repair',
        subtitle: 'iPhone screen, battery & charging port repairs — OEM parts, same-day service.',
        price: 'From $79',
        priceNote: 'All iPhone models supported',
        color: 'text-purple-300',
        gradient: 'from-purple-900/40 via-purple-800/20 to-transparent',
        badge: '🔥 Hot Deal',
    },
    {
        id: 2,
        icon: Monitor,
        tag: 'Business Favorite',
        title: 'Windows PC Repair',
        subtitle: 'Virus removal, OS reinstall, hardware upgrades, and performance tuning.',
        price: 'From $49',
        priceNote: 'Free diagnostic included',
        color: 'text-blue-300',
        gradient: 'from-blue-900/40 via-blue-800/20 to-transparent',
    },
    {
        id: 3,
        icon: Zap,
        tag: 'Same-Day',
        title: 'Screen Replacements',
        subtitle: 'Cracked screen? We replace iPhone, Samsung Galaxy & Google Pixel screens while you wait.',
        price: 'From $69',
        priceNote: '90-day parts warranty',
        color: 'text-amber-300',
        gradient: 'from-amber-900/40 via-amber-800/20 to-transparent',
        badge: '⚡ Same Day',
    },
    {
        id: 4,
        icon: HardDrive,
        tag: 'Critical Service',
        title: 'Data Recovery',
        subtitle: 'Recover lost photos, documents & contacts from broken, water-damaged, or failed drives.',
        price: 'From $99',
        priceNote: 'No data = no charge',
        color: 'text-emerald-300',
        gradient: 'from-emerald-900/40 via-emerald-800/20 to-transparent',
    },
    {
        id: 5,
        icon: Wifi,
        tag: 'Business Plans',
        title: 'IT Support & Networking',
        subtitle: 'On-site network setup, router config, firewall & managed IT for Dallas businesses.',
        price: 'From $89/hr',
        priceNote: 'Monthly retainer plans available',
        color: 'text-rose-300',
        gradient: 'from-rose-900/40 via-rose-800/20 to-transparent',
    },
    {
        id: 6,
        icon: Shield,
        tag: 'Samsung Certified',
        title: 'Samsung Galaxy Repair',
        subtitle: 'Screen, battery, charging port & camera repairs for the entire Galaxy lineup.',
        price: 'From $75',
        priceNote: 'Galaxy S & A series',
        color: 'text-cyan-300',
        gradient: 'from-cyan-900/40 via-cyan-800/20 to-transparent',
    },
];

const VISIBLE_COUNT = 3;

export function OfferCarousel() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const constraintsRef = useRef<HTMLDivElement>(null);

    const maxIndex = offers.length - VISIBLE_COUNT;

    const prev = () => {
        if (activeIndex > 0) {
            setDirection(-1);
            setActiveIndex((i) => i - 1);
        }
    };

    const next = () => {
        if (activeIndex < maxIndex) {
            setDirection(1);
            setActiveIndex((i) => i + 1);
        }
    };

    const visible = offers.slice(activeIndex, activeIndex + VISIBLE_COUNT);

    return (
        <section className="relative overflow-hidden px-4 py-24 md:px-8 lg:px-16">
            {/* Background glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/5 blur-[120px]"
            />

            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-purple-400">
                            Current Offers
                        </p>
                        <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">
                            How can we help
                            <br />
                            <span className="bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
                                you today?
                            </span>
                        </h2>
                    </div>

                    {/* Nav buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={prev}
                            disabled={activeIndex === 0}
                            className={cn(
                                'flex h-11 w-11 items-center justify-center rounded-full border transition',
                                activeIndex === 0
                                    ? 'border-zinc-800 text-zinc-700 cursor-not-allowed'
                                    : 'border-zinc-700 text-zinc-300 hover:border-purple-500 hover:text-purple-400',
                            )}
                            aria-label="Previous offer"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            onClick={next}
                            disabled={activeIndex >= maxIndex}
                            className={cn(
                                'flex h-11 w-11 items-center justify-center rounded-full border transition',
                                activeIndex >= maxIndex
                                    ? 'border-zinc-800 text-zinc-700 cursor-not-allowed'
                                    : 'border-zinc-700 text-zinc-300 hover:border-purple-500 hover:text-purple-400',
                            )}
                            aria-label="Next offer"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* Cards */}
                <div ref={constraintsRef} className="overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                        <motion.div
                            key={activeIndex}
                            initial={{ x: direction > 0 ? 80 : -80, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: direction > 0 ? -80 : 80, opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                        >
                            {visible.map((offer) => (
                                <OfferCard key={offer.id} offer={offer} />
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Dot indicators */}
                <div className="mt-8 flex justify-center gap-2">
                    {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => {
                                setDirection(i > activeIndex ? 1 : -1);
                                setActiveIndex(i);
                            }}
                            className={cn(
                                'h-1.5 rounded-full transition-all duration-300',
                                i === activeIndex ? 'w-8 bg-purple-500' : 'w-1.5 bg-zinc-700 hover:bg-zinc-500',
                            )}
                            aria-label={`Go to slide ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function OfferCard({ offer }: { offer: Offer }) {
    const Icon = offer.icon;
    return (
        <motion.div
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-900/80 p-6 backdrop-blur-sm"
        >
            {/* Gradient wash */}
            <div className={cn('absolute inset-0 bg-gradient-to-br opacity-60', offer.gradient)} />

            <div className="relative z-10 flex flex-1 flex-col gap-4">
                {/* Top row */}
                <div className="flex items-start justify-between">
                    <div className={cn('rounded-xl border border-white/10 bg-white/5 p-3', offer.color)}>
                        <Icon className="h-6 w-6" />
                    </div>
                    {offer.badge && (
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-sm">
                            {offer.badge}
                        </span>
                    )}
                </div>

                {/* Tag */}
                <p className={cn('text-xs font-semibold uppercase tracking-wider', offer.color)}>
                    {offer.tag}
                </p>

                {/* Title & desc */}
                <div>
                    <h3 className="mb-2 text-xl font-bold text-white">{offer.title}</h3>
                    <p className="text-sm leading-relaxed text-zinc-400">{offer.subtitle}</p>
                </div>

                {/* Price + CTA */}
                <div className="mt-auto flex items-end justify-between pt-4">
                    <div>
                        <p className="text-2xl font-black text-white">{offer.price}</p>
                        <p className="text-xs text-zinc-500">{offer.priceNote}</p>
                    </div>
                    <a
                        href="#contact"
                        className={cn(
                            'rounded-full px-4 py-2 text-xs font-semibold transition',
                            'border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white',
                        )}
                    >
                        Book Now →
                    </a>
                </div>
            </div>
        </motion.div>
    );
}
