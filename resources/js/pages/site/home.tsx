import { Head } from '@inertiajs/react';
import BirdPicker from '@/components/site/bird-picker';
import { ButtonLink } from '@/components/site/button-link';
import Hero from '@/components/site/hero';
import OrderForm from '@/components/site/order-form';
import OurBusiness from '@/components/site/our-business';
import Reviews from '@/components/site/reviews';
import SupplyLine from '@/components/site/supply-line';
import Title from '@/components/site/title';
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
            <SupplyLine />
            <BirdPicker />
            <OurBusiness />
            <section className="band bg-white">
                <div className="mx-auto grid max-w-7xl gap-5 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1.3fr_1fr]">
                    <div className="relative isolate flex flex-col items-start overflow-hidden rounded-[2.5rem] bg-gold p-8 pb-60 text-ink sm:min-h-[30rem] sm:p-12 sm:pr-[42%]">
                        <img
                            src="/images/farm/house.webp"
                            alt=""
                            width={1000}
                            height={1000}
                            loading="lazy"
                            className="absolute -right-[10%] -bottom-20 -z-10 w-72 rounded-full sm:-right-[16%] sm:-bottom-[18%] sm:w-[62%]"
                        />
                        <Title className="text-[clamp(1.9rem,3.4vw,2.75rem)]">
                            For your business
                        </Title>
                        <p className="mt-4 mb-8 max-w-[34ch] text-lg leading-relaxed">
                            Regular service for chicken shops, restaurants and
                            caterers, at the day’s rate, with a proper record of
                            your account.
                        </p>
                        <ButtonLink href={services.url()} look="navy">
                            Wholesale services
                        </ButtonLink>
                    </div>
                    <div className="relative isolate flex flex-col items-start overflow-hidden rounded-[2.5rem] bg-comb p-8 pb-60 text-white sm:min-h-[30rem] sm:p-12">
                        <img
                            src="/images/birds/breeder.webp"
                            alt=""
                            width={1000}
                            height={1000}
                            loading="lazy"
                            className="absolute -right-[10%] -bottom-20 -z-10 w-72 rounded-full sm:-right-[14%] sm:-bottom-[24%] sm:w-[62%]"
                        />
                        <Title className="text-[clamp(1.9rem,3.4vw,2.75rem)]">
                            For your home
                        </Title>
                        <p className="mt-4 mb-8 max-w-[34ch] text-lg leading-relaxed text-white/90">
                            Buy fresh chicken over the counter at one of our own
                            shops, as much or as little as you need.
                        </p>
                        <ButtonLink href={shops.url()} look="white">
                            Find a shop
                        </ButtonLink>
                    </div>
                </div>
            </section>
            <Reviews />
            <OrderForm />
        </>
    );
}
