import { CalendarCheck, Scale, Wallet, Warehouse } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { facts } from '@/site/content';

/** The sentence, word by word. A path stands for a round picture set in it like a word. */
const sentence = [
    ...'We buy broiler, breeder and layer'.split(' '),
    '/images/farm/rooster.webp',
    ...'from the farm'.split(' '),
    '/images/farm/shed.webp',
    ...'every morning, and bring them fresh to shops and kitchens.'.split(' '),
];

/** The description, line by line, with the words that matter most in gold. */
const description = [
    ['Each morning we compare the farms and', 'buy for that day’s orders', '.'],
    ['Then', 'our own drivers', ' bring them to your door,'],
    ['with every delivery and payment', 'written down', '.'],
];

const looks = {
    rate: { icon: Scale, color: 'from-[#ffe9a8] to-gold' },
    delivery: { icon: CalendarCheck, color: 'from-[#ffb347] to-flame' },
    warehouse: { icon: Warehouse, color: 'from-[#9fe3c1] to-[#3fb587]' },
    payment: { icon: Wallet, color: 'from-[#b9d0ff] to-[#7fa6f5]' },
};

/** The words of the sentence in slanted gold. */
const golden = ['broiler,', 'breeder', 'layer', 'fresh'];

/** One word of the sentence. It lights up when the scroll reaches its place; a picture opens from a circle. */
function Word({
    text,
    place,
    progress,
}: {
    text: string;
    place: number;
    progress: MotionValue<number>;
}) {
    const start = (place / sentence.length) * 0.85;
    const opacity = useTransform(progress, [start, start + 0.15], [0.2, 1]);
    const clipPath = useTransform(
        progress,
        [start, start + 0.2],
        ['inset(0% 29.2% round 999px)', 'inset(0% 0% round 999px)'],
    );

    if (text.startsWith('/')) {
        return (
            <motion.img
                src={text}
                alt=""
                width={600}
                height={250}
                style={{ opacity, clipPath }}
                className="lit inline-block h-[0.86em] w-auto max-w-none rounded-full align-[-0.1em]"
            />
        );
    }

    return (
        <motion.span
            style={{ opacity }}
            className={cn('lit', golden.includes(text) && 'accent glow-text')}
        >
            {text}
        </motion.span>
    );
}

/** What the company does in one sentence that lights up as you scroll, with the facts a customer asks about first. */
export default function OurBusiness() {
    const title = useRef<HTMLHeadingElement>(null);
    const { scrollYProgress } = useScroll({
        target: title,
        offset: ['start 0.85', 'end 0.5'],
    });

    return (
        <section className="band bg-navy-deep text-white">
            <div aria-hidden="true" className="aurora" />
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
                <h2
                    ref={title}
                    className="display max-w-[24em] text-[clamp(1.9rem,4.2vw,3.5rem)] leading-[1.24]!"
                >
                    {sentence.map((text, i) => (
                        <span key={i}>
                            <Word
                                text={text}
                                place={i}
                                progress={scrollYProgress}
                            />{' '}
                        </span>
                    ))}
                </h2>

                <motion.p
                    initial="hidden"
                    whileInView="shown"
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ staggerChildren: 0.18 }}
                    className="relative mt-10 max-w-4xl pl-7 font-accent text-[clamp(1.5rem,2.5vw,2.15rem)] leading-[1.35] text-white/90 sm:pl-10 md:mt-12"
                >
                    <motion.span
                        aria-hidden="true"
                        variants={{
                            hidden: { scaleY: 0 },
                            shown: { scaleY: 1 },
                        }}
                        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-y-1.5 left-0 w-1 origin-top rounded-full bg-linear-to-b from-gold via-flame to-comb"
                    />
                    {description.map(([lead, golden, rest]) => (
                        <motion.span
                            key={golden}
                            variants={{
                                hidden: { opacity: 0, y: 22 },
                                shown: { opacity: 1, y: 0 },
                            }}
                            transition={{
                                duration: 0.9,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="block"
                        >
                            {lead} <em className="glow-text">{golden}</em>
                            {rest}{' '}
                        </motion.span>
                    ))}
                </motion.p>

                <motion.dl
                    initial="hidden"
                    whileInView="shown"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ staggerChildren: 0.12 }}
                    className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 xl:grid-cols-4"
                >
                    {facts.map((fact) => {
                        const { icon: Icon, color } = looks[fact.kind];

                        return (
                            <motion.div
                                key={fact.kind}
                                variants={{
                                    hidden: { opacity: 0, y: 48 },
                                    shown: {
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            duration: 0.9,
                                            ease: [0.16, 1, 0.3, 1],
                                        },
                                    },
                                }}
                                className="group relative rounded-[2rem] bg-white/7 p-5 pl-22 ring-1 ring-white/12 transition-colors duration-500 ring-inset hover:bg-white/12 sm:p-7"
                            >
                                <dt>
                                    <span
                                        aria-hidden="true"
                                        className={cn(
                                            'absolute top-5 left-5 grid size-13 place-items-center rounded-full bg-linear-to-br text-navy-deep transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-115 group-hover:-rotate-8 motion-reduce:transition-none sm:static',
                                            color,
                                        )}
                                    >
                                        <Icon
                                            strokeWidth={1.75}
                                            className="size-6"
                                        />
                                    </span>
                                    <span className="block text-xl font-bold sm:mt-6">
                                        {fact.title}
                                    </span>
                                </dt>
                                <dd className="mt-1 leading-relaxed text-white/90 sm:mt-2">
                                    {fact.text}
                                    <span className="mt-1 block text-white/70 sm:mt-2">
                                        {fact.more}
                                    </span>
                                </dd>
                            </motion.div>
                        );
                    })}
                </motion.dl>
            </div>
        </section>
    );
}
