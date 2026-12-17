import type { ReactNode } from 'react';
import { RingPhoto } from '@/components/site/ring-photo';
import Title from '@/components/site/title';

/**
 * The opening of every inner page: a title, a line or two and one round photo.
 * It is the same size on all of them, so keep titles to two lines and the text short.
 */
export default function PageIntro({
    title,
    accent,
    photo,
    children,
}: {
    title: string;
    accent: string;
    photo: string;
    children: ReactNode;
}) {
    return (
        <section className="band bg-navy-deep text-white">
            <div aria-hidden="true" className="aurora" />
            <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-28 pb-12 sm:px-8 md:grid-cols-[1fr_auto] md:gap-14 md:pt-30">
                <div>
                    <Title
                        as="h1"
                        glow
                        accent={accent}
                        className="text-[clamp(2.6rem,5.8vw,5rem)]"
                    >
                        {title}
                    </Title>
                    <p
                        className="rise mt-4 max-w-[36ch] text-lg leading-relaxed text-white/85 md:text-xl"
                        style={{ animationDelay: '0.15s' }}
                    >
                        {children}
                    </p>
                </div>
                <RingPhoto
                    src={photo}
                    className="relative w-44 max-md:mx-auto md:w-64 lg:mr-10 lg:w-72"
                />
            </div>
        </section>
    );
}
