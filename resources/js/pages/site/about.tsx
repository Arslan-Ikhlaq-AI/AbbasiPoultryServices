import { Head } from '@inertiajs/react';
import {
    Bird,
    CalendarCheck,
    HandCoins,
    MessageCircle,
    MoonStar,
    Route,
    Scale,
    Sunrise,
    Truck,
    Warehouse,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
    motion,
    useMotionValueEvent,
    useScroll,
    useTransform,
} from 'motion/react';
import type { MotionStyle } from 'motion/react';
import { useRef, useState } from 'react';
import { ButtonLink, buttonClass } from '@/components/site/button-link';
import { Journey } from '@/components/site/journey';
import { LogoMark } from '@/components/site/logo';
import PageIntro from '@/components/site/page-intro';
import { PhotoBand } from '@/components/site/photo-band';
import { PhotoRing } from '@/components/site/photo-ring';
import { StackedCards } from '@/components/site/stacked-cards';
import type { StackedCard } from '@/components/site/stacked-cards';
import Title from '@/components/site/title';
import { Dawn, Waves } from '@/components/site/waves';
import { cn } from '@/lib/utils';
import { contact, services } from '@/routes';
import { whatsappUrl } from '@/site/content';
import { orderUrl, ourShopUrl } from '@/site/links';

const ease = [0.16, 1, 0.3, 1] as const;

/** A working day, from the farm to the customer. The photo beside it changes with each part. */
const day: {
    title: string;
    text: string;
    points: { icon: LucideIcon; text: string }[];
    photo: { src: string; alt: string };
}[] = [
    {
        title: 'We buy it fresh',
        text: 'Our day starts with the farms and vendors. We ask what each of them wants for broiler, breeder and layer, compare their rates, and buy fresh for that day’s orders.',
        points: [
            { icon: Sunrise, text: 'Bought fresh every morning' },
            { icon: Bird, text: 'Broiler, breeder and layer' },
            { icon: Scale, text: 'One clear rate for each kind of bird' },
        ],
        photo: {
            src: '/images/farm/barn.webp',
            alt: 'Chickens in a long, bright poultry house',
        },
    },
    {
        title: 'We keep it ready',
        text: 'We have our own warehouse, so we do not depend on what one farm has on one day. We hold stock there, and when you tell us early, we buy ahead for you.',
        points: [
            { icon: Warehouse, text: 'A warehouse of our own' },
            { icon: CalendarCheck, text: 'Stock held for busy days' },
            { icon: MessageCircle, text: 'Bought ahead when you ask early' },
        ],
        photo: {
            src: '/images/farm/house.webp',
            alt: 'Chickens standing around their feeders',
        },
    },
    {
        title: 'We bring it to you',
        text: 'Every order goes to one of our own drivers, who brings it to your door. Order for today, for tomorrow or for a day you choose, and pay when it arrives.',
        points: [
            { icon: Truck, text: 'Deliveries every day' },
            { icon: Route, text: 'Our own drivers, farm to door' },
            {
                icon: HandCoins,
                text: 'Cash, bank, JazzCash, Easypaisa or cheque',
            },
        ],
        photo: {
            src: '/images/farm/road.webp',
            alt: 'A truck on a road between green hills',
        },
    },
];

const bulk = [
    {
        icon: MessageCircle,
        title: 'Tell us early',
        text: 'Which birds, how much, and the day you need them.',
    },
    {
        icon: HandCoins,
        title: 'We buy ahead',
        text: 'We go to the farms and vendors before the rush begins.',
    },
    {
        icon: Warehouse,
        title: 'We hold it for you',
        text: 'Your stock waits in our own warehouse until the day.',
    },
    {
        icon: Truck,
        title: 'We deliver in bulk',
        text: 'Our drivers bring all of it to you on the day you chose.',
    },
];

const cards: [StackedCard, StackedCard] = [
    {
        title: 'Our own shop',
        text: 'Poultry is not only for businesses. At our own shop, families buy the same fresh chicken over the counter.',
        points: [
            'The same fresh birds that we deliver',
            'As much or as little as you need',
            'Whole, or the pieces you like to cook',
        ],
        image: '/images/birds/broiler.webp',
        button: { href: ourShopUrl, look: 'navy', label: 'Visit our shop' },
        color: 'bg-linear-to-br from-[#ffe9c4] to-[#ffc98f] text-ink',
        tick: 'bg-comb text-white',
    },
    {
        title: 'All written down',
        text: 'When you buy from us regularly, you have an account with us. Nothing is left to memory, so it is easy to settle.',
        points: [
            'Every order and delivery in your name',
            'Every payment recorded as well',
            'Ask at any time what is due',
        ],
        image: '/images/birds/layer.webp',
        button: {
            href: services.url(),
            look: 'solid',
            label: 'Wholesale services',
        },
        color: 'bg-linear-to-br from-[#1b428f] to-navy-deep text-white',
        tick: 'bg-gold text-navy-deep',
    },
];

