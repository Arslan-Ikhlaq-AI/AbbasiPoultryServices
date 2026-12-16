import { motion, useReducedMotion } from 'motion/react';
import { business, facts } from '@/site/content';

const opening = {
    closed: { clipPath: 'inset(0% 29.2% round 999px)' },
    open: { clipPath: 'inset(0% 0% round 999px)' },
};

/** A round picture set in the sentence like a word. It opens from a circle into a pill. */
function Picture({ src }: { src: string }) {
    const still = useReducedMotion();

    return (
        <motion.img
            src={src}
            alt=""
            width={600}
            height={250}
            variants={opening}
            transition={{ duration: still ? 0 : 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block h-[0.86em] w-auto max-w-none rounded-full align-[-0.1em]"
        />
    );
}

/** What the company does in one sentence, with the facts a customer asks about first. */
export default function OurBusiness() {
    return (
        <section className="band bg-navy-deep text-white">
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
                {/* The sentence sets the pictures off, because a clipped picture never counts as fully in view. */}
                <motion.h2
                    initial="closed"
                    whileInView="open"
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ delayChildren: 0.15, staggerChildren: 0.15 }}
                    className="display text-[clamp(1.9rem,4.5vw,3.9rem)] leading-[1.2]!"
                >
                    We buy broiler, breeder and{' '}
                    <span className="whitespace-nowrap">
                        layer <Picture src="/images/farm/rooster.webp" />
                    </span>{' '}
                    from the{' '}
                    <span className="whitespace-nowrap">
                        farm <Picture src="/images/farm/shed.webp" />
                    </span>{' '}
                    every morning, and supply shops and kitchens from{' '}
                    {business.from} to {business.to}.
                </motion.h2>
                <dl className="mt-14 grid gap-x-10 gap-y-9 border-t border-white/20 pt-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
                    {facts.map((fact) => (
                        <div key={fact.title}>
                            <dt className="text-xl font-bold text-gold">
                                {fact.title}
                            </dt>
                            <dd className="mt-2 max-w-[30ch] text-lg leading-relaxed text-white/85">
                                {fact.text}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
