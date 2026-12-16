import { lazy } from 'react';
import { ButtonLink } from '@/components/site/button-link';
import LazyScene from '@/components/site/lazy-scene';
import { orderUrl } from '@/layouts/site-layout';
import { services } from '@/routes';

const HeroScene = lazy(() => import('@/components/site/hero-scene'));

export default function Hero() {
    return (
        <section className="hero-sky relative isolate h-[max(100svh,44rem)] overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <LazyScene
                    fallback={
                        <img
                            src="/images/logo.png"
                            alt=""
                            className="absolute right-[6%] bottom-[8%] w-[min(80%,34rem)]"
                        />
                    }
                >
                    <HeroScene />
                </LazyScene>
            </div>

            <div className="mx-auto max-w-7xl px-5 pt-[clamp(7rem,17svh,11rem)] sm:px-8">
                <h1 className="display rise text-[clamp(1.4rem,7.5vw,5.5rem)] text-navy italic">
                    Fresh chicken,
                    <br />
                    Rawalpindi to Bagh.
                </h1>
                <p
                    className="rise mt-5 max-w-[40ch] text-lg leading-relaxed text-ink md:text-xl"
                    style={{ animationDelay: '0.12s' }}
                >
                    We deliver broiler, breeder and layer in wholesale
                    quantities, and sell fresh chicken at our own shops.
                </p>
                <div
                    className="rise mt-7 flex flex-wrap gap-3"
                    style={{ animationDelay: '0.24s' }}
                >
                    <ButtonLink href={orderUrl}>Place an order</ButtonLink>
                    <ButtonLink href={services.url()} look="line">
                        See our services
                    </ButtonLink>
                </div>
            </div>
        </section>
    );
}
