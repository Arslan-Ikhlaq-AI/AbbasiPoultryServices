import { cn } from '@/lib/utils';

/** A round photo in a thin ring of light that turns slowly. It stands on navy. */
export function RingPhoto({
    src,
    className,
}: {
    src: string;
    className?: string;
}) {
    return (
        <div
            aria-hidden="true"
            className={cn('settle aspect-square', className)}
        >
            <div className="absolute inset-0 animate-[spin_22s_linear_infinite] rounded-full bg-conic from-flame via-gold via-35% to-flame motion-reduce:animate-none" />
            <img
                src={src}
                alt=""
                width={1000}
                height={1000}
                className="absolute inset-[6px] size-[calc(100%-12px)] rounded-full object-cover ring-8 ring-navy-deep"
            />
        </div>
    );
}
