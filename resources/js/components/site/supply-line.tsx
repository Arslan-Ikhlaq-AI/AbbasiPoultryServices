import { Bird, Route, Store, Warehouse } from 'lucide-react';
import { Journey } from '@/components/site/journey';
import Title from '@/components/site/title';
import { Waves } from '@/components/site/waves';
import { business } from '@/site/content';

const stops = [
    {
        icon: Bird,
        title: 'At the farm',
        text: 'We compare farms every morning, then buy fresh.',
    },
    {
        icon: Warehouse,
        title: 'Our warehouse',
        text: 'We buy ahead and hold stock for when you need it.',
    },
    {
        icon: Route,
        title: 'On the road',
        text: `Our own drivers carry it from ${business.from} to ${business.to}.`,
    },
    {
        icon: Store,
        title: 'At your door',
        text: 'Brought to your business, or sold fresh at our own shop.',
    },
];

/** The way a bird travels from the farm to the customer: four stops on one line, with a light running along it. */
export default function SupplyLine() {
    return (
        <section className="band dawn">
            <Waves />
            <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-[calc(var(--curve)+2.5rem)] pb-14 sm:px-8 md:pt-[calc(var(--curve)+3rem)] md:pb-18 xl:grid-cols-[17rem_1fr] xl:items-center xl:gap-12">
                <Title
                    accent="done by us"
                    className="text-[clamp(2rem,3.6vw,3rem)] text-navy"
                >
                    Every step,
                </Title>

                <Journey stops={stops} />
            </div>
        </section>
    );
}
