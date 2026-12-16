import { Head } from '@inertiajs/react';
import BirdPicker from '@/components/site/bird-picker';
import { ButtonLink } from '@/components/site/button-link';
import Hero from '@/components/site/hero';
import OrderForm from '@/components/site/order-form';
import Reviews from '@/components/site/reviews';
import RouteLine from '@/components/site/route-line';
import { services, shops } from '@/routes';

export default function Home() {
    return (
        <>
            <Head title="Wholesale chicken, Rawalpindi to Bagh">
                <meta
                    head-key="description"
                    name="description"
                    content="Broiler, breeder and layer chicken delivered in wholesale quantities from Rawalpindi to Bagh, and fresh chicken at our own shops."
                />
            </Head>
            <Hero />
            <BirdPicker />
            <RouteLine />
            <section className="grid md:grid-cols-2">
                <div className="bg-gold py-16 md:py-24">
                    <div className="px-5 sm:px-8 md:ml-auto md:max-w-160">
                        <h2 className="display text-[clamp(1.9rem,3.4vw,2.75rem)] text-ink">
                            For your business
                        </h2>
                        <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink">
                            Regular service for chicken shops, restaurants and
                            caterers, at the day’s rate, with a proper record of
                            your account.
                        </p>
                        <ButtonLink
                            href={services.url()}
                            className="mt-7 bg-navy text-white hover:bg-navy-deep"
                        >
                            Wholesale services
                        </ButtonLink>
                    </div>
                </div>
                <div className="bg-flame px-5 py-16 sm:px-8 md:py-24 lg:pl-16">
                    <h2 className="display text-[clamp(1.9rem,3.4vw,2.75rem)] text-ink">
                        For your home
                    </h2>
                    <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink">
                        Buy fresh chicken over the counter at one of our own
                        shops, as much or as little as you need.
                    </p>
                    <ButtonLink
                        href={shops.url()}
                        className="mt-7 bg-navy text-white hover:bg-navy-deep"
                    >
                        Find a shop
                    </ButtonLink>
                </div>
            </section>
            <Reviews />
            <OrderForm />
        </>
    );
}
