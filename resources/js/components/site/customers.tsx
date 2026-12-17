import { StackedCards } from '@/components/site/stacked-cards';
import type { StackedCard } from '@/components/site/stacked-cards';
import Title from '@/components/site/title';
import { services } from '@/routes';
import { ourShopUrl } from '@/site/links';

const cards: [StackedCard, StackedCard] = [
    {
        title: 'For your business',
        text: 'Regular service for chicken shops, restaurants and caterers, at the day’s rate, with a proper record of your account.',
        points: [
            'Delivered every day by our own drivers',
            'One clear rate for each kind of bird',
            'Stock held for Ramadan and busy days',
            'Every delivery and payment written down',
        ],
        image: '/images/farm/house.webp',
        button: {
            href: services.url(),
            look: 'solid',
            label: 'Wholesale services',
        },
        color: 'bg-linear-to-br from-[#1b428f] to-navy-deep text-white',
        tick: 'bg-gold text-navy-deep',
    },
    {
        title: 'For your home',
        text: 'Buy fresh chicken over the counter at our own shop, as much or as little as you need.',
        points: [
            'Whole chicken for curry, karahi or the oven',
            'Breast for grilling, strips and kababs',
            'Drumsticks for roasting and frying',
            'Wings for starters and barbecue',
        ],
        image: '/images/birds/breeder.webp',
        button: { href: ourShopUrl, look: 'navy', label: 'See our shop' },
        color: 'bg-linear-to-br from-[#ffe9c4] to-[#ffc98f] text-ink',
        tick: 'bg-comb text-white',
    },
];

/** Who buys from us. */
export default function Customers() {
    return (
        <section className="band bg-white">
            <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
                <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
                    <Title accent="or small" className="text-navy">
                        Big orders
                    </Title>
                    <p className="max-w-[38ch] text-lg leading-relaxed text-steel">
                        Wholesale for shops and kitchens, and fresh chicken over
                        the counter for your family.
                    </p>
                </div>
                <StackedCards cards={cards} className="mt-10" />
            </div>
        </section>
    );
}
