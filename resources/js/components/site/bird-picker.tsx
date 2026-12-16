import { useState } from 'react';
import { birdColors } from '@/components/site/bird-colors';
import { cn } from '@/lib/utils';
import { birds } from '@/site/content';
import type { BirdKind } from '@/site/content';
import Title from '@/components/site/title';

export default function BirdPicker() {
    const [kind, setKind] = useState<BirdKind>('broiler');

    return (
        <section
            className={cn(
                'band transition-colors duration-700',
                birdColors[kind].tint,
            )}
        >
            <div className="mx-auto grid max-w-7xl items-center gap-x-20 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.05fr]">
                <div>
                    <Title accent="one service" className="text-navy">
                        Three birds,
                    </Title>
                    <p className="mt-4 max-w-[46ch] text-lg text-ink/80">
                        Choose one to see what it is best for and how it is
                        sold.
                    </p>

                    <div className="mt-8 space-y-3">
                        {birds.map((bird) => {
                            const open = bird.kind === kind;

                            return (
                                <div
                                    key={bird.kind}
                                    className={cn(
                                        'rounded-[2.25rem] transition-colors duration-500',
                                        open
                                            ? birdColors[bird.kind].solid
                                            : 'bg-white/70 text-navy hover:bg-white',
                                    )}
                                >
                                    <h3>
                                        <button
                                            type="button"
                                            aria-expanded={open}
                                            aria-controls={`bird-${bird.kind}`}
                                            onClick={() => setKind(bird.kind)}
                                            className="flex w-full items-center justify-between gap-4 rounded-[2.25rem] px-7 py-5 text-left"
                                        >
                                            <span className="display text-2xl md:text-3xl">
                                                {bird.name}
                                            </span>
                                            <span
                                                className={cn(
                                                    'transition-colors duration-500',
                                                    !open && 'text-steel',
                                                )}
                                            >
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
                                            <p className="max-w-[44ch] px-7 text-lg leading-relaxed">
                                                {bird.text}
                                            </p>
                                            <p
                                                className={cn(
                                                    'mt-3 px-7 pb-7 font-bold',
                                                    birdColors[bird.kind].note,
                                                )}
                                            >
                                                {bird.unit}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="relative order-first mx-auto mb-12 w-full max-w-80 lg:order-none lg:mb-0 lg:max-w-none">
                    {/* A disc in the bird's own colour, showing behind the picture. */}
                    <div
                        aria-hidden="true"
                        className={cn(
                            'absolute inset-0 translate-x-[5%] translate-y-[5%] rounded-full transition-colors duration-700',
                            birdColors[kind].solid,
                        )}
                    />
                    <div className="relative aspect-square overflow-hidden rounded-full bg-white">
                        {birds.map((bird) => (
                            <img
                                key={bird.kind}
                                src={`/images/birds/${bird.kind}.webp`}
                                alt={bird.kind === kind ? bird.name : ''}
                                width={1000}
                                height={1000}
                                loading="lazy"
                                className={cn(
                                    'absolute inset-0 size-full object-cover transition-[opacity,scale] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                                    bird.kind === kind
                                        ? 'opacity-100'
                                        : 'scale-110 opacity-0',
                                )}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
