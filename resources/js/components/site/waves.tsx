import { cn } from '@/lib/utils';

/** Two full waves side by side, so that moving along by one of them never shows a join. */
const wave = 'M0 34Q360 8 720 34T1440 34T2160 34T2880 34V64H0Z';

/** How each wave moves, from the one at the back to the one in front. */
const moves = [
    { time: '-5s', lasts: '19s', back: true },
    { time: '-9s', lasts: '25s', back: false },
    { time: '0s', lasts: '32s', back: true },
];

/**
 * Slow waves along the top of a section, in place of round shoulders. The
 * section before shows above them, and the last colour is the section's own.
 * Hanging, they come down from the section before, and the last colour is that one's.
 */
export function Waves({
    colors = ['fill-flame/45', 'fill-gold/60', 'fill-[#fffaf3]'],
    hanging = false,
}: {
    colors?: [string, string, string];
    hanging?: boolean;
}) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                'absolute inset-x-0 top-0 -z-10 h-(--curve) overflow-hidden',
                hanging && '-scale-y-100',
            )}
        >
            {moves.map(({ time, lasts, back }, i) => (
                <svg
                    key={time}
                    viewBox="0 0 2880 64"
                    preserveAspectRatio="none"
                    className={cn(
                        'drift absolute top-0 left-0 h-full w-[200%]',
                        colors[i],
                    )}
                    style={{
                        animationDelay: time,
                        animationDuration: lasts,
                        animationDirection: back ? 'reverse' : 'normal',
                    }}
                >
                    <path d={wave} />
                </svg>
            ))}
        </div>
    );
}

/** Morning light under the waves, fading into white, so that a white section can follow with no edge. */
export function Dawn() {
    return (
        <>
            <Waves />
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-[calc(var(--curve)-1px)] bottom-0 -z-10 bg-linear-to-b from-[#fffaf3] via-[#ffe9d0] to-white to-90%"
            />
        </>
    );
}
