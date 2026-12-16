import { Head } from '@inertiajs/react';
import { ButtonLink } from '@/components/site/button-link';
import { LogoMark } from '@/components/site/logo';
import OurBusiness from '@/components/site/our-business';
import PageIntro from '@/components/site/page-intro';
import { contact } from '@/routes';
import { business } from '@/site/content';

const points = [
    {
        title: 'We buy every day',
        text: 'Each morning we compare what farms and vendors are asking, then buy for the day’s orders.',
    },
    {
        title: 'We drive it ourselves',
        text: 'The people who collect from the farm and deliver to you work for us.',
    },
    {
        title: 'We write it all down',
        text: 'Orders, deliveries and payments are recorded, so accounts are easy to settle.',
    },
];

export default function About() {
    return (
        <>
            <Head title="About us">
                <meta
                    head-key="description"
                    name="description"
                    content="Abbasi Poultry Services buys poultry daily from farms and vendors and delivers it with its own drivers between Rawalpindi and Bagh."
                />
            </Head>
            <PageIntro title="From the farm to your door">
                Abbasi Poultry Services is a wholesale poultry business with its
                own vehicles, its own warehouse and its own shops.
            </PageIntro>

            <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
                <LogoMark
                    label={`${business.name} logo: a navy rooster whose tail is three streaks`}
                    className="mx-auto w-full max-w-[16rem] text-navy lg:max-w-sm"
                />
                <div className="border-b border-line">
                    {points.map((point) => (
                        <div
                            key={point.title}
                            className="border-t border-line py-7"
                        >
                            <h2 className="text-2xl font-bold text-navy">
                                {point.title}
                            </h2>
                            <p className="mt-2 max-w-[50ch] text-lg leading-relaxed text-steel">
                                {point.text}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <OurBusiness />

            <section className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-5 py-20 sm:px-8">
                <p className="max-w-[30ch] text-2xl font-semibold text-balance text-navy md:text-3xl">
                    Looking for a regular poultry service? Tell us what you use
                    in a week.
                </p>
                <ButtonLink href={contact.url()}>Contact us</ButtonLink>
            </section>
        </>
    );
}
