import { motion } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { cn } from '@/lib/utils';

/** Round photos that take each other's place, in a ring that fills as you scroll through them. */
export function PhotoRing({
    photos,
    current,
    progress,
    className,
}: {
    photos: { src: string; alt: string }[];
    current: number;
    progress: MotionValue<number>;
    className?: string;
}) {
    return (
        <div className={cn('relative aspect-square', className)}>
            <div className="absolute inset-[4.5%] overflow-hidden rounded-full bg-white">
                {photos.map(({ src, alt }, i) => (
                    <img
                        key={src}
                        src={src}
                        alt={i === current ? alt : ''}
                        width={1000}
                        height={1000}
                        loading="lazy"
                        className={cn(
                            'absolute inset-0 size-full object-cover transition-[opacity,scale] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                            i === current
                                ? 'opacity-100'
                                : 'scale-115 opacity-0',
                        )}
                    />
                ))}
            </div>
            <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                fill="none"
                strokeWidth="1.4"
                className="absolute inset-0 size-full -rotate-90"
            >
                <circle cx="50" cy="50" r="49" className="stroke-navy/10" />
                <motion.circle
                    cx="50"
                    cy="50"
                    r="49"
                    strokeLinecap="round"
                    className="stroke-flame"
                    style={{ pathLength: progress }}
                />
            </svg>
        </div>
    );
}
