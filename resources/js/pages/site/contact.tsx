import { Head, useForm, usePage } from '@inertiajs/react';
import {
    Clock,
    LoaderCircle,
    MessageSquareText,
    Phone,
    Send,
    Store,
    Package,
    UserRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { buttonClass } from '@/components/site/button-link';
import { ContactCards } from '@/components/site/contact-cards';
import { Mistake, Sent } from '@/components/site/form-parts';
import PageIntro from '@/components/site/page-intro';
import SampleTag from '@/components/site/sample-tag';
import Title from '@/components/site/title';
import { Waves } from '@/components/site/waves';
import { cn } from '@/lib/utils';
import { store } from '@/routes/contact';
import { business } from '@/site/content';

const topics: { value: string; label: string; icon: LucideIcon }[] = [
    { value: 'wholesale', label: 'Wholesale', icon: Package },
    { value: 'shop', label: 'Our shops', icon: Store },
    { value: 'other', label: 'Something else', icon: MessageSquareText },
];

const longest = 2000;

/** A field with its icon, in a round frame that turns orange while you type in it. */
function Field({
    id,
    label,
    icon: Icon,
    error,
    children,
}: {
    id: string;
    label: string;
    icon: LucideIcon;
    error?: string;
    children: (props: {
        id: string;
        className: string;
        'aria-invalid': boolean;
        'aria-describedby': string | undefined;
    }) => ReactNode;
}) {
    return (
        <div>
            <label htmlFor={id} className="font-bold text-navy">
                {label}
            </label>
            <div
                className={cn(
                    'mt-2 flex gap-3 rounded-[1.75rem] bg-mist/60 px-5 ring-2 transition-[background-color,box-shadow] duration-300 ring-inset focus-within:bg-white focus-within:ring-flame',
                    error ? 'ring-[#c62828]' : 'ring-transparent',
                )}
            >
                <Icon
                    aria-hidden="true"
                    className="mt-4.5 size-5 shrink-0 text-flame"
                />
                {children({
                    id,
                    className:
                        'w-full bg-transparent py-3.5 text-lg text-navy outline-none! placeholder:text-steel/70',
                    'aria-invalid': Boolean(error),
                    'aria-describedby': error ? `${id}-error` : undefined,
                })}
            </div>
            <Mistake id={`${id}-error`}>{error}</Mistake>
        </div>
    );
}

function MessageForm() {
    const form = useForm({
        name: '',
        phone: '',
        topic: 'wholesale',
        message: '',
        // Hidden from people; only bots fill it in.
        website: '',
    });
    const { data, setData, processing } = form;
    const errors: Partial<Record<string, string>> = form.errors;
    const [sentTo, setSentTo] = useState<string>();

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.post(store.url(), {
            preserveScroll: true,
            onSuccess: () => {
                setSentTo(data.phone);
                form.reset();
            },
        });
    };

    if (sentTo) {
        return (
            <Sent
                title="Message sent"
                again="Write another message"
                onAgain={() => setSentTo(undefined)}
            >
                Our office has it. We will call or message you on {sentTo}.
            </Sent>
        );
    }

    return (
        <form onSubmit={submit} noValidate className="space-y-6">
            <fieldset>
                <legend className="font-bold text-navy">
                    What is it about?
                </legend>
                <div className="mt-2 grid grid-cols-3 gap-2 sm:gap-3">
                    {topics.map(({ value, label, icon: Icon }) => (
                        <label
                            key={value}
                            className="flex cursor-pointer flex-col items-center gap-2 rounded-[1.5rem] bg-mist/60 px-2 py-4 text-center text-sm leading-tight font-bold text-navy transition-colors duration-300 hover:bg-mist has-checked:bg-navy has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-flame sm:text-base"
                        >
                            <input
                                type="radio"
                                name="topic"
                                className="sr-only"
                                checked={data.topic === value}
                                onChange={() => setData('topic', value)}
                            />
                            <Icon
                                aria-hidden="true"
                                strokeWidth={1.75}
                                className="size-6 text-flame"
                            />
                            {label}
                        </label>
                    ))}
                </div>
                <Mistake>{errors.topic}</Mistake>
            </fieldset>

            <div className="grid gap-6 sm:grid-cols-2">
                <Field
                    id="name"
                    label="Your name"
                    icon={UserRound}
                    error={errors.name}
                >
                    {(props) => (
                        <input
                            {...props}
                            autoComplete="name"
                            maxLength={100}
                            value={data.name}
                            onChange={(event) =>
                                setData('name', event.target.value)
                            }
                        />
                    )}
                </Field>
                <Field
                    id="phone"
                    label="Phone number"
                    icon={Phone}
                    error={errors.phone}
                >
                    {(props) => (
                        <input
                            {...props}
                            type="tel"
                            autoComplete="tel"
                            maxLength={30}
                            placeholder="0300 1234567"
                            value={data.phone}
                            onChange={(event) =>
                                setData('phone', event.target.value)
                            }
                        />
                    )}
                </Field>
            </div>

            <Field
                id="message-text"
                label="Message"
                icon={MessageSquareText}
                error={errors.message}
            >
                {(props) => (
                    <textarea
                        {...props}
                        rows={5}
                        maxLength={longest}
                        value={data.message}
                        onChange={(event) =>
                            setData('message', event.target.value)
                        }
                    />
                )}
            </Field>

            <div aria-hidden="true" className="hidden">
                <input
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={data.website}
                    onChange={(event) => setData('website', event.target.value)}
                />
            </div>

            <div>
                <button
                    type="submit"
                    disabled={processing}
                    className={buttonClass(
                        'navy',
                        'h-16 w-full text-lg disabled:opacity-70',
                    )}
                >
                    {processing ? (
                        <LoaderCircle
                            aria-hidden="true"
                            className="size-5 animate-spin"
                        />
                    ) : (
                        <Send aria-hidden="true" className="size-5" />
                    )}
                    {processing ? 'Sending…' : 'Send message'}
                </button>
                <Mistake>{errors.office}</Mistake>
            </div>
        </form>
    );
}

