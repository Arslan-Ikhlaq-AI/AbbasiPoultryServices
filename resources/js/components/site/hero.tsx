import { BirdPhoto } from '@/components/site/bird-photo';
import { ButtonLink } from '@/components/site/button-link';
import HeroFilm from '@/components/site/hero-film';
import Title from '@/components/site/title';
import { cn } from '@/lib/utils';
import { services } from '@/routes';
import { birds } from '@/site/content';
import { orderUrl } from '@/site/links';
import { startOrder } from '@/site/start-order';

/** A little smaller on a phone, so both buttons fit on one line. */
const phone =
    'max-sm:h-12 max-sm:px-4 max-sm:text-[0.9rem] max-sm:[&>span]:size-9';

/** The line under each bird's name, in a light tint of its own colour. */
const tints = {
    broiler: 'text-[#ffcfa3]',
    breeder: 'text-[#ffc6cb]',
    layer: 'text-[#ffe3a0]',
};

/** The three birds at the foot of the film: a round photo each, with the name and what it is under it. */
function Birds() {
    return (
        <nav aria-label="Choose a bird to order" className="mt-8 px-5">
            <ul className="mx-auto grid max-w-2xl grid-cols-3 gap-3 sm:gap-8">
                {birds.map((bird, i) => (
                    <li
                        key={bird.kind}
                        className="rise"
                        style={{ animationDelay: `${0.55 + i * 0.1}s` }}
                    >
                        <a
                            href="#order"
                            onClick={(event) =>
                                startOrder(event, `amount-${bird.kind}`)
                            }
                            className="group block rounded-2xl"
                        >
                            <BirdPhoto
                                kind={bird.kind}
                                glow
                                className="mx-auto w-[min(94%,clamp(5.5rem,14.5svh,9rem))] p-1 transition-[scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 motion-reduce:transition-none sm:p-1.5"
                            />
                            <span className="mt-3 block text-lg leading-tight font-bold sm:text-xl">
                                <span className="sr-only">Order </span>
                                {bird.name}
                            </span>
                            <span
                                className={cn(
                                    'mt-1 block text-sm leading-snug font-medium text-balance sm:text-base',
                                    tints[bird.kind],
                                )}
                            >
                                {bird.line}
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default function Hero() {
    return (
        <section className="band hero flex flex-col text-center text-white">
            <div className="absolute inset-0 -z-10">
                <HeroFilm />
                <div className="hero-shade absolute inset-0" />
            </div>

            <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pt-[clamp(7.5rem,43svh-10.4rem,15rem)] sm:px-8">
                <Title
                    as="h1"
                    glow
                    accent="supplied daily."
                    className="max-w-[8.6em] text-[min(11vw,3rem)] sm:text-[clamp(3rem,min(6vw,9.8svh),5.25rem)]"
                >
                    Fresh chicken,
                </Title>
                <p
                    className="rise mt-5 max-w-[46ch] text-[1.05rem] leading-relaxed text-balance text-white/90 sm:text-lg lg:leading-relaxed"
                    style={{ animationDelay: '0.3s' }}
                >
                    Wholesale broiler, breeder and layer, bought from the farm
                    every morning and brought to your door by our own drivers.
                </p>
                <div
                    className="rise mt-6 flex flex-wrap justify-center gap-2 sm:mt-7 sm:gap-3"
                    style={{ animationDelay: '0.42s' }}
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

            <Birds />
        </section>
    );
}
