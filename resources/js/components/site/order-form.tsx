import { useForm } from '@inertiajs/react';
import { CalendarDays, LoaderCircle, Minus, Phone, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { BirdPhoto } from '@/components/site/bird-photo';
import { buttonClass } from '@/components/site/button-link';
import { Mistake, Sent } from '@/components/site/form-parts';
import Title from '@/components/site/title';
import { cn } from '@/lib/utils';
import { store } from '@/routes/order';
import { birds } from '@/site/content';
import type { BirdKind } from '@/site/content';

type Day = 'today' | 'tomorrow' | 'other';

const ease = [0.16, 1, 0.3, 1] as const;

/** The date in Pakistan this many days from now, as 2026-12-17. */
const dayFromNow = (days: number) =>
    new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Karachi' }).format(
        Date.now() + days * 86_400_000,
    );

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

/** "2026-12-17" -> "Thu 17 Dec" */
function dayName(date: string) {
    const day = new Date(`${date}T00:00:00Z`);

    return Number.isNaN(day.getTime())
        ? ''
        : `${weekdays[day.getUTCDay()]} ${day.getUTCDate()} ${months[day.getUTCMonth()]}`;
}

/** How much one press of plus or minus changes the amount. */
const stepOf = (kind: BirdKind, maund: boolean) =>
    kind === 'broiler' && maund ? 1 : 10;

const pill =
    'cursor-pointer rounded-full transition-colors duration-300 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-flame';

