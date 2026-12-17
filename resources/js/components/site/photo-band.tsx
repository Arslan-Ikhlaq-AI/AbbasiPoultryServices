import { motion, useScroll, useTransform } from 'motion/react';
import type { ReactNode } from 'react';
import { useRef } from 'react';
import { Waves } from '@/components/site/waves';

/** The last section of a page: a wide photo under hanging waves, sinking into the footer. */
export function PhotoBand({
    src,
    waves,
    children,
}: {
    src: string;
    /** From back to front. The last is the colour at the end of the section before. */
    waves: [string, string, string];
    children: ReactNode;
}) {
    const section = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: section,
        offset: ['start end', 'end start'],
    });
    // The photo is taller than the section and slides inside it as the page moves.
    const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%']);

    return (
        <section ref={section} className="band level bg-navy-deep text-white">
            <motion.img
                src={src}
                alt=""
                width={1920}
                height={1080}
                loading="lazy"
                style={{ y }}
                className="absolute inset-x-0 -top-[10%] -z-20 h-[120%] w-full object-cover motion-reduce:transform-none!"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-linear-to-b from-navy-deep/55 via-navy-deep/75 to-navy-deep"
            />
            <Waves hanging colors={waves} />
            <div className="mx-auto max-w-7xl px-5 pt-[calc(var(--curve)+4rem)] pb-16 sm:px-8 md:pt-[calc(var(--curve)+6rem)] md:pb-20">
                {children}
            </div>
        </section>
    );
}
