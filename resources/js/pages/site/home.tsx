import { Head } from '@inertiajs/react';
import BirdPicker from '@/components/site/bird-picker';
import Customers from '@/components/site/customers';
import Hero from '@/components/site/hero';
import OrderForm from '@/components/site/order-form';
import OurBusiness from '@/components/site/our-business';
import Reviews from '@/components/site/reviews';
import SupplyLine from '@/components/site/supply-line';

export default function Home() {
    return (
        <>
            <Head title="Wholesale chicken, Rawalpindi to Bagh">
                <meta
                    head-key="description"
                    name="description"
                    content="Broiler, breeder and layer chicken delivered in wholesale quantities from Rawalpindi to Bagh, and fresh chicken at our own shop."
                />
            </Head>
            <Hero />
            <SupplyLine />
            <BirdPicker />
            <OurBusiness />
            <Customers />
            <Reviews />
            <OrderForm />
        </>
    );
}
