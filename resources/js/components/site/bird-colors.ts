import type { BirdKind } from '@/site/content';

/** Each bird has its own colour wherever it appears: orange, red and gold. */
export const birdColors: Record<
    BirdKind,
    { solid: string; tint: string; ring: string; note: string }
> = {
    broiler: {
        solid: 'bg-flame text-ink',
        tint: 'bg-peach',
        ring: 'ring-flame',
        note: 'text-ink',
    },
    breeder: {
        solid: 'bg-comb text-white',
        tint: 'bg-blush',
        ring: 'ring-comb',
        note: 'text-white',
    },
    layer: {
        solid: 'bg-gold text-ink',
        tint: 'bg-butter',
        ring: 'ring-gold',
        note: 'text-ink',
    },
};
