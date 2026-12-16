import { ArrowRight, Bird, Store, Truck, Warehouse } from 'lucide-react';
import { motion } from 'motion/react';
import Title from '@/components/site/title';
import { cn } from '@/lib/utils';
import { business } from '@/site/content';

const stops = [
    {
        icon: Bird,
        title: 'At the farm',
        text: 'We compare farms every morning, then buy fresh.',
        color: 'bg-leaf text-white',
    },
    {
        icon: Warehouse,
        title: 'Our warehouse',
        text: 'We buy ahead and hold stock for when you need it.',
        color: 'bg-gold text-ink',
    },
    {
        icon: Truck,
        title: 'On the road',
        text: `Our own drivers carry it from ${business.from} to ${business.to}.`,
        color: 'bg-flame text-ink',
    },
    {
        icon: Store,
        title: 'At your door',
        text: 'Brought to your business, or sold fresh at our own shops.',
        color: 'bg-comb text-white',
    },
];

const row = { shown: { transition: { staggerChildren: 0.14 } } };

const stop = {
    hidden: { scale: 0.5, opacity: 0 },
    shown: {
        scale: 1,
        opacity: 1,
        transition: { type: 'spring', stiffness: 120, damping: 15 },
    },
} as const;

/** The way a bird travels from the farm to the customer, as four linked circles. */
export default function SupplyLine() {
    return (
        <section className="band bg-white">
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
                <Title accent="done by us" className="text-navy">
                    Every step,
                </Title>
                <motion.ol
                    initial="hidden"
                    whileInView="shown"
                    viewport={{ once: true, amount: 0.25 }}
                    variants={row}
                    className="mt-12 flex flex-col sm:mx-auto sm:grid sm:w-fit sm:grid-cols-2 xl:flex xl:w-full xl:flex-row"
                >
                    {stops.map(({ icon: Icon, title, text, color }, i) => (
                        <motion.li
                            key={title}
                            variants={stop}
                            className={cn(
                                'group relative flex aspect-square w-[min(18.5rem,84vw)] flex-col items-center justify-center rounded-full px-11 text-center ring-8 ring-white sm:w-80',
                                'xl:w-[calc((100%+4.5rem)/4)] xl:not-first:-ml-6',
                                'max-sm:not-first:-mt-7 max-sm:even:self-end',
                                color,
                            )}
                        >
                            <Icon
                                aria-hidden="true"
                                strokeWidth={1.75}
                                className="size-12 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-125 group-hover:-rotate-6"
                            />
                            <h3 className="display mt-4 text-[1.5rem]">
                                {title}
                            </h3>
                            <p className="mt-2.5 text-[1.05rem] leading-snug">
                                {text}
                            </p>
                            {i > 0 && (
                                <span
                                    aria-hidden="true"
                                    className="absolute top-1/2 -left-4 hidden size-14 -translate-y-1/2 place-items-center rounded-full bg-white text-navy shadow-[0_10px_24px_-10px_rgb(10_28_66/0.6)] xl:grid"
                                >
                                    <ArrowRight className="size-6" />
                                </span>
                            )}
                        </motion.li>
                    ))}
                </motion.ol>
            </div>
        </section>
    );
}
