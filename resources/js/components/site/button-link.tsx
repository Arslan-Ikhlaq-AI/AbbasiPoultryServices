import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const base =
    'inline-flex h-13 items-center justify-center gap-2 rounded-lg px-7 font-bold transition-[background-color,color,transform] duration-200 active:translate-y-px';

const looks = {
    solid: 'bg-flame text-ink hover:bg-gold',
    line: 'bg-white/60 text-navy ring-2 ring-navy ring-inset hover:bg-navy hover:text-white',
};

export const buttonClass = (
    look: keyof typeof looks = 'solid',
    className?: string,
) => cn(base, looks[look], className);

export function ButtonLink({
    href,
    look,
    className,
    children,
}: {
    href: string;
    look?: keyof typeof looks;
    className?: string;
    children: ReactNode;
}) {
    return (
        <Link href={href} className={buttonClass(look, className)}>
            {children}
        </Link>
    );
}