export default function OrderForm() {
    const form = useForm({
        broiler: '',
        broiler_unit: 'maund',
        breeder: '',
        layer: '',
        delivery_date: '',
        phone: '',
        // Hidden from people; only bots fill it in.
        website: '',
    });
    const { data, setData, processing } = form;
    const errors: Partial<Record<string, string>> = form.errors;
    const [day, setDay] = useState<Day>('today');
    const [other, setOther] = useState(() => dayFromNow(2));
    const [sent, setSent] = useState<{ number?: string; phone: string }>();

    const maund = data.broiler_unit === 'maund';
    const date = { today: dayFromNow(0), tomorrow: dayFromNow(1), other }[day];
    const unitOf = {
        broiler: data.broiler_unit,
        breeder: 'kg',
        layer: 'birds',
    };
    const chosen = birds.filter(({ kind }) => Number(data[kind]) > 0);

    const change = (kind: BirdKind, by: number) =>
        setData(
            kind,
            String(Math.max(0, (Number(data[kind]) || 0) + by) || ''),
        );

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.transform((values) => ({ ...values, delivery_date: date }));
        form.post(store.url(), {
            preserveScroll: true,
            onSuccess: (page) => {
                setSent({
                    number: page.flash.order?.number,
                    phone: data.phone,
                });
                form.reset();
                setDay('today');
            },
        });
    };

    return (
        <section id="order" className="band sunrise scroll-mt-8 md:scroll-mt-0">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <Title className="text-ink">Write your order</Title>
                    <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink">
                        Choose your birds, the day and your number. The order
                        goes straight to our office, and we reply to confirm it.
                    </p>

                    {/* The order as it stands, like a slip of paper. */}
                    <div className="mt-8 hidden max-w-md rounded-[2rem] bg-white/95 p-7 text-navy shadow-[0_30px_60px_-30px_rgb(120_50_0/0.7)] lg:block">
                        <p className="text-lg font-bold">Your order</p>
                        <ul className="mt-2">
                            <AnimatePresence initial={false}>
                                {chosen.map(({ kind, name }) => (
                                    <motion.li
                                        key={kind}
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.4, ease }}
                                        className="overflow-hidden"
                                    >
                                        <span className="flex items-center gap-3 py-2">
                                            <BirdPhoto
                                                kind={kind}
                                                className="w-10 p-0.5"
                                            />
                                            <span className="font-semibold">
                                                {name}
                                            </span>
                                            <span className="ml-auto text-right font-bold tabular-nums">
                                                {data[kind]} {unitOf[kind]}
                                                {kind === 'broiler' &&
                                                    maund && (
                                                        <span className="block text-sm font-medium text-steel">
                                                            {Number(
                                                                data.broiler,
                                                            ) * 40}{' '}
                                                            kg
                                                        </span>
                                                    )}
                                            </span>
                                        </span>
                                    </motion.li>
                                ))}
                            </AnimatePresence>
                        </ul>
                        {chosen.length === 0 && (
                            <p className="text-steel">
                                Add a bird and it appears here.
                            </p>
                        )}
                        <p className="mt-4 flex items-center gap-3 border-t-2 border-dashed border-line pt-4 font-semibold">
                            <CalendarDays
                                aria-hidden="true"
                                className="size-5 text-flame"
                            />
                            Delivery
                            <span className="ml-auto font-bold">
                                {dayName(date)}
                            </span>
                        </p>
                    </div>
                </div>

                <div className="rounded-[2.25rem] bg-white p-5 shadow-[0_40px_80px_-40px_rgb(120_50_0/0.8)] max-[24.3rem]:p-3.5 sm:p-9">
                    {sent ? (
                        <Sent
                            title="Order sent"
                            again="Write another order"
                            onAgain={() => setSent(undefined)}
                        >
                            {sent.number &&
                                `Your order number is ${sent.number}. `}
                            We will reply on {sent.phone} to confirm it.
                        </Sent>
                    ) : (
                        <form onSubmit={submit} noValidate>
                            <fieldset>
                                <legend className="text-xl font-bold text-navy">
                                    What do you need?
                                </legend>
                                <div className="mt-4 space-y-3">
                                    {birds.map(({ kind, name, line }) => (
                                        <div
                                            key={kind}
                                            className={cn(
                                                'rounded-[1.75rem] p-3 ring-2 transition-[background-color,box-shadow] duration-300 ring-inset sm:p-4',
                                                Number(data[kind]) > 0
                                                    ? 'bg-[#fff7ec] ring-flame/60'
                                                    : 'bg-mist/70 ring-transparent',
                                            )}
                                        >
                                            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                                                <BirdPhoto
                                                    kind={kind}
                                                    className="w-14"
                                                />
                                                <label
                                                    htmlFor={`amount-${kind}`}
                                                    className="mr-auto"
                                                >
                                                    <span className="block text-lg leading-tight font-bold text-navy">
                                                        {name}
                                                    </span>
                                                    <span className="text-sm text-steel">
                                                        {line}
                                                    </span>
                                                </label>
                                                <div className="flex items-center gap-2 max-sm:w-full max-sm:justify-between">
                                                    <div className="flex items-center rounded-full bg-white p-1 ring-1 ring-line">
                                                        <button
                                                            type="button"
                                                            aria-label={`Less ${name.toLowerCase()}`}
                                                            onClick={() =>
                                                                change(
                                                                    kind,
                                                                    -stepOf(
                                                                        kind,
                                                                        maund,
                                                                    ),
                                                                )
                                                            }
                                                            className="grid size-10 place-items-center rounded-full text-navy transition-colors hover:bg-mist"
                                                        >
                                                            <Minus className="size-4" />
                                                        </button>
                                                        <input
                                                            id={`amount-${kind}`}
                                                            type="number"
                                                            inputMode={
                                                                kind === 'layer'
                                                                    ? 'numeric'
                                                                    : 'decimal'
                                                            }
                                                            min={0}
                                                            step="any"
                                                            placeholder="0"
                                                            value={data[kind]}
                                                            onChange={(event) =>
                                                                setData(
                                                                    kind,
                                                                    event.target
                                                                        .value,
                                                                )
                                                            }
                                                            aria-invalid={Boolean(
                                                                errors[kind],
                                                            )}
                                                            aria-describedby={
                                                                errors[kind]
                                                                    ? `${kind}-error`
                                                                    : undefined
                                                            }
                                                            className="h-10 w-16 [appearance:textfield] rounded-full bg-transparent text-center text-lg font-bold text-navy tabular-nums placeholder:text-steel/60 max-[24.3rem]:w-12 [&::-webkit-inner-spin-button]:appearance-none"
                                                        />
                                                        <button
                                                            type="button"
                                                            aria-label={`More ${name.toLowerCase()}`}
                                                            onClick={() =>
                                                                change(
                                                                    kind,
                                                                    stepOf(
                                                                        kind,
                                                                        maund,
                                                                    ),
                                                                )
                                                            }
                                                            className="grid size-10 place-items-center rounded-full bg-navy text-white transition-colors hover:bg-navy-deep"
                                                        >
                                                            <Plus className="size-4" />
                                                        </button>
                                                    </div>
                                                    <div className="w-31 text-center font-semibold text-steel">
                                                        {kind === 'broiler' ? (
                                                            <fieldset className="flex rounded-full bg-white p-1 ring-1 ring-line">
                                                                <legend className="sr-only">
                                                                    Broiler unit
                                                                </legend>
                                                                {[
                                                                    'maund',
                                                                    'kg',
                                                                ].map(
                                                                    (unit) => (
                                                                        <label
                                                                            key={
                                                                                unit
                                                                            }
                                                                            className={cn(
                                                                                pill,
                                                                                'flex-1 px-3 py-2 text-sm has-checked:bg-navy has-checked:text-white',
                                                                            )}
                                                                        >
                                                                            <input
                                                                                type="radio"
                                                                                name="broiler_unit"
                                                                                className="sr-only"
                                                                                checked={
                                                                                    data.broiler_unit ===
                                                                                    unit
                                                                                }
                                                                                onChange={() =>
                                                                                    setData(
                                                                                        'broiler_unit',
                                                                                        unit,
                                                                                    )
                                                                                }
                                                                            />
                                                                            {
                                                                                unit
                                                                            }
                                                                        </label>
                                                                    ),
                                                                )}
                                                            </fieldset>
                                                        ) : (
                                                            unitOf[kind]
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <Mistake id={`${kind}-error`}>
                                                {errors[kind]}
                                            </Mistake>
                                        </div>
                                    ))}
                                </div>
                                <p className="mt-3 text-sm text-steel">
                                    1 maund is 40 kg
                                </p>
                                <Mistake>{errors.items}</Mistake>
                            </fieldset>

                            <fieldset className="mt-7">
                                <legend className="text-xl font-bold text-navy">
                                    When should we deliver?
                                </legend>
                                <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                                    {(
                                        [
                                            ['today', 'Today', dayFromNow(0)],
                                            [
                                                'tomorrow',
                                                'Tomorrow',
                                                dayFromNow(1),
                                            ],
                                            ['other', 'Another day', other],
                                        ] as const
                                    ).map(([value, label, on]) => (
                                        <label
                                            key={value}
                                            className={cn(
                                                pill,
                                                'rounded-[1.5rem] bg-mist/70 px-2 py-3 text-center text-navy has-checked:bg-navy has-checked:text-white',
                                            )}
                                        >
                                            <input
                                                type="radio"
                                                name="day"
                                                className="sr-only"
                                                checked={day === value}
                                                onChange={() => setDay(value)}
                                            />
                                            <span className="block text-sm font-bold sm:text-base">
                                                {label}
                                            </span>
                                            <span className="block text-sm opacity-75">
                                                {value === 'other' &&
                                                day !== 'other'
                                                    ? 'Choose a date'
                                                    : dayName(on)}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                                <div
                                    inert={day !== 'other'}
                                    className={cn(
                                        'grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                                        day === 'other'
                                            ? 'grid-rows-[1fr] opacity-100'
                                            : 'grid-rows-[0fr] opacity-0',
                                    )}
                                >
                                    <div className="overflow-hidden">
                                        <label className="mt-3 flex items-center gap-3 rounded-full px-5 ring-2 ring-line ring-inset focus-within:ring-flame">
                                            <CalendarDays
                                                aria-hidden="true"
                                                className="size-5 shrink-0 text-flame"
                                            />
                                            <span className="sr-only">
                                                Delivery date
                                            </span>
                                            <input
                                                type="date"
                                                min={dayFromNow(0)}
                                                max={dayFromNow(90)}
                                                value={other}
                                                onChange={(event) =>
                                                    setOther(event.target.value)
                                                }
                                                className="h-14 w-full bg-transparent text-lg font-semibold text-navy outline-none!"
                                            />
                                        </label>
                                    </div>
                                </div>
                                <Mistake>{errors.delivery_date}</Mistake>
                            </fieldset>

                            <div className="mt-7">
                                <label
                                    htmlFor="order-phone"
                                    className="text-xl font-bold text-navy"
                                >
                                    Your phone number
                                </label>
                                <div
                                    className={cn(
                                        'mt-4 flex items-center gap-3 rounded-full px-5 ring-2 ring-inset focus-within:ring-flame',
                                        errors.phone
                                            ? 'ring-[#c62828]'
                                            : 'ring-line',
                                    )}
                                >
                                    <Phone
                                        aria-hidden="true"
                                        className="size-5 shrink-0 text-flame"
                                    />
                                    <input
                                        id="order-phone"
                                        type="tel"
                                        autoComplete="tel"
                                        maxLength={30}
                                        placeholder="0300 1234567"
                                        value={data.phone}
                                        onChange={(event) =>
                                            setData('phone', event.target.value)
                                        }
                                        aria-invalid={Boolean(errors.phone)}
                                        aria-describedby={
                                            errors.phone
                                                ? 'order-phone-error'
                                                : undefined
                                        }
                                        className="h-14 w-full bg-transparent text-lg font-semibold text-navy outline-none! placeholder:font-normal placeholder:text-steel/70"
                                    />
                                </div>
                                <Mistake id="order-phone-error">
                                    {errors.phone}
                                </Mistake>
                            </div>

                            <div aria-hidden="true" className="hidden">
                                <input
                                    name="website"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={data.website}
                                    onChange={(event) =>
                                        setData('website', event.target.value)
                                    }
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className={buttonClass(
                                    'navy',
                                    'mt-8 h-16 w-full text-lg disabled:opacity-70',
                                )}
                            >
                                {processing && (
                                    <LoaderCircle
                                        aria-hidden="true"
                                        className="size-5 animate-spin"
                                    />
                                )}
                                {processing ? 'Sending…' : 'Submit order'}
                            </button>
                            <Mistake>{errors.order}</Mistake>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
