import { InfiniteSlider } from '@/components/ui/infinite-slider';
import { ProgressiveBlur } from '@/components/ui/progressive-blur';

type Logo = {
    src: string;
    alt: string;
    width?: number;
    height?: number;
};

type LogoCloudProps = React.ComponentProps<'div'> & {
    logos: Logo[];
    title?: string;
    subtitle?: string;
};

export function LogoCloud({ logos, title, subtitle }: LogoCloudProps) {
    return (
        <div className="w-full py-16">
            {(title || subtitle) && (
                <div className="mb-10 text-center">
                    {subtitle && (
                        <p className="mb-1 text-sm font-medium uppercase tracking-widest text-purple-400">
                            {subtitle}
                        </p>
                    )}
                    {title && (
                        <h2 className="text-2xl font-bold text-white md:text-3xl">{title}</h2>
                    )}
                </div>
            )}
            <div className="relative mx-auto max-w-4xl">
                <InfiniteSlider gap={60} reverse speed={40} speedOnHover={15}>
                    {logos.map((logo) => (
                        <div
                            key={`logo-${logo.alt}`}
                            className="flex items-center justify-center"
                        >
                            <img
                                alt={logo.alt}
                                className="pointer-events-none h-6 select-none brightness-0 invert opacity-60 hover:opacity-100 transition-opacity duration-300 md:h-8"
                                height="auto"
                                loading="lazy"
                                src={logo.src}
                                width="auto"
                            />
                        </div>
                    ))}
                </InfiniteSlider>

                <ProgressiveBlur
                    blurIntensity={1}
                    className="pointer-events-none absolute top-0 left-0 h-full w-[120px]"
                    direction="left"
                />
                <ProgressiveBlur
                    blurIntensity={1}
                    className="pointer-events-none absolute top-0 right-0 h-full w-[120px]"
                    direction="right"
                />
            </div>
        </div>
    );
}
