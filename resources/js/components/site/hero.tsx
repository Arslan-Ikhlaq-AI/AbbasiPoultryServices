import type { MouseEvent } from 'react';
import { birdColors } from '@/components/site/bird-colors';
import { ButtonLink } from '@/components/site/button-link';
import HeroFilm from '@/components/site/hero-film';
import Title from '@/components/site/title';
import { cn } from '@/lib/utils';
import { services } from '@/routes';
import { birds, business } from '@/site/content';
import { orderUrl } from '@/site/links';

/** Takes the customer down to the order form, with the cursor already in that bird's box. */
function startOrder(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const box = document.getElementById(id);

    if (!box) {
        return;
    }

    event.preventDefault();
    box.scrollIntoView({
        block: 'center',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
    });
    box.focus({ preventScroll: true });
}

/** A little smaller on a phone, so both buttons fit on one line. */
const phone =
    'max-sm:h-12 max-sm:px-4 max-sm:text-[0.9rem] max-sm:[&>span]:size-9';

export default function Hero() {
    return (
        <section className="band flex min-h-[max(100svh,42rem)] flex-col justify-end bg-navy-deep text-white">
            <div className="absolute inset-0 -z-10">
                <HeroFilm />
                <div className="hero-shade absolute inset-0" />
            </div>

            <div className="mx-auto flex w-full max-w-7xl flex-col gap-x-12 gap-y-7 px-5 pt-40 pb-8 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:pb-12">
                <div>
                    <Title
                        as="h1"
                        glow
                        accent="supplied daily."
                        className="max-w-[8.6em] text-[min(11.4vw,2.75rem)] sm:text-[clamp(2.75rem,min(6.3vw,13svh),6rem)]"
                    >
                        Fresh chicken,
                    </Title>
                    <p
                        className="rise mt-6 max-w-[44ch] text-lg leading-relaxed text-white/90 md:text-xl"
                        style={{ animationDelay: '0.35s' }}
                    >
                        Wholesale broiler, breeder and layer, brought from the
                        farm to shops and kitchens from {business.from} to{' '}
                        {business.to}.
                    </p>
                    <div
                        className="rise mt-7 flex flex-wrap gap-2 sm:gap-3"
                        style={{ animationDelay: '0.5s' }}
                    >
                        <ButtonLink href={orderUrl} className={phone}>
                            Place an order
                        </ButtonLink>
                        <ButtonLink
                            href={services.url()}
                            look="glass"
                            className={phone}
                        >
                            See our services
                        </ButtonLink>
                    </div>
                </div>

                <div
                    className="rise shrink-0 self-start rounded-[2.5rem] bg-navy-deep/45 p-4 ring-1 ring-white/25 backdrop-blur-lg ring-inset sm:p-7 lg:self-auto"
                    style={{ animationDelay: '0.65s' }}
                >
                    <h2 className="text-lg font-bold">
                        What do you need today?
                    </h2>
                    <ul className="mt-3.5 flex gap-4 sm:mt-5 sm:gap-6">
                        {birds.map((bird) => (
                            <li key={bird.kind}>
                                <a
                                    href="#order"
                                    onClick={(event) =>
                                        startOrder(event, `amount-${bird.kind}`)
                                    }
                                    className="group block rounded-[2rem] text-center font-bold"
                                >
                                    <img
                                        src={`/images/birds/${bird.kind}.webp`}
                                        alt=""
                                        width={1000}
                                        height={1000}
                                        className={cn(
                                            'size-18 rounded-full object-cover ring-4 transition-[scale,box-shadow] duration-300 group-hover:scale-105 group-hover:ring-8 sm:size-24',
                                            birdColors[bird.kind].ring,
                                        )}
                                    />
                                    <span className="mt-2 block sm:mt-3">
                                        {bird.name}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