export default function Contact() {
    const { showSamples } = usePage().props;

    return (
        <>
            <Head title="Contact">
                <meta
                    head-key="description"
                    name="description"
                    content="Contact Abbasi Poultry Services about wholesale chicken, delivery between Rawalpindi and Bagh, or our shops."
                />
            </Head>
            <PageIntro
                title="Any questions?"
                accent="Talk to us"
                photo="/images/farm/house.webp"
            >
                Ask for today’s rate, start a regular order, or find our shop.
            </PageIntro>

            <section id="message" className="band dawn">
                <Waves />
                <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-[calc(var(--curve)+2.5rem)] pb-20 sm:px-8 md:pb-24 lg:grid-cols-[0.75fr_1fr] lg:gap-16">
                    <div className="lg:self-start lg:[@media(min-height:50rem)]:sticky lg:[@media(min-height:50rem)]:top-28">
                        <Title accent="a message" className="text-navy">
                            Send us
                        </Title>
                        <p className="mt-4 max-w-[38ch] text-lg leading-relaxed text-steel">
                            Tell us what you need. Your message goes straight to
                            our office, and we call or message you back.
                        </p>
                        {(showSamples || !business.hours.sample) && (
                            <p className="mt-7 flex flex-wrap items-center gap-3 font-semibold text-navy">
                                <Clock
                                    aria-hidden="true"
                                    className="size-5 text-flame"
                                />
                                {business.hours.value}
                                {business.hours.sample && <SampleTag />}
                            </p>
                        )}
                        <ContactCards light className="mt-8 lg:grid-cols-1" />
                    </div>
                    <div className="rounded-[2.25rem] bg-white p-5 shadow-[0_40px_80px_-44px_rgb(120_60_0/0.6)] sm:p-9">
                        <MessageForm />
                    </div>
                </div>
            </section>
        </>
    );
}
