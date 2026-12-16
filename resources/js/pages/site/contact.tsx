import { Form, Head, usePage } from '@inertiajs/react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { buttonClass } from '@/components/site/button-link';
import PageIntro from '@/components/site/page-intro';
import SampleTag from '@/components/site/sample-tag';
import { store } from '@/routes/contact';
import { business, whatsappUrl } from '@/site/content';

const field =
    'mt-2 block w-full rounded-lg border-2 border-line bg-white px-4 py-3 text-lg aria-invalid:border-[#c62828]';

function Field({
    name,
    label,
    error,
    children,
}: {
    name: string;
    label: string;
    error?: string;
    children: (props: {
        id: string;
        name: string;
        className: string;
        'aria-invalid': boolean;
        'aria-describedby': string | undefined;
    }) => ReactNode;
}) {
    return (
        <div>
            <label htmlFor={name} className="font-bold text-navy">
                {label}
            </label>
            {children({
                id: name,
                name,
                className: field,
                'aria-invalid': Boolean(error),
                'aria-describedby': error ? `${name}-error` : undefined,
            })}
            {error && (
                <p
                    id={`${name}-error`}
                    className="mt-2 font-medium text-[#b71c1c]"
                >
                    {error}
                </p>
            )}
        </div>
    );
}

export default function Contact() {
    const { showSamples } = usePage().props;
    const details = [
        { icon: Phone, label: 'Phone', ...business.phone },
        { icon: Mail, label: 'Email', ...business.email },
        { icon: MapPin, label: 'Address', ...business.address },
        { icon: Clock, label: 'Open', ...business.hours },
    ].filter((detail) => showSamples || !detail.sample);

    return (
        <>
            <Head title="Contact">
                <meta
                    head-key="description"
                    name="description"
                    content="Contact Abbasi Poultry Services about wholesale chicken, delivery between Rawalpindi and Bagh, or our shops."
                />
            </Head>
            <PageIntro title="Talk to us">
                Ask for today’s rate, start a regular order, or find your
                nearest shop.
            </PageIntro>

            <section className="mx-auto grid max-w-7xl gap-16 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                    {(business.whatsapp || showSamples) && (
                        <a
                            href={whatsappUrl()}
                            target="_blank"
                            rel="noreferrer"
                            className={buttonClass('solid')}
                        >
                            <MessageCircle aria-hidden="true" />
                            Message us on WhatsApp
                        </a>
                    )}
                    <dl className="mt-10 space-y-7">
                        {details.map(({ icon: Icon, ...detail }) => (
                            <div key={detail.label} className="flex gap-4">
                                <Icon
                                    aria-hidden="true"
                                    className="mt-1 shrink-0 text-flame"
                                />
                                <div>
                                    <dt className="text-steel">
                                        {detail.label}
                                    </dt>
                                    <dd className="flex flex-wrap items-center gap-x-3 text-xl font-bold text-navy">
                                        {detail.value}
                                        {detail.sample && <SampleTag />}
                                    </dd>
                                </div>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="rounded-2xl bg-mist p-6 sm:p-10">
                    <h2 className="text-2xl font-bold text-navy">
                        Send a message
                    </h2>
                    <Form
                        {...store.form()}
                        resetOnSuccess
                        options={{ preserveScroll: true }}
                        className="mt-7 space-y-6"
                    >
                        {({ processing, errors, wasSuccessful }) => (
                            <>
                                <div className="grid gap-6 sm:grid-cols-2">
                                    <Field
                                        name="name"
                                        label="Your name"
                                        error={errors.name}
                                    >
                                        {(props) => (
                                            <input
                                                {...props}
                                                autoComplete="name"
                                                maxLength={100}
                                                required
                                            />
                                        )}
                                    </Field>
                                    <Field
                                        name="phone"
                                        label="Phone number"
                                        error={errors.phone}
                                    >
                                        {(props) => (
                                            <input
                                                {...props}
                                                type="tel"
                                                autoComplete="tel"
                                                maxLength={30}
                                                required
                                            />
                                        )}
                                    </Field>
                                </div>
                                <Field
                                    name="topic"
                                    label="What is it about?"
                                    error={errors.topic}
                                >
                                    {(props) => (
                                        <select {...props}>
                                            <option value="wholesale">
                                                Wholesale services
                                            </option>
                                            <option value="shop">
                                                Our shops
                                            </option>
                                            <option value="other">
                                                Something else
                                            </option>
                                        </select>
                                    )}
                                </Field>
                                <Field
                                    name="message"
                                    label="Message"
                                    error={errors.message}
                                >
                                    {(props) => (
                                        <textarea
                                            {...props}
                                            rows={5}
                                            maxLength={2000}
                                            required
                                        />
                                    )}
                                </Field>
                                {/* Hidden from people; bots that fill it in are ignored. */}
                                <div className="hidden" aria-hidden="true">
                                    <label>
                                        Website
                                        <input
                                            name="website"
                                            tabIndex={-1}
                                            autoComplete="off"
                                        />
                                    </label>
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={buttonClass(
                                        'solid',
                                        'w-full disabled:opacity-60 sm:w-auto',
                                    )}
                                >
                                    {processing ? 'Sending…' : 'Send message'}
                                </button>
                                <p
                                    role="status"
                                    className="font-bold text-[#1b6b3a]"
                                >
                                    {wasSuccessful &&
                                        'Message sent. We’ll call you back on the number you gave.'}
                                </p>
                            </>
                        )}
                    </Form>
                </div>
            </section>
        </>
    );
}
