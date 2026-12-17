import { useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { PhotoRing } from '@/components/site/photo-ring';
import Title from '@/components/site/title';
import { cn } from '@/lib/utils';
import { birds } from '@/site/content';

/**
 * The section stays still while you scroll through it, and each bird opens in turn.
 * Choosing a name moves the page to that bird's place, so the two never disagree.
 */
export default function BirdPicker() {
    const track = useRef<HTMLDivElement>(null);
    const [current, setCurrent] = useState(0);
    const { scrollYProgress } = useScroll({
        target: track,
        offset: ['start start', 'end end'],
    });

    useMotionValueEvent(scrollYProgress, 'change', (progress) =>
        setCurrent(
            Math.min(birds.length - 1, Math.floor(progress * birds.length)),
        ),
    );

    const goTo = (i: number) => {
        if (!track.current) {
            return;
        }

        const { top, height } = track.current.getBoundingClientRect();
        const room = height - window.innerHeight;
        window.scrollTo({
            top: window.scrollY + top + (room * (i + 0.5)) / birds.length,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
                .matches
                ? 'auto'
                : 'smooth',
        });
    };

    return (
        <section className="band bg-mist">
            <div ref={track} className="h-[270svh]">
                <div className="sticky top-0 mx-auto grid min-h-svh max-w-7xl content-center items-center gap-x-20 px-5 pt-22 pb-6 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                        <Title accent="one service" className="text-navy">
                            Three birds,
                        </Title>

                        <div className="mt-4 space-y-1 sm:mt-8">
                            {birds.map((bird, i) => {
                                const open = i === current;

                                return (
                                    <div
                                        key={bird.kind}
                                        className={cn(
                                            'rounded-[2rem] text-navy transition-[background-color,box-shadow] duration-700',
                                            open
                                                ? 'bg-white shadow-[0_24px_50px_-30px_rgb(10_28_66/0.45)]'
                                                : 'hover:bg-white/60',
                                        )}
                                    >
                                        <h3>
                                            <button
                                                type="button"
                                                aria-expanded={open}
                                                aria-controls={`bird-${bird.kind}`}
                                                onClick={() => goTo(i)}
                                                className="flex w-full items-center justify-between gap-4 rounded-[2rem] px-6 py-3.5 text-left sm:px-7 sm:py-4.5"
                                            >
                                                <span className="text-xl font-bold md:text-2xl">
                                                    {bird.name}
                                                </span>
                                                <span className="text-right text-steel">
                                                    {bird.line}
                                                </span>
                                            </button>
                                        </h3>
                                        <div
                                            id={`bird-${bird.kind}`}
                                            inert={!open}
                                            className={cn(
                                                'grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                                                open
                                                    ? 'grid-rows-[1fr] opacity-100'
                                                    : 'grid-rows-[0fr] opacity-0',
                                            )}
                                        >
                                            <div className="overflow-hidden">
                                                <p className="max-w-[44ch] px-6 leading-relaxed text-ink sm:px-7 sm:text-lg sm:leading-relaxed">
                                                    {bird.text}
                                                </p>
                                                <p className="mt-2 px-6 pb-5 font-bold text-[#b84d05] sm:mt-3 sm:px-7 sm:pb-7">
                                                    {bird.unit}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <PhotoRing
                        photos={birds.map(({ kind, name }) => ({
                            src: `/images/birds/${kind}.webp`,
                            alt: name,
                        }))}
                        current={current}
                        progress={scrollYProgress}
                        className="order-first mx-auto mb-6 w-[min(14rem,42svh-8.75rem)] lg:order-none lg:mb-0 lg:w-[min(100%,27rem,62svh)]"
                    />
                </div>
            </div>
        </section>
    );
}
