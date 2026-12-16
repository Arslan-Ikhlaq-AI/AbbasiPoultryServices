import type { ReactNode } from 'react';
import Title from '@/components/site/title';

/** The opening of every inner page, with the three streaks of the logo's tail running in from the side. */
export default function PageIntro({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) {
    return (
        <section className="band bg-navy-deep text-white">
            <svg
                aria-hidden="true"
                viewBox="0 0 600 260"
                className="absolute right-0 bottom-0 -z-10 hidden h-[66%] w-auto md:block"
            >
                <path
                    className="streak"
                    d="M600 40 C420 44 250 66 90 112 C260 88 430 84 600 86Z"
                    fill="var(--color-flame)"
                />
                <path
                    className="streak"
                    style={{ animationDelay: '0.12s' }}
                    d="M600 112 C460 112 330 128 210 160 C340 146 470 144 600 148Z"
                    fill="var(--color-gold)"
                />
                <path
                    className="streak"
                    style={{ animationDelay: '0.24s' }}
                    d="M600 174 C430 172 220 186 20 236 C230 210 430 206 600 214Z"
                    fill="#fff"
                />
            </svg>
            <div className="mx-auto max-w-7xl px-5 pt-36 pb-14 sm:px-8 md:pt-48 md:pb-20">
                <Title
                    as="h1"
                    className="max-w-[14ch] text-[clamp(2.5rem,6vw,4.75rem)]"
                >
                    {title}
                </Title>
                <p
                    className="rise mt-5 max-w-[46ch] text-lg leading-relaxed text-white/85 md:text-xl"
                    style={{ animationDelay: '0.1s' }}
                >
                    {children}
                </p>
            </div>
        </section>
    );
}
