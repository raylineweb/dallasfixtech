import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';

const navLinks = [
    {
        heading: 'Repair Services',
        links: [
            { label: 'Start a Repair', href: '#contact' },
            { label: 'Screen Replacement', href: '#services' },
            { label: 'Data Recovery', href: '#services' },
            { label: 'Battery Replacement', href: '#services' },
            { label: 'PC & Mac Repair', href: '#services' },
        ],
    },
    {
        heading: 'Your Repair',
        links: [
            { label: 'Check Repair Status', href: '#status' },
            { label: 'Schedule Home Service', href: '#schedule' },
            { label: 'Get a Quote', href: '#contact' },
            { label: 'Mail-In Repair', href: '#mailin' },
            { label: 'Warranty Info', href: '#warranty' },
        ],
    },
    {
        heading: 'Company',
        links: [
            { label: 'About Us', href: '#about' },
            { label: 'Careers', href: '#careers' },
            { label: 'Blog', href: '#blog' },
            { label: 'Privacy Policy', href: '#privacy' },
            { label: 'Terms of Service', href: '#terms' },
        ],
    },
];

const contactInfo = [
    {
        icon: Phone,
        label: '(214) 555-0192',
        href: 'tel:+12145550192',
    },
    {
        icon: Mail,
        label: 'hello@dallasfixtech.com',
        href: 'mailto:hello@dallasfixtech.com',
    },
    {
        icon: MapPin,
        label: '4820 Main St, Dallas, TX 75205',
        href: 'https://maps.google.com',
    },
    {
        icon: Clock,
        label: 'Mon–Sat: 9am – 7pm',
        href: null,
    },
];

export function SiteFooter() {
    return (
        <footer className="relative border-t border-zinc-800/50 bg-zinc-950">
            {/* Top glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-px w-64 -translate-x-1/2 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"
            />

            <div className="mx-auto max-w-6xl px-4 py-16 md:px-8">
                <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
                    {/* Brand col */}
                    <div className="flex flex-col gap-6">
                        {/* Logo */}
                        <div>
                            <div className="flex items-center gap-2">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600">
                                    <span className="text-sm font-black text-white">DFT</span>
                                </div>
                                <div>
                                    <p className="text-sm font-black text-white leading-none">Dallas Fix Tech</p>
                                    <p className="text-[10px] text-zinc-500 leading-none mt-0.5">Certified Repair Specialists</p>
                                </div>
                            </div>
                        </div>

                        <p className="text-sm leading-relaxed text-zinc-400">
                            Dallas's most trusted device repair shop. Certified iPhone, Samsung,
                            &amp; PC repair with same-day service and a 90-day parts warranty.
                        </p>

                        {/* Contact info */}
                        <div className="flex flex-col gap-3">
                            {contactInfo.map(({ icon: Icon, label, href }) =>
                                href ? (
                                    <a
                                        key={label}
                                        href={href}
                                        className="flex items-center gap-2.5 text-sm text-zinc-400 transition hover:text-purple-300"
                                        target={href.startsWith('http') ? '_blank' : undefined}
                                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    >
                                        <Icon className="h-4 w-4 flex-shrink-0 text-purple-500" />
                                        {label}
                                        {href.startsWith('http') && (
                                            <ExternalLink className="h-3 w-3 text-zinc-600" />
                                        )}
                                    </a>
                                ) : (
                                    <div key={label} className="flex items-center gap-2.5 text-sm text-zinc-400">
                                        <Icon className="h-4 w-4 flex-shrink-0 text-purple-500" />
                                        {label}
                                    </div>
                                ),
                            )}
                        </div>

                        {/* CTA badge */}
                        <a
                            href="#contact"
                            className="inline-flex w-fit items-center gap-2 rounded-full bg-purple-600/20 border border-purple-500/30 px-4 py-2 text-sm font-medium text-purple-300 transition hover:bg-purple-600/30"
                        >
                            <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
                            Start a Repair Today
                        </a>
                    </div>

                    {/* Nav link columns */}
                    {navLinks.map((col) => (
                        <div key={col.heading} className="flex flex-col gap-4">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                                {col.heading}
                            </h4>
                            <ul className="flex flex-col gap-2.5">
                                {col.links.map(({ label, href }) => (
                                    <li key={label}>
                                        <a
                                            href={href}
                                            className="text-sm text-zinc-400 transition hover:text-white"
                                        >
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="mt-14 border-t border-zinc-800/50 pt-8">
                    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                        <p className="text-xs text-zinc-600">
                            © {new Date().getFullYear()} Dallas Fix Tech. All rights reserved. ·{' '}
                            <a href="#privacy" className="hover:text-zinc-400 transition">
                                Privacy Policy
                            </a>{' '}
                            ·{' '}
                            <a href="#terms" className="hover:text-zinc-400 transition">
                                Terms
                            </a>
                        </p>

                        {/* Rayline credit */}
                        <p className="text-xs text-zinc-600">
                            Redesigned by{' '}
                            <a
                                href="https://raylineweb.github.io/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-purple-500 hover:text-purple-400 transition"
                            >
                                Rayline Studio
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
