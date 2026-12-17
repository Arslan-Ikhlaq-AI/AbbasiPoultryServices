import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

/** The stops come up one after the other, as the line between them is drawn. */
const row = { shown: { transition: { staggerChildren: 0.35 } } };

const stop = {
    hidden: { opacity: 0, y: 24 },
    shown: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
} as const;

const line = {
    hidden: { clipPath: 'inset(-1rem 100% 100% -1rem)' },
    shown: {
        clipPath: 'inset(-1rem -1rem -1rem -1rem)',
        transition: { duration: 1.6, ease: 'easeInOut' },
    },
} as const;

/** Four stops on one line, with a light running along it. Down on a phone, across on a wide screen. */
export function Journey({
    stops,
    warm = false,
}: {
    stops: { icon: LucideIcon; title: string; text: string }[];
    /** For standing on orange: the line and its light are white. */
    warm?: boolean;
}) {
    return (
        <motion.div
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.3 }}
            variants={row}
            className="relative"
        >
            {/* From the middle of the first circle to the middle of the last: down on a phone, across on a wide screen. */}
            <motion.div
                aria-hidden="true"
                variants={line}
                className={cn(
                    'absolute top-8 left-8 h-3/4 w-[3px] -translate-x-1/2 rounded-full md:top-10 md:left-[12.5%] md:h-[3px] md:w-3/4 md:translate-x-0 md:-translate-y-1/2',
                    warm
                        ? 'bg-white/75'
                        : 'bg-linear-to-b from-gold via-flame to-comb md:bg-linear-to-r',
                )}
            >
                <span className="travel absolute inset-0">
                    <span className="absolute top-0 left-1/2 size-3.5 -translate-1/2 rounded-full bg-white shadow-[0_0_0_4px_var(--color-flame),0_0_18px_6px_rgb(246_116_18/0.55)] md:top-1/2 md:left-0" />
                </span>
            </motion.div>

            <ol className="relative grid auto-rows-fr md:grid-cols-4">
                {stops.map(({ icon: Icon, title, text }, i) => (
                    <motion.li
                        key={title}
                        variants={stop}
                        className="flex gap-5 pb-7 md:block md:px-3 md:pb-0 md:text-center"
                    >
                        <span className="relative block size-16 shrink-0 md:mx-auto md:size-20">
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'halo absolute inset-0 rounded-full',
                                    warm ? 'bg-white' : 'bg-flame',
                                )}
                                style={{
                                    animationDelay: `${(i * 4) / 3}s`,
                                }}
                            />
                            <span className="relative grid size-full place-items-center rounded-full bg-white text-[#d9560a] shadow-[0_12px_30px_-12px_rgb(217_86_10/0.55)]">
                                <Icon
                                    aria-hidden="true"
                                    strokeWidth={1.75}
                                    className="hop size-7 md:size-8"
                                    style={{
                                        animationDelay: `${(i * 4) / 3}s`,
                                    }}
                                />
                            </span>
                        </span>
                        <div className="pt-1 md:pt-5">
                            <h3 className="text-lg font-bold text-navy md:text-xl">
                                {title}
                            </h3>
                            <p
                                className={cn(
                                    'mt-1 leading-snug text-balance md:mt-1.5',
                                    warm ? 'text-ink' : 'text-steel',
                                )}
                            >
                                {text}
                            </p>
                        </div>
                    </motion.li>
                ))}
            </ol>
        </motion.div>
    );
}
