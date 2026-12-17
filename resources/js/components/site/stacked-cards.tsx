import { Check } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { MotionStyle, MotionValue } from 'motion/react';
import { useRef } from 'react';
import { ButtonLink } from '@/components/site/button-link';
import Title from '@/components/site/title';
import { cn } from '@/lib/utils';

export type StackedCard = {
    title: string;
    text: string;
    points: string[];
    image: string;
    button: { href: string; look: 'solid' | 'navy'; label: string };
    /** The card's background and lettering. */
    color: string;
    tick: string;
};

function Card({
    card,
    under,
    scale,
}: {
    card: StackedCard;
    under: boolean;
    scale?: MotionValue<number>;
}) {
    const frame = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: frame,
        offset: ['start end', 'end start'],
    });
    // The photo is taller than its frame and slides inside it as the page moves.
    const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

    return (
        <motion.article
            // Read by the class below, so it only shrinks where the cards really stack.
            style={{ '--shrink': scale ?? 1 } as MotionStyle}
            className={cn(
                'grid origin-top overflow-hidden rounded-[2.5rem] shadow-[0_-18px_50px_-24px_rgb(10_28_66/0.45)] motion-reduce:scale-none! lg:min-h-[30rem] lg:grid-cols-[1.1fr_1fr] lg:[@media(min-height:38rem)]:sticky lg:[@media(min-height:38rem)]:scale-(--shrink)',
                card.color,
                under
                    ? 'lg:[@media(min-height:38rem)]:top-24'
                    : 'lg:[@media(min-height:38rem)]:top-28',
            )}
        >
            <div className="flex flex-col items-start justify-center p-7 sm:p-10 lg:py-9 lg:pl-14">
                <Title className="text-[clamp(1.9rem,3.4vw,2.75rem)]">
                    {card.title}
                </Title>
                <p className="mt-3 max-w-[42ch] text-lg leading-relaxed">
                    {card.text}
                </p>
                <motion.ul
                    initial="hidden"
                    whileInView="shown"
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ delayChildren: 0.2, staggerChildren: 0.1 }}
                    className="mt-5 mb-7 space-y-2.5"
                >
                    {card.points.map((point) => (
                        <motion.li
                            key={point}
                            variants={{
                                hidden: { opacity: 0, x: -20 },
                                shown: { opacity: 1, x: 0 },
                            }}
                            className="flex gap-3 font-medium"
                        >
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'grid size-6 shrink-0 place-items-center rounded-full',
                                    card.tick,
                                )}
                            >
                                <Check strokeWidth={3} className="size-3.5" />
                            </span>
                            {point}
                        </motion.li>
                    ))}
                </motion.ul>
                <ButtonLink href={card.button.href} look={card.button.look}>
                    {card.button.label}
                </ButtonLink>
            </div>
            <div
                ref={frame}
                className="relative order-first h-52 overflow-hidden rounded-b-[2.5rem] sm:h-72 lg:order-none lg:h-auto lg:rounded-l-[16rem] lg:rounded-r-none"
            >
                <motion.img
                    src={card.image}
                    alt=""
                    width={1000}
                    height={1000}
                    loading="lazy"
                    style={{ y }}
                    className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover motion-reduce:transform-none!"
                />
            </div>
        </motion.article>
    );
}

/** Two large cards. On a wide screen the second slides up over the first as you scroll. */
export function StackedCards({
    cards: [first, second],
    className,
}: {
    cards: [StackedCard, StackedCard];
    className?: string;
}) {
    const stack = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: stack,
        offset: ['start 96px', 'end end'],
    });
    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

    return (
        <div ref={stack} className={cn('grid gap-6', className)}>
            <Card card={first} under scale={scale} />
            <Card card={second} under={false} />
        </div>
    );
}