const regular = [
    {
        title: 'Tell us what you use',
        text: 'The kind of birds, how much you need in a week, and the days that suit you.',
    },
    {
        title: 'We confirm it with you',
        text: 'You hear back from us, and your order goes to one of our own drivers.',
    },
    {
        title: 'It comes to your door',
        text: 'Pay on delivery, or keep an account and ask what is due at any time.',
    },
];

/** The experience behind the business. The large word grows as you scroll to it. */
function Experience() {
    const section = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: section,
        offset: ['start end', 'center center'],
    });
    const grow = useTransform(scrollYProgress, [0, 1], [0.7, 1]);

    return (
        <section ref={section} className="band level text-center">
            <Dawn />
            <LogoMark className="absolute top-1/2 left-1/2 -z-10 w-[min(34rem,90vw)] -translate-1/2 text-navy opacity-[0.05]" />
            <div className="mx-auto max-w-4xl px-5 pt-[calc(var(--curve)+1.5rem)] pb-14 sm:px-8 md:pb-20">
                <h2>
                    <motion.span
                        style={{ '--grow': grow } as MotionStyle}
                        className="block scale-(--grow) text-[clamp(5rem,16vw,12rem)] leading-[0.95] motion-reduce:scale-none!"
                    >
                        {/* The accent sets its own size from the one around it. */}
                        <span className="accent ember-text px-[0.08em] pb-[0.12em]">
                            Decades
                        </span>
                    </motion.span>
                    <span className="display block text-[clamp(1.6rem,3.6vw,2.75rem)] text-navy">
                        of experience in poultry supply
                    </span>
                </h2>
                <motion.p
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.9, ease }}
                    className="mx-auto mt-6 max-w-[50ch] text-lg leading-relaxed text-balance text-steel md:text-xl"
                >
                    We know the farms, the vendors and how the rate moves from
                    day to day. That is how we keep fresh birds coming, on quiet
                    days and busy ones.
                </motion.p>
            </div>
        </section>
    );
}

