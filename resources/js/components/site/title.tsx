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
    /** The words at the end, in italics with light moving through them. */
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
                    {/* The mask is larger than the word, so the tails of g and y and the slant of the italics show. */}
                    <span className="-mx-[0.12em] -my-[0.22em] inline-block overflow-clip px-[0.12em] py-[0.22em] align-baseline">
                        <motion.span
                            variants={word}
                            className={cn(
                                '-mx-[0.12em] -my-[0.22em] inline-block origin-bottom-left px-[0.12em] py-[0.22em]',
                                i >= plain.length && [
                                    'accent',
                                    glow ? 'glow-text' : 'ember-text',
                                ],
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
