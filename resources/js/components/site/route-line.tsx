import {
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useSpring,
} from 'motion/react';
import { useEffect, useRef } from 'react';
import { business } from '@/site/content';

const ROAD =
    'M40 372 C150 372 190 318 290 330 S430 384 520 338 S620 196 716 214 S836 268 900 206 S1030 92 1160 100';

/** The drive from Rawalpindi up to Bagh. The van follows the road as you scroll. */
export default function RouteLine() {
    const section = useRef<HTMLElement>(null);
    const road = useRef<SVGPathElement>(null);
    const van = useRef<SVGGElement>(null);
    const still = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: section,
        offset: ['start 70%', 'end 75%'],
    });
    const progress = useSpring(scrollYProgress, {
        stiffness: 70,
        damping: 22,
    });

    const place = (value: number) => {
        const path = road.current;

        if (!path || !van.current) {
            return;
        }

        const length = path.getTotalLength();
        const at = Math.min(Math.max(value, 0), 1) * length;
        const a = path.getPointAtLength(Math.max(at - 4, 0));
        const b = path.getPointAtLength(Math.min(at + 4, length));
        const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
        van.current.setAttribute(
            'transform',
            `translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) rotate(${angle})`,
        );
    };

    useMotionValueEvent(progress, 'change', (value) => {
        if (!still) {
            place(value);
        }
    });

    useEffect(() => place(still ? 1 : progress.get()));

    return (
        <section
            ref={section}
            className="relative overflow-hidden bg-navy-deep text-white"
        >
            <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 md:pt-28">
                <h2 className="display max-w-[16ch] text-[clamp(2rem,4.2vw,3.25rem)]">
                    Up the hill road, with our own drivers
                </h2>
                <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-white/80">
                    Our vehicles run between {business.from} and {business.to}{' '}
                    in Azad Kashmir. If your town is on the way, ask us about
                    delivery.
                </p>
            </div>

            <div className="relative mt-6 md:-mt-6">
                <svg
                    viewBox="0 0 1200 440"
                    role="img"
                    aria-label={`The road climbing from ${business.from} to ${business.to}`}
                    className="block h-auto w-full max-md:w-[150%] max-md:max-w-none max-md:-translate-x-[16.7%]"
                >
                    <path
                        d="M0 350 L120 300 L230 330 L360 236 L470 286 L600 150 L690 206 L800 84 L880 150 L1000 30 L1090 92 L1200 44 V440 H0Z"
                        fill="#122a5c"
                    />
                    <path
                        d="M0 392 L150 356 L290 344 L420 384 L540 340 L690 226 L820 262 L920 208 L1060 112 L1200 108 V440 H0Z"
                        fill="#183672"
                    />
                    <path
                        ref={road}
                        d={ROAD}
                        fill="none"
                        stroke="#ffffff"
                        strokeOpacity={0.35}
                        strokeWidth={4}
                        strokeDasharray="2 14"
                        strokeLinecap="round"
                    />
                    <motion.path
                        d={ROAD}
                        fill="none"
                        stroke="var(--color-flame)"
                        strokeWidth={7}
                        strokeLinecap="round"
                        style={{ pathLength: still ? 1 : progress }}
                    />
                    <circle cx={40} cy={372} r={10} fill="var(--color-gold)" />
                    <circle
                        cx={1160}
                        cy={100}
                        r={10}
                        fill="var(--color-gold)"
                    />
                    <g ref={van} transform="translate(40 372)">
                        <g transform="translate(-34 -50)">
                            <rect width={46} height={36} rx={4} fill="#fff" />
                            <path d="M48 10h12l10 13v13H48z" fill="#fff" />
                            <path d="M53 14h6l6 9H53z" fill="#12306e" />
                            <rect
                                y={34}
                                width={71}
                                height={6}
                                rx={2}
                                fill="#f67412"
                            />
                            <path
                                d="M10 26c2-10 8-14 16-13l8 7-8 3c-2 6-10 7-16 3z"
                                fill="#12306e"
                            />
                            <path
                                d="M22 13c0-5 3-6 4-3 2-3 5-1 4 3z"
                                fill="#e2321f"
                            />
                            <circle
                                cx={14}
                                cy={41}
                                r={7}
                                fill="#0b1530"
                                stroke="#fff"
                                strokeWidth={3}
                            />
                            <circle
                                cx={57}
                                cy={41}
                                r={7}
                                fill="#0b1530"
                                stroke="#fff"
                                strokeWidth={3}
                            />
                        </g>
                    </g>
                </svg>
                <div className="absolute inset-x-0 bottom-4 flex justify-between px-5 text-xl font-bold sm:px-8 md:bottom-6 md:text-2xl">
                    <span>{business.from}</span>
                    <span>{business.to}</span>
                </div>
            </div>
        </section>
    );
}
