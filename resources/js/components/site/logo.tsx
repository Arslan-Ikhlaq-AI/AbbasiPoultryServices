import type { SVGAttributes } from 'react';
import { cn } from '@/lib/utils';
import { business } from '@/site/content';
import { logoBox, logoShapes } from '@/site/logo';

const fills = {
    pin: 'currentColor',
    bird: 'var(--logo-bird, #fff)',
    flame: 'var(--color-flame)',
    gold: 'var(--color-gold)',
};

/** The rooster in its pin. The pin takes the text colour, and --logo-bird can change the rooster from white. */
export function LogoMark({
    label,
    ...props
}: SVGAttributes<SVGElement> & { label?: string }) {
    return (
        <svg
            viewBox={`${logoBox.x} ${logoBox.y} ${logoBox.width} ${logoBox.height}`}
            role={label ? 'img' : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            {...props}
        >
            {logoShapes.map((shape) => (
                <path
                    key={shape.d}
                    d={shape.d}
                    fill={fills[shape.part]}
                    fillRule="evenodd"
                />
            ))}
        </svg>
    );
}

/** The logo with the name beside it: a navy pin on light, a white one on film or navy. */
export function Logo({
    tone = 'navy',
    className,
}: {
    tone?: 'navy' | 'white';
    className?: string;
}) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-[0.5em] text-[1.4rem]',
                tone === 'navy' ? 'text-navy' : 'text-white',
                className,
            )}
        >
            {/* A little taller than the line it stands in, without making the menu taller. */}
            <LogoMark
                className={cn(
                    '-my-[0.25em] h-[2.6em] w-auto shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/logo:-translate-y-0.5 group-hover/logo:scale-106 motion-reduce:transition-none',
                    tone === 'white' && '[--logo-bird:var(--color-navy)]',
                )}
            />
            <span className="flex flex-col whitespace-nowrap">
                <span className="display leading-none">
                    {business.logo.name}
                </span>
                <span
                    className={cn(
                        'mt-[0.4em] text-[0.52em] leading-none font-semibold',
                        tone === 'navy' ? 'text-steel' : 'text-white/75',
                    )}
                >
                    {business.logo.line}
                </span>
            </span>
        </span>
    );
}
