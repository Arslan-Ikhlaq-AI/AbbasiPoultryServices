import type { SVGAttributes } from 'react';
import { cn } from '@/lib/utils';
import { business } from '@/site/content';
import { logoBox, logoShapes } from '@/site/logo';

const fills = {
    body: 'currentColor',
    flame: 'var(--color-flame)',
    gold: 'var(--color-gold)',
};

/** The bird on its own. The body takes the text colour: navy on light, white on dark. */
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

/** The bird in a round badge, with the name beside it. */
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
            <span
                className={cn(
                    'grid size-[2.15em] shrink-0 place-items-center rounded-full transition-colors duration-500',
                    tone === 'navy'
                        ? 'bg-navy text-white'
                        : 'bg-white text-navy',
                )}
            >
                <LogoMark className="h-[1.5em] w-auto transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/logo:scale-110 group-hover/logo:-rotate-12" />
            </span>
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