/** What we do, told in three parts. On a wide screen the photo stays still and changes as you scroll. */
function EveryDay() {
    const parts = useRef<HTMLOListElement>(null);
    const [current, setCurrent] = useState(0);
    const { scrollYProgress } = useScroll({
        target: parts,
        offset: ['start center', 'end center'],
    });

    useMotionValueEvent(scrollYProgress, 'change', (progress) =>
        setCurrent(Math.min(day.length - 1, Math.floor(progress * day.length))),
    );

    return (
        <section className="band level bg-white">
            <div className="mx-auto max-w-7xl px-5 pt-12 pb-12 sm:px-8 md:pt-16">
                <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
                    <Title accent="every day" className="text-navy">
                        What we do
                    </Title>
                    <p className="max-w-[42ch] text-lg leading-relaxed text-steel">
                        We stand between the farm and your kitchen, shop or
                        event, and take care of everything on the way.
                    </p>
                </div>

                <div className="mt-10 lg:mt-0 lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-16">
                    <ol
                        ref={parts}
                        className="grid gap-14 lg:auto-rows-fr lg:gap-0"
                    >
                        {day.map(({ title, text, points, photo }, i) => (
                            <li
                                key={title}
                                className={cn(
                                    'flex flex-col justify-center transition-opacity duration-700 lg:min-h-[78svh] lg:py-6',
                                    i !== current && 'lg:opacity-30',
                                )}
                            >
                                <img
                                    src={photo.src}
                                    alt={photo.alt}
                                    width={1000}
                                    height={1000}
                                    loading="lazy"
                                    className="mb-7 h-60 w-full rounded-[2.5rem] object-cover sm:h-80 lg:hidden"
                                />
                                <h3 className="display text-[clamp(2rem,4.2vw,3.4rem)] text-navy">
                                    {title}
                                </h3>
                                <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-steel md:text-xl md:leading-relaxed">
                                    {text}
                                </p>
                                <ul className="mt-6 space-y-3">
                                    {points.map(
                                        ({ icon: Icon, text: point }) => (
                                            <li
                                                key={point}
                                                className="flex items-center gap-4 text-lg font-semibold text-navy"
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    className="grid size-11 shrink-0 place-items-center rounded-full bg-peach text-[#b84d05]"
                                                >
                                                    <Icon
                                                        strokeWidth={1.75}
                                                        className="size-5.5"
                                                    />
                                                </span>
                                                {point}
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </li>
                        ))}
                    </ol>
                    <div className="hidden lg:block">
                        <div className="sticky top-[11svh] grid h-[78svh] place-items-center">
                            <PhotoRing
                                photos={day.map(({ photo }) => photo)}
                                current={current}
                                progress={scrollYProgress}
                                className="w-[min(100%,32rem,70svh)]"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ShopAndAccount() {
    return (
        <section className="band level bg-white">
            <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 md:pt-14 md:pb-20">
                <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
                    <Title accent="easy to settle" className="text-navy">
                        Easy to buy,
                    </Title>
                    <p className="max-w-[38ch] text-lg leading-relaxed text-steel">
                        Walk in for your family, or keep an account for your
                        business.
                    </p>
                </div>
                <StackedCards cards={cards} className="mt-10" />
            </div>
        </section>
    );
}

function Bulk() {
    return (
        <section className="band level text-navy-deep">
            <Waves colors={['fill-comb/35', 'fill-gold/70', 'fill-flame']} />
            {/* It reaches its last colour before the next section's waves, which carry that colour on. */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-[calc(var(--curve)-1px)] bottom-0 -z-10 bg-linear-to-b from-flame to-[#ffb02e] to-80%"
            />
            <div className="mx-auto max-w-7xl px-5 pt-[calc(var(--curve)+2.5rem)] pb-14 sm:px-8 md:pb-20">
                <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
                    <div>
                        <MoonStar
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="mb-4 size-11"
                        />
                        <Title
                            accent="big events"
                            className="[&_.accent]:text-current!"
                        >
                            Ramadan and
                        </Title>
                    </div>
                    <p className="max-w-[42ch] text-lg leading-relaxed font-medium">
                        When everyone needs poultry at once, we deliver in bulk.
                        Give us a little time, and your order is ready before
                        the rush.
                    </p>
                </div>
                <div className="mt-12">
                    <Journey stops={bulk} warm />
                </div>
            </div>
        </section>
    );
}

/** The way to start, on a wide photo of the poultry house that sinks into the footer. */
function Regular() {
    return (
        <PhotoBand
            src="/video/supply.webp"
            waves={['fill-comb/45', 'fill-flame/70', 'fill-[#ffb02e]']}
        >
            <div className="grid gap-x-20 gap-y-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
                <div>
                    <Title
                        glow
                        accent="regularly?"
                        className="text-[clamp(2.6rem,6vw,5rem)]"
                    >
                        Need poultry
                    </Title>
                    <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-white/90 md:text-xl md:leading-relaxed">
                        If you run a chicken shop, a restaurant or a catering
                        business, let us take the daily buying off your hands.
                        Tell us once what you need, and we keep it coming.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <ButtonLink href={orderUrl}>Place an order</ButtonLink>
                        <a
                            href={whatsappUrl(
                                'Assalam o alaikum. I need poultry regularly.',
                            )}
                            target="_blank"
                            rel="noreferrer"
                            className={buttonClass('glass')}
                        >
                            <MessageCircle
                                aria-hidden="true"
                                className="size-5"
                            />
                            Ask on WhatsApp
                        </a>
                        <ButtonLink href={contact.url()} look="glass">
                            Contact us
                        </ButtonLink>
                    </div>
                </div>

                <motion.ol
                    initial="hidden"
                    whileInView="shown"
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ staggerChildren: 0.18 }}
                >
                    {regular.map(({ title, text }, i) => (
                        <motion.li
                            key={title}
                            variants={{
                                hidden: { opacity: 0, x: 40 },
                                shown: {
                                    opacity: 1,
                                    x: 0,
                                    transition: { duration: 0.9, ease },
                                },
                            }}
                            className="flex gap-6 border-t border-white/25 py-6 first:border-t-0 sm:gap-8"
                        >
                            <span
                                aria-hidden="true"
                                className="w-10 shrink-0 text-5xl leading-none sm:w-12 sm:text-6xl"
                            >
                                <span className="accent glow-text pr-[0.1em]">
                                    {i + 1}
                                </span>
                            </span>
                            <div>
                                <h3 className="text-xl font-bold md:text-2xl">
                                    {title}
                                </h3>
                                <p className="mt-1.5 max-w-[40ch] text-lg leading-relaxed text-white/85">
                                    {text}
                                </p>
                            </div>
                        </motion.li>
                    ))}
                </motion.ol>
            </div>
        </PhotoBand>
    );
}

export default function About() {
    return (
        <>
            <Head title="About us">
                <meta
                    head-key="description"
                    name="description"
                    content="Abbasi Poultry Services has decades of experience in poultry supply. We buy fresh from farms and vendors and deliver every day, with bulk orders for Ramadan and events."
                />
            </Head>
            <PageIntro
                title="From the farm"
                accent="to your door"
                photo="/images/birds/breeder.webp"
            >
                Fresh poultry, bought from farms and vendors and delivered every
                day.
            </PageIntro>
            <Experience />
            <EveryDay />
            <ShopAndAccount />
            <Bulk />
            <Regular />
        </>
    );
}
