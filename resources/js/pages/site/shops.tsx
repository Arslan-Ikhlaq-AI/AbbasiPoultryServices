import { Head, usePage } from '@inertiajs/react';
import { Clock, MapPin } from 'lucide-react';
import { ButtonLink } from '@/components/site/button-link';
import PageIntro from '@/components/site/page-intro';
import SampleTag from '@/components/site/sample-tag';
import { contact, services } from '@/routes';
import { shops } from '@/site/content';

const counter = [
    { name: 'Whole chicken', use: 'For curry, karahi or the oven' },
    { name: 'Breast', use: 'For grilling, strips and kababs' },
    { name: 'Drumsticks', use: 'For roasting and frying' },
    { name: 'Wings', use: 'For starters and barbecue' },
];

export default function Shops() {
    const { showSamples } = usePage().props;
    const shown = shops.filter((shop) => showSamples || !shop.sample);

    return (
        <>
            <Head title="Our shops">
                <meta
                    head-key="description"
                    name="description"
                    content="Buy fresh chicken for your home at Abbasi Poultry Services’ own shops: whole chicken, breast, drumsticks and wings."
                />
            </Head>
            <PageIntro title="Fresh chicken at our shops">
                The same service we give businesses, now over the counter for
                your kitchen.
            </PageIntro>

            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
                <h2 className="display text-[clamp(2rem,4.2vw,3.25rem)] text-navy">
                    Where to find us
                </h2>
                {shown.length > 0 ? (
                    <div className="mt-10 grid gap-6 md:grid-cols-2">
                        {shown.map((shop) => (
                            <article
                                key={shop.name}
                                className="rounded-2xl bg-mist p-7 sm:p-9"
                            >
                                <h3 className="flex flex-wrap items-center gap-3 text-2xl font-bold text-navy">
                                    {shop.name}
                                    {shop.sample && <SampleTag />}
                                </h3>
                                <p className="mt-5 flex gap-3 text-lg">
                                    <MapPin
                                        aria-hidden="true"
                                        className="mt-0.5 shrink-0 text-flame"
                                    />
                                    {shop.address}
                                </p>
                                <p className="mt-3 flex gap-3 text-lg">
                                    <Clock
                                        aria-hidden="true"
                                        className="mt-0.5 shrink-0 text-flame"
                                    />
                                    {shop.hours}
                                </p>
                            </article>
                        ))}
                    </div>
                ) : (
                    <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-steel">
                        Contact us and we’ll tell you which shop is nearest to
                        you and when it is open.
                    </p>
                )}
            </section>

            <section className="bg-gold">
                <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 text-ink sm:px-8 md:py-28 lg:grid-cols-[0.8fr_1.4fr]">
                    <h2 className="display text-[clamp(2rem,4.2vw,3.25rem)]">
                        On the counter
                    </h2>
                    <ul className="border-b-2 border-ink/20">
                        {counter.map((item) => (
                            <li
                                key={item.name}
                                className="flex flex-wrap items-baseline justify-between gap-x-6 border-t-2 border-ink/20 py-5"
                            >
                                <span className="text-2xl font-bold">
                                    {item.name}
                                </span>
                                <span className="text-lg">{item.use}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-5 py-20 sm:px-8">
                <p className="max-w-[34ch] text-2xl font-semibold text-balance text-navy">
                    Buying for a restaurant, an event or your own shop?
                    Wholesale will suit you better.
                </p>
                <div className="flex flex-wrap gap-3">
                    <ButtonLink href={services.url()}>
                        Wholesale services
                    </ButtonLink>
                    <ButtonLink href={contact.url()} look="line">
                        Contact us
                    </ButtonLink>
                </div>
            </section>
        </>
    );
}
