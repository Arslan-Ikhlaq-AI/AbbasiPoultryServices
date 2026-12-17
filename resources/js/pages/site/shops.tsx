import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ButtonLink, buttonClass } from '@/components/site/button-link';
import PageIntro from '@/components/site/page-intro';
import { PhotoBand } from '@/components/site/photo-band';
import Title from '@/components/site/title';
import { Dawn } from '@/components/site/waves';
import { contact, services } from '@/routes';
import { show } from '@/routes/shops';
import { shops } from '@/site/content';
import type { Shop } from '@/site/content';

/** One shop. The whole card opens the shop's own page. */
function ShopCard({ shop }: { shop: Shop }) {
    const card = useRef<HTMLLIElement>(null);
    const { scrollYProgress } = useScroll({
        target: card,
        offset: ['start end', 'end start'],
    });
    const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

    return (
        <motion.li
            ref={card}
            initial={{ opacity: 0, y: 56 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
            <Link
                href={show.url(shop.slug)}
                aria-label={`See ${shop.name.join(' ')}, ${shop.area}`}
                className="group grid overflow-hidden rounded-[2.5rem] bg-linear-to-br from-[#1b428f] to-navy-deep text-white shadow-[0_30px_60px_-34px_rgb(10_28_66/0.7)] lg:min-h-[28rem] lg:grid-cols-[1.1fr_1fr]"
            >
                <div className="flex flex-col items-start justify-center p-7 sm:p-10 lg:pl-14">
                    <h3 className="display text-[clamp(1.9rem,3.6vw,3rem)]">
                        {shop.name[0]}{' '}
                        <span className="accent glow-text block">
                            {shop.name[1]}
                        </span>
                    </h3>
                    <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-white/85">
                        Whole chicken, boneless, breast, leg pieces and wings
                        over the counter, and wholesale for businesses.
                    </p>
                    <ul className="mt-6 space-y-3 font-medium">
                        {[
                            { icon: MapPin, text: shop.address },
                            { icon: MessageCircle, text: shop.phone },
                        ].map(({ icon: Icon, text }) => (
                            <li key={text} className="flex items-center gap-4">
                                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold text-navy-deep">
                                    <Icon
                                        aria-hidden="true"
                                        strokeWidth={1.9}
                                        className="size-5"
                                    />
                                </span>
                                {text}
                            </li>
                        ))}
                    </ul>
                    <span className={buttonClass('solid', 'mt-8 pr-2')}>
                        See the shop
                        <span className="grid size-10 place-items-center rounded-full bg-navy-deep text-white">
                            <ArrowUpRight
                                aria-hidden="true"
                                className="size-5 transition-transform duration-300 group-hover:rotate-45"
                            />
                        </span>
                    </span>
                </div>
                <div className="relative order-first h-56 overflow-hidden rounded-b-[2.5rem] sm:h-80 lg:order-none lg:h-auto lg:rounded-l-[16rem] lg:rounded-r-none">
                    <motion.img
                        src={shop.photo ?? '/images/cuts/whole.webp'}
                        alt=""
                        width={1000}
                        height={1000}
                        loading="lazy"
                        style={{ y }}
                        className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover motion-reduce:transform-none!"
                    />
                </div>
            </Link>
        </motion.li>
    );
}

export default function Shops() {
    return (
        <>
            <Head title="Our shops">
                <meta
                    head-key="description"
                    name="description"
                    content="Abbasi Chicken Shop and Wholesale Dealer in Mallot, Bagh, Azad Kashmir: whole chicken, boneless, breast, leg pieces and wings, over the counter and in wholesale."
                />
            </Head>
            <PageIntro
                title="Fresh chicken,"
                accent="over the counter"
                photo="/images/cuts/breast.webp"
            >
                Cut the way you cook. Buy a little for tonight, or a lot for
                your business.
            </PageIntro>

            <section className="band level">
                <Dawn />
                <div className="mx-auto max-w-7xl px-5 pt-[calc(var(--curve)+2.5rem)] pb-16 sm:px-8 md:pb-20">
                    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
                        <Title accent="see us" className="text-navy">
                            Come and
                        </Title>
                        <p className="max-w-[38ch] text-lg leading-relaxed text-steel">
                            Open the shop to see what we sell, where it is and
                            how to reach us.
                        </p>
                    </div>
                    <ul className="mt-10 grid gap-6">
                        {shops.map((shop) => (
                            <ShopCard key={shop.slug} shop={shop} />
                        ))}
                    </ul>
                </div>
            </section>

            <PhotoBand
                src="/video/supply.webp"
                waves={['fill-flame/45', 'fill-gold/60', 'fill-white']}
            >
                <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8">
                    <div>
                        <Title glow accent="your business?">
                            Buying for
                        </Title>
                        <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-white/90 md:text-xl md:leading-relaxed">
                            For a restaurant, an event or a shop of your own, we
                            supply wholesale and deliver it to your door.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <ButtonLink href={services.url()}>
                            Wholesale services
                        </ButtonLink>
                        <ButtonLink href={contact.url()} look="glass">
                            Contact us
                        </ButtonLink>
                    </div>
                </div>
            </PhotoBand>
        </>
    );
}
