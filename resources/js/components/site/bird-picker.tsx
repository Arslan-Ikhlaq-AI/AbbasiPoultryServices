import { lazy, useState } from 'react';
import LazyScene from '@/components/site/lazy-scene';
import { cn } from '@/lib/utils';
import { birds } from '@/site/content';
import type { BirdKind } from '@/site/content';

const BirdScene = lazy(() => import('@/components/site/bird-scene'));

export default function BirdPicker() {
    const [kind, setKind] = useState<BirdKind>('broiler');

    return (
        <section className="mx-auto grid max-w-7xl items-center gap-x-16 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.05fr]">
            <div>
                <h2 className="display text-[clamp(2rem,4.2vw,3.25rem)] text-navy">
                    Three birds, one service
                </h2>
                <p className="mt-4 max-w-[46ch] text-lg text-steel">
                    Choose one to see what it is best for and how it is sold.
                </p>

                <div className="mt-8 border-b border-line">
                    {birds.map((bird) => {
                        const open = bird.kind === kind;

                        return (
                            <div
                                key={bird.kind}
                                className="border-t border-line"
                            >
                                <h3>
                                    <button
                                        type="button"
                                        aria-expanded={open}
                                        aria-controls={`bird-${bird.kind}`}
                                        onClick={() => setKind(bird.kind)}
                                        className="group flex w-full items-baseline justify-between gap-4 py-5 text-left"
                                    >
                                        <span
                                            className={cn(
                                                'display text-3xl transition-colors md:text-4xl',
                                                open
                                                    ? 'text-navy italic'
                                                    : 'text-steel group-hover:text-navy',
                                            )}
                                        >
                                            {bird.name}
                                        </span>
                                        <span className="text-steel">
                                            {bird.line}
                                        </span>
                                    </button>
                                </h3>
                                <div
                                    id={`bird-${bird.kind}`}
                                    inert={!open}
                                    className={cn(
                                        'grid transition-[grid-template-rows,opacity] duration-500 ease-out',
                                        open
                                            ? 'grid-rows-[1fr] opacity-100'
                                            : 'grid-rows-[0fr] opacity-0',
                                    )}
                                >
                                    <div className="overflow-hidden">
                                        <p className="max-w-[44ch] text-lg leading-relaxed">
                                            {bird.text}
                                        </p>
                                        <p className="mt-3 pb-7 font-bold text-[#b84d05]">
                                            {bird.unit}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="relative order-first h-[22rem] lg:order-none lg:h-[36rem]">
                <div className="absolute inset-x-[8%] top-[10%] bottom-[12%] -skew-x-6 rounded-3xl bg-mist" />
                <LazyScene>
                    <BirdScene kind={kind} />
                </LazyScene>
            </div>
        </section>
    );
}
