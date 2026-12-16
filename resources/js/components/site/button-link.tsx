import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const base =
    'inline-flex h-14 items-center justify-center gap-2.5 rounded-full px-8 font-bold transition-[background-color,color,transform] duration-300 active:scale-[0.98]';

const looks = {
    solid: 'sheen bg-linear-to-r from-flame to-[#ffa722] text-ink shadow-[0_14px_30px_-14px_rgb(246_116_18/0.9)]',
    navy: 'sheen bg-navy text-white hover:bg-navy-deep',
    white: 'sheen bg-white text-navy',
    line: 'text-navy ring-2 ring-navy/25 ring-inset hover:bg-navy hover:text-white',
    glass: 'bg-white/10 text-white ring-1 ring-white/40 backdrop-blur-md ring-inset hover:bg-white hover:text-navy',
};

/** The round arrow at the end of the main buttons. */
const discs = {
    solid: 'bg-navy-deep text-white',
    navy: 'bg-flame text-ink',
    white: 'bg-navy text-white',
    line: null,
    glass: null,
};

type Look = keyof typeof looks;

export const buttonClass = (look: Look = 'solid', className?: string) =>
    cn(base, looks[look], className);

export function ButtonLink({
    href,
    look = 'solid',
    small = false,
    className,
    onClick,
    children,
}: {
    href: string;
    look?: Look;
    small?: boolean;
    className?: string;
    onClick?: () => void;
    children: ReactNode;
}) {
    const disc = discs[look];

    return (
        <Link
            href={href}
            onClick={onClick}
            className={buttonClass(
                look,
                cn(
                    'group whitespace-nowrap',
                    small && 'h-12 px-6 text-[0.95rem]',
                    disc && (small ? 'pr-1.5' : 'pr-2'),
                    className,
                ),
            )}
        >
            {children}
            {disc && (
                <span
                    aria-hidden="true"
                    className={cn(
                        'ml-auto grid shrink-0 place-items-center rounded-full',
                        small ? 'size-9' : 'size-10',
                        disc,
                    )}
                >
                    <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
                </span>
            )}
        </Link>
    );
}
