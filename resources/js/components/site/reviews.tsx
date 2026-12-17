import { usePage } from '@inertiajs/react';
import { Quote } from 'lucide-react';
import SampleTag from '@/components/site/sample-tag';
import Title from '@/components/site/title';
import { cn } from '@/lib/utils';
import { reviews } from '@/site/content';

/** Each card's colour, in turn. */
const colors = [
    'from-[#ffb347] to-flame text-ink',
    'from-[#ff7a85] to-comb text-white',
    'from-[#ffe9a8] to-gold text-ink',
];

/**
 * Customer reviews, passing slowly from right to left. They stop while the pointer is on them.
 * Made-up ones are left out on the live site, and so is the whole section if none are real.
 */
export default function Reviews() {
    const { showSamples } = usePage().props;
    const shown = reviews.filter((review) => showSamples || !review.sample);

    if (shown.length === 0) {
        return null;
    }

    // Enough cards to be wider than any screen, then the same again, so the row never shows a gap.
    const half = Math.max(6, shown.length);
    const set = Array.from(
        { length: Math.ceil(half / shown.length) },
        () => shown,
    ).flat();

    return (
        <section aria-label="What customers say" className="band bg-mint">
            <div className="py-20 md:py-24">
                <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-x-12 gap-y-4 px-5 sm:px-8">
                    <Title accent="customers say" className="text-navy">
                        What our
                    </Title>
                    <p className="max-w-[38ch] text-lg leading-relaxed text-steel">
                        From the shops, restaurants and caterers we deliver to.
                    </p>
                </div>

                <div className="passing mt-6 py-6">
                    <ul
                        className="passing-row flex w-max"
                        style={{ animationDuration: `${set.length * 9}s` }}
                    >
                        {[...set, ...set].map((review, i) => (
                            <li
                                key={i}
                                // Only the first of each is read out or kept when nothing moves.
                                aria-hidden={i >= shown.length || undefined}
                                className="mr-5 w-[min(82vw,26rem)] shrink-0"
                            >
                                <figure className="flex h-full flex-col rounded-[2rem] bg-white p-7 shadow-[0_18px_40px_-26px_rgb(10_28_66/0.5)] sm:p-8">
                                    <Quote
                                        aria-hidden="true"
                                        className="size-8 fill-current text-flame"
                                    />
                                    <blockquote className="mt-4 text-lg leading-relaxed font-medium text-ink">
                                        {review.quote}
                                    </blockquote>
                                    <figcaption className="mt-auto flex items-center gap-3.5 pt-6">
                                        <span
                                            aria-hidden="true"
                                            className={cn(
                                                'grid size-12 shrink-0 place-items-center rounded-full bg-linear-to-br text-lg font-bold',
                                                colors[
                                                    (i % shown.length) %
                                                        colors.length
                                                ],
                                            )}
                                        >
                                            {review.name[0]}
                                        </span>
                                        <span>
                                            <span className="flex flex-wrap items-center gap-2 font-bold text-navy">
                                                {review.name}
                                                {review.sample && <SampleTag />}
                                            </span>
                                            <span className="block text-sm text-steel">
                                                {review.role}
                                            </span>
                                        </span>
                                    </figcaption>
                                </figure>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
