import { Head } from '@inertiajs/react';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { BirdPhoto } from '@/components/site/bird-photo';
import { ButtonLink, buttonClass } from '@/components/site/button-link';
import { PhotoBand } from '@/components/site/photo-band';
import { RingPhoto } from '@/components/site/ring-photo';
import Title from '@/components/site/title';
import { Dawn, Waves } from '@/components/site/waves';
import { cn } from '@/lib/utils';
import { services } from '@/routes';
import { birds, cuts, mapUrl, shops, whatsappUrl } from '@/site/content';
import type { Shop } from '@/site/content';
import { orderUrl } from '@/site/links';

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

const outside = { target: '_blank', rel: 'noreferrer' };

const chatUrl = (shop: Shop) =>
    whatsappUrl(
        `Assalam o alaikum. I have a question for ${shop.name[0]}, ${shop.area}.`,
        shop.whatsapp,
    );

function Intro({ shop }: { shop: Shop }) {
    return (
        <section className="band bg-navy-deep text-white">
            <div aria-hidden="true" className="aurora" />
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-28 pb-14 sm:px-8 md:pt-34 md:pb-18 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
                <div>
                    <p className="rise flex items-center gap-2 text-lg font-semibold text-gold">
                        <MapPin aria-hidden="true" className="size-5" />
                        {shop.area}
                    </p>
                    <Title
                        as="h1"
                        glow
                        accent={shop.name[1]}
                        className="mt-3 text-[clamp(2.5rem,5.4vw,4.5rem)]"
                    >
                        {shop.name[0]}
                    </Title>
                    <p
                        className="rise mt-5 max-w-[44ch] text-lg leading-relaxed text-white/85 md:text-xl md:leading-relaxed"
                        style={{ animationDelay: '0.15s' }}
                    >
                        Our own shop, for families and for businesses. Choose
                        your chicken over the counter, or buy wholesale in the
                        same place.
                    </p>
                    <div
                        className="rise mt-8 flex flex-wrap gap-3"
                        style={{ animationDelay: '0.28s' }}
                    >
                        <a
                            href={chatUrl(shop)}
                            {...outside}
                            className={buttonClass()}
                        >
                            <MessageCircle
                                aria-hidden="true"
                                className="size-5"
                            />
                            WhatsApp the shop
                        </a>
                        <a
                            href={mapUrl(shop.address)}
                            {...outside}
                            className={buttonClass('glass')}
                        >
                            <MapPin aria-hidden="true" className="size-5" />
                            Find it on the map
                        </a>
                    </div>
                </div>
                {shop.photo ? (
                    <img
                        src={shop.photo}
                        alt={`${shop.name.join(' ')}, ${shop.area}`}
                        className="settle aspect-[4/3] w-full rounded-[2.5rem] object-cover lg:rounded-l-[14rem]"
                    />
                ) : (
                    <RingPhoto
                        src="/images/cuts/whole.webp"
                        className="relative mx-auto w-60 sm:w-80 lg:w-[min(100%,25rem)]"
                    />
                )}
            </div>
        </section>
    );
}

function Counter() {
    return (
        <section className="band level">
            <Dawn />
            <div className="mx-auto max-w-7xl px-5 pt-[calc(var(--curve)+2.5rem)] pb-14 sm:px-8 md:pb-18">
                <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
                    <Title accent="sell" className="text-navy">
                        What we
                    </Title>
                    <p className="max-w-[42ch] text-lg leading-relaxed text-steel">
                        All kinds of chicken, as much or as little as you need.
                        If you want another cut, ask us at the counter.
                    </p>
                </div>
                <motion.ul
                    {...list}
                    className="mt-10 grid gap-x-6 gap-y-7 md:mt-12 md:grid-cols-5 md:gap-x-4 lg:gap-x-8"
                >
                    {cuts.map(({ name, text, image }) => (
                        <motion.li
                            key={name}
                            variants={item}
                            className="group flex items-center gap-5 md:block md:text-center"
                        >
                            <span className="block aspect-square w-28 shrink-0 rounded-full bg-linear-to-br from-gold via-flame to-comb p-1 shadow-[0_18px_36px_-18px_rgb(217_86_10/0.7)] transition-[scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 motion-reduce:transition-none sm:w-36 md:mx-auto md:w-full md:max-w-52">
                                <img
                                    src={image}
                                    alt=""
                                    width={1000}
                                    height={1000}
                                    loading="lazy"
                                    className="size-full rounded-full border-4 border-white object-cover"
                                />
                            </span>
                            <div>
                                <h3 className="text-xl font-bold text-navy md:mt-5 lg:text-2xl">
                                    {name}
                                </h3>
                                <p className="mt-1.5 leading-snug text-balance text-steel lg:text-lg lg:leading-snug">
                                    {text}
                                </p>
                            </div>
                        </motion.li>
                    ))}
                </motion.ul>
            </div>
        </section>
    );
}

