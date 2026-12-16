import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

const tags = { h1: motion.h1, h2: motion.h2 };

const words = { shown: { transition: { staggerChildren: 0.08 } } };

const word = {
    hidden: { y: '115%', rotate: 8 },
    shown: {
        y: 0,
        rotate: 0,
        transition: { type: 'spring', stiffness: 140, damping: 17 },
    },
} as const;

/** A title whose words swing up into place, one after the other, as it comes into view. */
export default function Title({
    as = 'h2',
    children,
    accent,
    glow = false,
    className,
}: {
    as?: keyof typeof tags;
    children: string;
    /** The words at the end that carry the moving colour. */
    accent?: string;
    /** For titles on film or navy: the accent is gold, not red. */
    glow?: boolean;
    className?: string;
}) {
    const Tag = tags[as];
    const plain = children.split(' ');
    const all = [...plain, ...(accent?.split(' ') ?? [])];

    return (
        <Tag
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.5 }}
            variants={words}
            className={cn(
                'display',
                as === 'h2' && 'text-[clamp(2.1rem,4.6vw,3.6rem)]',
                className,
            )}
        >
            {all.map((text, i) => (
                <span key={i}>
                    {/* The mask is a little deeper than the line, so the tails of g and y show. */}
                    <span className="-mb-[0.2em] inline-block overflow-clip pb-[0.2em] align-bottom">
                        <motion.span
                            variants={word}
                            className={cn(
                                '-mb-[0.2em] inline-block origin-bottom-left pb-[0.2em]',
                                i >= plain.length &&
                                    (glow ? 'glow-text' : 'ember-text'),
                            )}
                        >
                            {text}
                        </motion.span>
                    </span>{' '}
                </span>
            ))}
        </Tag>
    );
}
