import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { buttonClass } from '@/components/site/button-link';

/** What is wrong with a field, or nothing. */
export function Mistake({ id, children }: { id?: string; children?: string }) {
    return children ? (
        <p id={id} role="alert" className="mt-2 font-medium text-[#b71c1c]">
            {children}
        </p>
    ) : null;
}

/** Takes the form's place once it has been sent. */
export function Sent({
    title,
    again,
    onAgain,
    children,
}: {
    title: string;
    /** The button that brings the form back. */
    again: string;
    onAgain: () => void;
    children: ReactNode;
}) {
    return (
        <motion.div
            role="status"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-[28rem] flex-col items-center justify-center text-center"
        >
            <motion.span
                aria-hidden="true"
                initial={{ scale: 0, rotate: -40 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                    type: 'spring',
                    stiffness: 180,
                    damping: 13,
                    delay: 0.15,
                }}
                className="grid size-24 place-items-center rounded-full bg-linear-to-br from-[#3fb587] to-leaf text-white"
            >
                <Check strokeWidth={3} className="size-11" />
            </motion.span>
            <p className="display mt-7 text-4xl text-navy">{title}</p>
            <p className="mt-3 max-w-[32ch] text-lg leading-relaxed text-steel">
                {children}
            </p>
            <button
                type="button"
                onClick={onAgain}
                className={buttonClass('line', 'mt-8')}
            >
                {again}
            </button>
        </motion.div>
    );
}
