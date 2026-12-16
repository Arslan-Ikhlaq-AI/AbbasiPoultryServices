import { Head } from '@inertiajs/react';
import { motion } from 'motion/react';
import OrderForm from '@/components/site/order-form';
import PageIntro from '@/components/site/page-intro';
import Title from '@/components/site/title';
import { birds, payments, questions, services, steps } from '@/site/content';

export default function Services() {
    return (
        <>
            <Head title="Services">
                <meta
                    head-key="description"
                    name="description"
                    content="Wholesale broiler, breeder and layer services with daily delivery, a clear daily rate, Ramadan and bulk orders, and customer accounts."
                />
            </Head>
            <PageIntro title="Wholesale poultry services">
                Three kinds of bird, and everything needed to get them to your
                door on time.
            </PageIntro>

            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
                <Title accent="services" className="text-navy">
                    Our
                </Title>
                <div className="mt-10 border-b border-line">
                    {birds.map((bird) => (
                        <div
                            key={bird.kind}
                            id={bird.kind}
                            className="grid scroll-mt-24 gap-x-10 gap-y-2 border-t border-line py-8 md:grid-cols-[1fr_1.7fr_1fr] md:items-baseline"
                        >
                            <h3 className="display text-3xl text-navy md:text-4xl">
                                {bird.name}
                            </h3>
                            <p className="max-w-[48ch] text-lg leading-relaxed">
                                {bird.text}
                            </p>
                            <p className="font-bold text-[#b84d05] md:text-right">
                                {bird.unit}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="band bg-navy-deep text-white">
                <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.8fr_1.4fr]">
                    <Title glow accent="with it">
                        What comes
                    </Title>
                    <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
                        {services.map((service) => (
                            <div key={service.title}>
                                <h3 className="text-xl font-bold text-gold">
                                    {service.title}
                                </h3>
                                <p className="mt-2 leading-relaxed text-white/80">
                                    {service.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
                <Title accent="works" className="text-navy">
                    How an order
                </Title>
                <div className="relative mt-12">
                    <motion.div
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 1 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-5 right-0 left-0 hidden h-1 origin-left rounded-full bg-flame md:block"
                    />
                    <ol className="grid gap-10 md:grid-cols-3">
                        {steps.map((step, i) => (
                            <li key={step.title} className="relative">
                                <span className="grid size-11 place-items-center rounded-full bg-navy text-lg font-bold text-white ring-8 ring-white">
                                    {i + 1}
                                </span>
                                <h3 className="mt-5 text-xl font-bold text-navy">
                                    {step.title}
                                </h3>
                                <p className="mt-2 max-w-[34ch] leading-relaxed text-steel">
                                    {step.text}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
                <p className="mt-12 text-lg">
                    <span className="font-bold text-navy">Ways to pay:</span>{' '}
                    {payments.join(', ')}
                </p>
            </section>

            <OrderForm />

            <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.8fr_1.4fr]">
                <Title className="text-navy">Questions</Title>
                <div className="border-b border-line">
                    {questions.map((item) => (
                        <details
                            key={item.q}
                            className="group border-t border-line"
                        >
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                                {item.q}
                                <span
                                    aria-hidden="true"
                                    className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-2xl leading-none text-navy transition-[rotate,background-color,color] duration-300 group-open:rotate-45 group-open:bg-navy group-open:text-white"
                                >
                                    +
                                </span>
                            </summary>
                            <p className="max-w-[56ch] pb-6 leading-relaxed text-steel">
                                {item.a}
                            </p>
                        </details>
                    ))}
                </div>
            </section>
        </>
    );
}
