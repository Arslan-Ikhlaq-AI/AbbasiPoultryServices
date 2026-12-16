import { usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import SampleTag from '@/components/site/sample-tag';
import { reviews } from '@/site/content';

/** Customer reviews. Made-up ones are left out on the live site, and so is the whole section if none are real. */
export default function Reviews() {
    const { showSamples } = usePage().props;
    const shown = reviews.filter((review) => showSamples || !review.sample);
    const [index, setIndex] = useState(0);

    if (shown.length === 0) {
        return null;
    }

    const review = shown[index];
    const move = (step: number) =>
        setIndex((index + step + shown.length) % shown.length);

    return (
        <section aria-labelledby="reviews" className="band bg-mint">
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
                <div className="flex items-end justify-between gap-6">
                    <h2 id="reviews" className="text-xl font-bold text-navy">
                        What customers say
                    </h2>
                    {shown.length > 1 && (
                        <div className="flex gap-2">
                            <button
                                type="button"
                                aria-label="Previous review"
                                onClick={() => move(-1)}
                                className="grid size-12 place-items-center rounded-full bg-white text-navy transition-colors hover:bg-navy hover:text-white"
                            >
                                <ChevronLeft />
                            </button>
                            <button
                                type="button"
                                aria-label="Next review"
                                onClick={() => move(1)}
                                className="grid size-12 place-items-center rounded-full bg-white text-navy transition-colors hover:bg-navy hover:text-white"
                            >
                                <ChevronRight />
                            </button>
                        </div>
                    )}
                </div>

                <div
                    aria-live="polite"
                    className="mt-8 grid min-h-[16rem] md:min-h-[12rem]"
                >
                    <AnimatePresence mode="popLayout" initial={false}>
                        <motion.figure
                            key={index}
                            initial={{ opacity: 0, x: 48 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -48 }}
                            transition={{
                                duration: 0.45,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                        >
                            <blockquote className="max-w-[26ch] text-[clamp(1.6rem,3.6vw,2.9rem)] leading-[1.18] font-semibold tracking-tight text-balance text-ink md:max-w-[32ch]">
                                “{review.quote}”
                            </blockquote>
                            <figcaption className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-steel">
                                <span className="font-bold text-ink">
                                    {review.name}
                                </span>
                                <span>{review.role}</span>
                                {review.sample && <SampleTag />}
                            </figcaption>
                        </motion.figure>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
