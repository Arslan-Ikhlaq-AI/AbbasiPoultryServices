import { Head } from '@inertiajs/react';
import {
    BadgeCheck,
    CalendarCheck,
    Check,
    Scale,
    MessageCircle,
    MoonStar,
    NotebookPen,
    PackageCheck,
    Plus,
    Truck,
    Warehouse,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { BirdPhoto } from '@/components/site/bird-photo';
import { buttonClass } from '@/components/site/button-link';
import { Journey } from '@/components/site/journey';
import OrderForm from '@/components/site/order-form';
import PageIntro from '@/components/site/page-intro';
import Title from '@/components/site/title';
import { Dawn, Waves } from '@/components/site/waves';
import { cn } from '@/lib/utils';
import {
    birds,
    payments,
    questions,
    services,
    whatsappUrl,
} from '@/site/content';
import type { BirdKind } from '@/site/content';
import { startOrder } from '@/site/start-order';

const ease = [0.16, 1, 0.3, 1] as const;

/** Things that come up one after the other as their list comes into view. */
const list = {
    initial: 'hidden',
    whileInView: 'shown',
    viewport: { once: true, amount: 0.15 },
    transition: { staggerChildren: 0.1 },
} as const;

const item = {
    hidden: { opacity: 0, y: 40 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
} as const;

const birdLooks: Record<BirdKind, { card: string; line: string }> = {
    broiler: {
        card: 'from-[#fff3e4] to-[#ffd9b0]',
        line: 'border-[#b84d05]/20',
    },
    breeder: {
        card: 'from-[#fff0f1] to-[#ffcfd4]',
        line: 'border-comb/20',
    },
    layer: {
        card: 'from-[#fff8e4] to-[#ffe29a]',
        line: 'border-[#8a5f00]/20',
    },
};

const serviceLooks: Record<
    (typeof services)[number]['kind'],
    { icon: LucideIcon; disc: string }
> = {
    delivery: { icon: Truck, disc: 'from-[#ffb347] to-flame' },
    rate: { icon: Scale, disc: 'from-[#ffe9a8] to-gold' },
    fair: { icon: BadgeCheck, disc: 'from-[#9fe3c1] to-[#3fb587]' },
    warehouse: { icon: Warehouse, disc: 'from-[#b9d0ff] to-[#7fa6f5]' },
    bulk: { icon: MoonStar, disc: 'from-[#ffc6cb] to-[#ff7a85]' },
    account: { icon: NotebookPen, disc: 'from-white to-[#ffe9d2]' },
};

/** The stages an order goes through in the office's own system. */
const journey = [
    {
        icon: CalendarCheck,
        title: 'We check it',
        text: 'Someone in our office reads your order and replies to confirm it.',
    },
    {
        icon: PackageCheck,
        title: 'We collect it',
        text: 'A driver picks up your birds from the farm or our warehouse.',
    },
    {
        icon: Truck,
        title: 'On the way',
        text: 'Our driver brings your order to your door on the day you chose.',
    },
    {
        icon: NotebookPen,
        title: 'Delivered',
        text: 'The amount you received goes on your account, and you can pay.',
    },
];

const message = birds.map(({ example }) => example);

function Birds() {
    return (
        <section className="band level">
            <Dawn />
            <div className="mx-auto max-w-7xl px-5 pt-[calc(var(--curve)+2.5rem)] pb-16 sm:px-8 md:pb-20">
                <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
                    <Title accent="your bird" className="text-navy">
                        Choose
                    </Title>
                    <p className="max-w-[44ch] text-lg leading-relaxed text-steel">
                        Each bird cooks, weighs and sells differently. Here is
                        what to expect from each, and how to order it.
                    </p>
                </div>
                <motion.ul
                    {...list}
                    className="mt-28 grid gap-x-6 gap-y-28 lg:grid-cols-3"
                >
                    {birds.map(
                        ({ kind, name, line, text, unit, goodFor, rate }) => (
                            <motion.li
                                key={kind}
                                id={kind}
                                variants={item}
                                className={cn(
                                    'flex scroll-mt-48 flex-col rounded-[2.5rem] bg-linear-to-b px-7 pb-8 text-center text-navy sm:px-9',
                                    birdLooks[kind].card,
                                )}
                            >
                                <BirdPhoto
                                    kind={kind}
                                    glow
                                    className="mx-auto -mt-20 w-44 p-1.5"
                                />
                                <h3 className="display mt-5 text-4xl">
                                    {name}
                                </h3>
                                <p className="mt-1 text-lg font-semibold text-[#a84300]">
                                    {line}
                                </p>
                                <p className="mx-auto mt-3 max-w-[38ch] text-lg leading-relaxed text-ink">
                                    {text}
                                </p>
                                <dl className="mt-6 mb-7 text-left">
                                    {[
                                        ['Good for', goodFor],
                                        ['You order', unit],
                                        ['The day’s rate', rate],
                                    ].map(([label, value]) => (
                                        <div
                                            key={label}
                                            className={cn(
                                                'flex justify-between gap-6 border-t py-3',
                                                birdLooks[kind].line,
                                            )}
                                        >
                                            <dt className="shrink-0">
                                                {label}
                                            </dt>
                                            <dd className="text-right font-bold text-balance">
                                                {value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                                <a
                                    href="#order"
                                    onClick={(event) =>
                                        startOrder(event, `amount-${kind}`)
                                    }
                                    className={buttonClass('navy', 'mt-auto')}
                                >
                                    Order {name.toLowerCase()}
                                </a>
                            </motion.li>
                        ),
                    )}
                </motion.ul>
            </div>
        </section>
    );
}

function Included() {
    return (
        <section className="band level text-white">
            <Waves
                colors={['fill-flame/45', 'fill-gold/60', 'fill-navy-deep']}
            />
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-[calc(var(--curve)-1px)] bottom-0 -z-20 overflow-hidden bg-navy-deep"
            >
                <div className="aurora mask-[linear-gradient(transparent_20%,#000_45%)]" />
            </div>
            <div className="mx-auto max-w-7xl px-5 pt-[calc(var(--curve)+3rem)] pb-16 sm:px-8 md:pb-24">
                <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
                    <Title glow accent="every order">
                        Included with
                    </Title>
                    <p className="max-w-[44ch] text-lg leading-relaxed text-white/85">
                        You are not only buying birds. This is the service that
                        comes with them, for a small shop and a large kitchen
                        alike.
                    </p>
                </div>
                <motion.ul
                    {...list}
                    className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-3"
                >
                    {services.map(({ kind, title, text }) => {
                        const { icon: Icon, disc } = serviceLooks[kind];

                        return (
                            <motion.li
                                key={kind}
                                variants={item}
                                className="group rounded-[2rem] bg-white/7 p-6 ring-1 ring-white/12 transition-colors duration-500 ring-inset hover:bg-white/12 sm:p-8"
                            >
                                <div className="flex items-center gap-4 sm:block">
                                    <span
                                        aria-hidden="true"
                                        className={cn(
                                            'grid size-14 shrink-0 place-items-center rounded-full bg-linear-to-br text-navy-deep transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-8 motion-reduce:transition-none',
                                            disc,
                                        )}
                                    >
                                        <Icon
                                            strokeWidth={1.75}
                                            className="size-6.5"
                                        />
                                    </span>
                                    <h3 className="text-2xl font-bold sm:mt-6">
                                        {title}
                                    </h3>
                                </div>
                                <p className="mt-2.5 text-lg leading-relaxed text-white/80">
                                    {text}
                                </p>
                            </motion.li>
                        );
                    })}
                </motion.ul>
            </div>
        </section>
    );
}

function Points({ points, tick }: { points: string[]; tick: string }) {
    return (
        <ul className="mt-6 space-y-3">
            {points.map((point) => (
                <li key={point} className="flex gap-3 text-lg font-medium">
                    <span
                        aria-hidden="true"
                        className={cn(
                            'mt-0.5 grid size-6 shrink-0 place-items-center rounded-full',
                            tick,
                        )}
                    >
                        <Check strokeWidth={3} className="size-3.5" />
                    </span>
                    {point}
                </li>
            ))}
        </ul>
    );
}

/** The two ways to send an order, and what happens to it afterwards. */
function Ordering() {
    return (
        <section className="band level">
            <Waves colors={['fill-flame/45', 'fill-gold/60', 'fill-white']} />
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-[calc(var(--curve)-1px)] bottom-0 -z-10 bg-white"
            />
            <div className="mx-auto max-w-7xl px-5 pt-[calc(var(--curve)+2.5rem)] pb-16 sm:px-8 md:pb-20">
                <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
                    <Title accent="to order" className="text-navy">
                        Two easy ways
                    </Title>
                    <p className="max-w-[42ch] text-lg leading-relaxed text-steel">
                        Use the form on this page or send a WhatsApp message.
                        Both reach the same office.
                    </p>
                </div>

                <motion.div
                    {...list}
                    className="mt-10 grid gap-5 lg:grid-cols-2"
                >
                    <motion.article
                        variants={item}
                        className="flex flex-col items-start rounded-[2.5rem] bg-linear-to-br from-[#fff1de] to-[#ffd3a1] p-7 text-ink sm:p-10"
                    >
                        <h3 className="display text-3xl text-navy md:text-4xl">
                            On this page
                        </h3>
                        <p className="mt-3 max-w-[42ch] text-lg leading-relaxed">
                            Fill in the birds, the day and your phone number.
                            There is nothing to sign up for and no password to
                            remember.
                        </p>
                        <Points
                            tick="bg-comb text-white"
                            points={[
                                'Broiler in maunds or kilos, breeder in kilos, layer by the bird',
                                'Delivery today, tomorrow or on any day in the next 90',
                                'An order number as soon as it is sent',
                            ]}
                        />
                        <a
                            href="#order"
                            onClick={(event) =>
                                startOrder(event, 'amount-broiler')
                            }
                            className={buttonClass('navy', 'mt-8 lg:mt-auto')}
                        >
                            Fill in the form
                        </a>
                    </motion.article>

                    <motion.article
                        variants={item}
                        className="flex flex-col items-start rounded-[2.5rem] bg-linear-to-br from-[#e6f8ee] to-[#b5e8cd] p-7 text-ink sm:p-10"
                    >
                        <h3 className="display text-3xl text-navy md:text-4xl">
                            On WhatsApp
                        </h3>
                        <p className="mt-3 max-w-[42ch] text-lg leading-relaxed">
                            Write each bird on its own line, like this. English
                            and Urdu are both fine.
                        </p>
                        <p className="mt-6 ml-auto w-fit rounded-[1.5rem] rounded-tr-md bg-white px-6 py-4 text-lg leading-relaxed font-semibold text-navy shadow-[0_18px_36px_-22px_rgb(15_122_82/0.8)]">
                            {message.map((text) => (
                                <span key={text} className="block">
                                    {text}
                                </span>
                            ))}
                        </p>
                        <p className="mt-6 mb-8 max-w-[44ch] text-lg leading-relaxed">
                            Want it the next day? Add the word{' '}
                            <strong>KAL</strong> or <strong>TOMORROW</strong>.
                        </p>
                        <a
                            href={whatsappUrl(message.join('\n'))}
                            target="_blank"
                            rel="noreferrer"
                            className={buttonClass('navy', 'mt-auto')}
                        >
                            <MessageCircle
                                aria-hidden="true"
                                className="size-5"
                            />
                            Start this message
                        </a>
                    </motion.article>
                </motion.div>

                <h3 className="display mt-16 mb-9 text-3xl text-navy md:mt-20 md:text-center md:text-4xl">
                    Then we take over
                </h3>
                <Journey stops={journey} />
            </div>
        </section>
    );
}

/** How the account works, with a small example beside it. */
function Account() {
    return (
        <section className="band level">
            <Waves colors={['fill-flame/30', 'fill-[#b9d0ff]', 'fill-sky']} />
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-[calc(var(--curve)-1px)] bottom-0 -z-10 bg-linear-to-b from-sky to-white to-90%"
            />
            <div className="mx-auto grid max-w-7xl gap-x-20 gap-y-12 px-5 pt-[calc(var(--curve)+3rem)] pb-16 sm:px-8 md:pb-20 lg:grid-cols-[1.15fr_1fr] lg:items-center">
                <div>
                    <Title accent="always clear" className="text-navy">
                        Your account,
                    </Title>
                    <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-steel md:text-xl md:leading-relaxed">
                        When you buy from us regularly, our office keeps an
                        account in your name. What we deliver is added, what you
                        pay is taken off, and what is left is what you owe.
                    </p>
                    <Points
                        tick="bg-navy text-white"
                        points={[
                            'Only the amount delivered goes on your bill',
                            'Every payment is recorded, even a part of the amount',
                            'Money paid ahead is kept as an advance in your name',
                            'Your past orders and payments are there when you ask',
                        ]}
                    />
                    <h3 className="mt-8 text-lg font-bold text-navy">
                        Ways to pay
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2.5">
                        {payments.map((way) => (
                            <li
                                key={way}
                                className="rounded-full bg-white px-5 py-2.5 font-semibold text-navy shadow-[0_12px_26px_-18px_rgb(10_28_66/0.6)]"
                            >
                                {way}
                            </li>
                        ))}
                    </ul>
                </div>

                <motion.figure
                    initial={{ opacity: 0, y: 60, rotate: 0 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 2 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.1, ease }}
                    className="mx-auto w-full max-w-md rounded-[2.25rem] bg-white p-7 text-navy shadow-[0_40px_80px_-40px_rgb(10_28_66/0.55)] sm:p-9"
                >
                    <figcaption className="flex items-center justify-between gap-4">
                        <span className="text-xl font-bold">Your account</span>
                        <span className="rounded-full bg-butter px-4 py-1.5 text-sm font-bold">
                            Example
                        </span>
                    </figcaption>
                    <dl className="mt-6 text-lg">
                        {[
                            ['Delivered to you', 'Rs 50,000'],
                            ['Paid in cash', '− Rs 20,000'],
                            ['Paid by JazzCash', '− Rs 10,000'],
                        ].map(([label, amount]) => (
                            <div
                                key={label}
                                className="flex justify-between gap-4 border-t border-line py-4"
                            >
                                <dt>{label}</dt>
                                <dd className="font-semibold whitespace-nowrap tabular-nums">
                                    {amount}
                                </dd>
                            </div>
                        ))}
                        <div className="-mx-3 mt-2 flex items-center justify-between gap-4 rounded-full bg-navy px-6 py-4 font-bold text-white">
                            <dt>Left to pay</dt>
                            <dd className="whitespace-nowrap text-gold tabular-nums">
                                Rs 20,000
                            </dd>
                        </div>
                    </dl>
                </motion.figure>
            </div>
        </section>
    );
}

function Questions() {
    return (
        <section className="band level bg-white">
            <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-8 px-5 pt-12 pb-16 sm:px-8 md:pb-24 lg:grid-cols-[0.8fr_1.4fr]">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <Title accent="to know" className="text-navy">
                        Good
                    </Title>
                    <p className="mt-4 max-w-[34ch] text-lg leading-relaxed text-steel">
                        The questions customers ask before their first order.
                    </p>
                    <a
                        href={whatsappUrl(
                            'Assalam o alaikum. I have a question about your services.',
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className={buttonClass('line', 'mt-6')}
                    >
                        <MessageCircle aria-hidden="true" className="size-5" />
                        Ask something else
                    </a>
                </div>
                <div className="border-b border-line">
                    {questions.map(({ q, a }) => (
                        <details
                            key={q}
                            name="questions"
                            className="group border-t border-line"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold text-navy md:text-xl [&::-webkit-details-marker]:hidden">
                                {q}
                                <span
                                    aria-hidden="true"
                                    className="grid size-10 shrink-0 place-items-center rounded-full bg-mist transition-[rotate,background-color,color] duration-300 group-open:rotate-45 group-open:bg-navy group-open:text-white"
                                >
                                    <Plus className="size-5" />
                                </span>
                            </summary>
                            <p className="max-w-[58ch] pb-6 text-lg leading-relaxed text-steel">
                                {a}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function Services() {
    return (
        <>
            <Head title="Services">
                <meta
                    head-key="description"
                    name="description"
                    content="Wholesale broiler, breeder and layer with daily delivery, a clear daily rate, bulk orders for Ramadan and events, and an account in your name. Order online or on WhatsApp."
                />
            </Head>
            <PageIntro
                title="Wholesale poultry"
                accent="services"
                photo="/images/birds/broiler.webp"
            >
                Broiler, breeder and layer, brought to your door on time.
            </PageIntro>
            <Birds />
            <Included />
            <Ordering />
            <Account />
            <Questions />
            <OrderForm />
        </>
    );
}
