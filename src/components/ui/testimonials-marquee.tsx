import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { InfiniteSlider } from '@/components/ui/infinite-slider';

type Review = {
    id: number;
    name: string;
    handle: string;
    avatar: string;
    rating: number;
    text: string;
    service: string;
};

const reviews: Review[] = [
    {
        id: 1,
        name: 'Marcus T.',
        handle: '@MarkDallas',
        avatar: 'M',
        rating: 5,
        text: 'Dropped my iPhone in a pool — thought it was done for. Dallas Fix Tech recovered ALL my photos and contacts in under 24 hours. Absolutely lifesavers. Won\'t go anywhere else.',
        service: 'Data Recovery',
    },
    {
        id: 2,
        name: 'Priya S.',
        handle: '@priyatech',
        avatar: 'P',
        rating: 5,
        text: 'Screen replacement was done while I had lunch next door. Looks brand new, feels brand new. The 90-day warranty gave me total peace of mind. Highly recommend!',
        service: 'Screen Replacement',
    },
    {
        id: 3,
        name: 'James R.',
        handle: '@JRobbins_DFW',
        avatar: 'J',
        rating: 5,
        text: 'My business laptop died the day before a big client presentation. They did a same-day data backup and OS reinstall. Real professionals who understand urgency.',
        service: 'PC Repair',
    },
    {
        id: 4,
        name: 'Aisha K.',
        handle: '@aisha_creates',
        avatar: 'A',
        rating: 5,
        text: 'Battery replacement was fast, affordable, and my phone lasts all day again. Staff was super transparent about pricing upfront — no hidden fees. Refreshing.',
        service: 'Battery Replacement',
    },
    {
        id: 5,
        name: 'Carlos M.',
        handle: '@carlosDFW_IT',
        avatar: 'C',
        rating: 5,
        text: 'Set up our entire office network and firewall in one afternoon. Their IT support plan saves us so much time. Worth every penny for any small business owner.',
        service: 'IT Support',
    },
    {
        id: 6,
        name: 'Tiffany L.',
        handle: '@tiff_lives',
        avatar: 'T',
        rating: 5,
        text: 'Had a cracked Galaxy S24 Ultra that felt irreparable. Fixed perfectly in 2 hours. The technicians clearly know Samsung hardware inside-out. Stoked.',
        service: 'Samsung Repair',
    },
];

function ReviewCard({ review }: { review: Review }) {
    return (
        <div className="relative flex w-[340px] flex-shrink-0 flex-col gap-4 rounded-2xl border border-zinc-800/60 bg-zinc-900/90 p-6 backdrop-blur-sm">
            {/* Stars */}
            <div className="flex gap-0.5">
                {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
            </div>

            {/* Quote */}
            <p className="text-sm leading-relaxed text-zinc-300">"{review.text}"</p>

            {/* Service tag */}
            <span className="w-fit rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-0.5 text-xs font-medium text-purple-300">
                {review.service}
            </span>

            {/* Author */}
            <div className="flex items-center gap-3 border-t border-zinc-800 pt-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-purple-400 text-sm font-bold text-white">
                    {review.avatar}
                </div>
                <div>
                    <p className="text-sm font-semibold text-white">{review.name}</p>
                    <p className="text-xs text-zinc-500">{review.handle}</p>
                </div>
                {/* Verified badge */}
                <div className="ml-auto rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400 border border-emerald-500/20">
                    ✓ Verified
                </div>
            </div>
        </div>
    );
}

type TestimonialsMarqueeProps = {
    className?: string;
};

export function TestimonialsMarquee({ className }: TestimonialsMarqueeProps) {
    return (
        <section
            className={cn(
                'relative overflow-hidden border-t border-zinc-800/50 py-24',
                className,
            )}
        >
            {/* Background glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 bg-purple-600/5 blur-[80px]"
            />

            <div className="mx-auto mb-14 max-w-6xl px-4 text-center md:px-8">
                <p className="mb-2 text-sm font-medium uppercase tracking-widest text-purple-400">
                    Customer Reviews
                </p>
                <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">
                    Trusted by Dallas
                    <br />
                    <span className="bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
                        Every Day
                    </span>
                </h2>
                <p className="mx-auto mt-4 max-w-md text-zinc-400">
                    Don't just take our word for it — here's what our customers are saying
                    about their experience with Dallas Fix Tech.
                </p>

                {/* Aggregate rating */}
                <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-amber-500/20 bg-amber-500/5 px-5 py-2">
                    <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                        ))}
                    </div>
                    <span className="text-sm font-semibold text-white">4.9 / 5.0</span>
                    <span className="text-xs text-zinc-500">· 200+ reviews</span>
                </div>
            </div>

            {/* Row 1 — forward scroll */}
            <InfiniteSlider gap={20} speed={35} className="mb-5">
                {reviews.map((r) => (
                    <ReviewCard key={r.id} review={r} />
                ))}
            </InfiniteSlider>

            {/* Row 2 — reverse scroll */}
            <InfiniteSlider gap={20} speed={28} reverse>
                {[...reviews].reverse().map((r) => (
                    <ReviewCard key={`rev-${r.id}`} review={r} />
                ))}
            </InfiniteSlider>

            {/* Fade edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-zinc-950 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent" />
        </section>
    );
}