/** The other half of the shop: whole birds in quantity. */
function Wholesale() {
    return (
        <section className="band level text-navy-deep">
            <Waves colors={['fill-comb/35', 'fill-gold/70', 'fill-flame']} />
            {/* It reaches its last colour before the next section's waves, which carry that colour on. */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-[calc(var(--curve)-1px)] bottom-0 -z-10 bg-linear-to-b from-flame to-[#ffb02e] to-80%"
            />
            <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 px-5 pt-[calc(var(--curve)+2.5rem)] pb-14 sm:px-8 md:pb-20 lg:grid-cols-[1fr_1.15fr] lg:items-center">
                <div>
                    <Title
                        accent="in wholesale"
                        className="[&_.accent]:text-current!"
                    >
                        Buy more,
                    </Title>
                    <p className="mt-4 max-w-[44ch] text-lg leading-relaxed font-medium">
                        This shop is a wholesale dealer as well. If you run a
                        chicken shop or a restaurant, or have an event coming,
                        buy broiler, breeder and layer here in quantity, at the
                        day’s rate.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                        <ButtonLink href={orderUrl} look="navy">
                            Place an order
                        </ButtonLink>
                        <ButtonLink href={services.url()} look="white">
                            Wholesale services
                        </ButtonLink>
                    </div>
                </div>
                <motion.ul {...list} className="grid gap-4">
                    {birds.map(({ kind, name, line, unit }, i) => (
                        <motion.li
                            key={kind}
                            variants={item}
                            className={cn(
                                'flex items-center gap-5 rounded-full bg-white/90 p-3 pr-8 shadow-[0_20px_40px_-26px_rgb(10_28_66/0.6)]',
                                i === 1 && 'lg:translate-x-8',
                            )}
                        >
                            <BirdPhoto kind={kind} className="w-20 sm:w-24" />
                            <div className="sm:flex sm:flex-1 sm:items-center sm:justify-between sm:gap-6">
                                <div>
                                    <h3 className="text-xl font-bold sm:text-2xl">
                                        {name}
                                    </h3>
                                    <p className="text-steel">{line}</p>
                                </div>
                                <p className="font-bold text-[#a84300] sm:text-right">
                                    {unit}
                                </p>
                            </div>
                        </motion.li>
                    ))}
                </motion.ul>
            </div>
        </section>
    );
}

function Visit({ shop }: { shop: Shop }) {
    const ways = [
        {
            icon: MapPin,
            label: 'Address',
            value: shop.address,
            href: mapUrl(shop.address),
            color: 'from-[#b9d0ff] to-[#7fa6f5]',
        },
        {
            icon: MessageCircle,
            label: 'WhatsApp',
            value: shop.phone,
            href: chatUrl(shop),
            color: 'from-[#9fe3c1] to-[#3fb587]',
        },
        {
            icon: Phone,
            label: 'Contact number',
            value: shop.phone,
            href: `tel:+${shop.whatsapp}`,
            color: 'from-[#ffb347] to-flame',
        },
        {
            icon: Clock,
            label: 'Opening hours',
            value: shop.hours ?? 'Ask us on WhatsApp before you come',
            href: shop.hours ? undefined : chatUrl(shop),
            color: 'from-[#ffe9a8] to-gold',
        },
    ];

    return (
        <PhotoBand
            src={shop.photo ?? '/images/cuts/slate.webp'}
            waves={['fill-comb/45', 'fill-flame/70', 'fill-[#ffb02e]']}
        >
            <div className="grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
                <div>
                    <Title
                        glow
                        accent="the shop"
                        className="text-[clamp(2.6rem,5.6vw,4.75rem)]"
                    >
                        Come to
                    </Title>
                    <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-white/90 md:text-xl md:leading-relaxed">
                        {shop.directions} Send us a message first if you want a
                        large amount.
                    </p>
                </div>
                <motion.ul {...list} className="border-b border-white/25">
                    {ways.map(({ icon: Icon, label, value, href, color }) => {
                        const Tag = href ? 'a' : 'div';

                        return (
                            <motion.li
                                key={label}
                                variants={item}
                                className="border-t border-white/25"
                            >
                                <Tag
                                    {...(href && { href })}
                                    {...(href?.startsWith('https') && outside)}
                                    className="group flex items-center gap-5 py-5"
                                >
                                    <span
                                        aria-hidden="true"
                                        className={cn(
                                            'grid size-13 shrink-0 place-items-center rounded-full bg-linear-to-br text-navy-deep transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-8 motion-reduce:transition-none',
                                            color,
                                        )}
                                    >
                                        <Icon
                                            strokeWidth={1.75}
                                            className="size-6"
                                        />
                                    </span>
                                    <span>
                                        <span className="block text-white/75">
                                            {label}
                                        </span>
                                        <span className="block text-lg font-bold md:text-xl">
                                            {value}
                                        </span>
                                    </span>
                                </Tag>
                            </motion.li>
                        );
                    })}
                </motion.ul>
            </div>
        </PhotoBand>
    );
}

/** One shop in full: what it sells, its wholesale side and how to reach it. */
export default function ShopPage({ slug }: { slug: string }) {
    const shop = shops.find((one) => one.slug === slug) ?? shops[0];

    return (
        <>
            <Head title={shop.name.join(' ')}>
                <meta
                    head-key="description"
                    name="description"
                    content={`${shop.name.join(' ')}, ${shop.address}. Whole chicken, boneless, breast, leg pieces and wings, and wholesale broiler, breeder and layer.`}
                />
            </Head>
            <Intro shop={shop} />
            <Counter />
            <Wholesale />
            <Visit shop={shop} />
        </>
    );
}
