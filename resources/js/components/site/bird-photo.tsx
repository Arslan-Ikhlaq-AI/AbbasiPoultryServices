import { cn } from '@/lib/utils';
import type { BirdKind } from '@/site/content';

/** Each bird's own colour, and how close its photo is cropped. Written out in full so that Tailwind finds them. */
const looks = {
    broiler: {
        ring: 'from-[#ffb347] to-flame',
        glow: 'shadow-[0_10px_36px_-6px_rgb(246_116_18/0.75)]',
        crop: 'origin-[75%_80%] scale-150',
    },
    breeder: {
        ring: 'from-[#ff7a85] to-comb',
        glow: 'shadow-[0_10px_36px_-6px_rgb(212_35_61/0.8)]',
        crop: 'origin-[60%_40%] scale-105',
    },
    layer: {
        ring: 'from-[#ffe9a8] to-gold',
        glow: 'shadow-[0_10px_36px_-6px_rgb(245_176_20/0.7)]',
        crop: 'origin-[100%_20%] scale-125',
    },
};

/** A bird's round photo in a ring of its own colour. The padding sets how thick the ring is. */
export function BirdPhoto({
    kind,
    glow = false,
    className,
}: {
    kind: BirdKind;
    glow?: boolean;
    className?: string;
}) {
    return (
        <span
            className={cn(
                'block aspect-square shrink-0 rounded-full bg-linear-to-br p-[3px]',
                looks[kind].ring,
                glow && looks[kind].glow,
                className,
            )}
        >
            <span className="block size-full overflow-hidden rounded-full">
                <img
                    src={`/images/birds/${kind}.webp`}
                    alt=""
                    width={1000}
                    height={1000}
                    className={cn('size-full object-cover', looks[kind].crop)}
                />
            </span>
        </span>
    );
}
