import { useState } from 'react';
import { buttonClass } from '@/components/site/button-link';
import { cn } from '@/lib/utils';
import { birds, whatsappUrl } from '@/site/content';
import type { BirdKind } from '@/site/content';
import Title from '@/components/site/title';

type Unit = 'KG' | 'MAUND';

/**
 * Writes the customer's WhatsApp message, one line for each kind of bird.
 * The format matches what the Abbasi management system reads, so the order
 * can be picked up automatically.
 */
export function orderMessage(
    amounts: Record<BirdKind, string>,
    broilerUnit: Unit,
    tomorrow: boolean,
) {
    const lines = birds.flatMap(({ kind, name }) => {
        const amount = Number(amounts[kind]);

        if (!Number.isFinite(amount) || amount <= 0) {
            return [];
        }

        const unit =
            kind === 'layer' ? '' : kind === 'broiler' ? broilerUnit : 'KG';

        return [`ORDER ${name.toUpperCase()} ${amount} ${unit}`.trim()];
    });

    return lines.length > 0 && tomorrow
        ? [...lines, 'TOMORROW'].join('\n')
        : lines.join('\n');
}

const choice =
    'cursor-pointer rounded-full px-4 py-2 font-semibold text-steel transition-colors has-checked:bg-navy has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-flame';

function Choice<T extends string>({
    label,
    name,
    value,
    options,
    onChange,
}: {
    label: string;
    name: string;
    value: T;
    options: { value: T; label: string }[];
    onChange: (value: T) => void;
}) {
    return (
        <fieldset>
            <legend className="sr-only">{label}</legend>
            <div className="inline-flex rounded-full bg-mist p-1">
                {options.map((option) => (
                    <label key={option.value} className={choice}>
                        <input
                            type="radio"
                            name={name}
                            className="sr-only"
                            checked={value === option.value}
                            onChange={() => onChange(option.value)}
                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

export default function OrderForm() {
    const [amounts, setAmounts] = useState<Record<BirdKind, string>>({
        broiler: '',
        breeder: '',
        layer: '',
    });
    const [unit, setUnit] = useState<Unit>('MAUND');
    const [day, setDay] = useState<'today' | 'tomorrow'>('today');
    const message = orderMessage(amounts, unit, day === 'tomorrow');

    return (
        <section id="order" className="band sunrise scroll-mt-8 md:scroll-mt-0">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
                <div>
                    <Title className="text-ink">Write your order</Title>
                    <p className="mt-4 max-w-[42ch] text-lg leading-relaxed text-ink">
                        Enter what you need and send it on WhatsApp. You can
                        check the message before it goes, and we reply to
                        confirm.
                    </p>
                    <div
                        aria-live="polite"
                        className="mt-8 max-w-md rounded-[1.75rem] rounded-tl-md bg-white px-6 py-5 text-lg leading-relaxed font-semibold whitespace-pre-line shadow-[0_10px_30px_-18px_rgb(10_28_66/0.5)]"
                    >
                        {message || (
                            <span className="font-normal text-steel">
                                Your message appears here, for example “ORDER
                                BROILER 5 MAUND”.
                            </span>
                        )}
                    </div>
                </div>

                <div className="rounded-[2.25rem] bg-white p-6 sm:p-9">
                    {birds.map((bird) => (
                        <div
                            key={bird.kind}
                            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-line py-5 first:pt-0"
                        >
                            <label
                                htmlFor={`amount-${bird.kind}`}
                                className="min-w-24 text-xl font-bold text-navy"
                            >
                                {bird.name}
                            </label>
                            <div className="flex items-center gap-3">
                                <input
                                    id={`amount-${bird.kind}`}
                                    type="number"
                                    inputMode={
                                        bird.kind === 'layer'
                                            ? 'numeric'
                                            : 'decimal'
                                    }
                                    min={0}
                                    max={
                                        bird.kind === 'broiler' &&
                                        unit === 'MAUND'
                                            ? 2500
                                            : 100000
                                    }
                                    step={bird.kind === 'layer' ? 1 : 'any'}
                                    placeholder="0"
                                    value={amounts[bird.kind]}
                                    onChange={(event) =>
                                        setAmounts({
                                            ...amounts,
                                            [bird.kind]: event.target.value,
                                        })
                                    }
                                    className="h-12 w-24 rounded-full border-2 border-line px-4 text-right text-lg font-semibold tabular-nums placeholder:text-steel/60"
                                />
                                <div className="w-38">
                                    {bird.kind === 'broiler' ? (
                                        <Choice
                                            label="Broiler unit"
                                            name="unit"
                                            value={unit}
                                            onChange={setUnit}
                                            options={[
                                                {
                                                    value: 'MAUND',
                                                    label: 'maund',
                                                },
                                                { value: 'KG', label: 'kg' },
                                            ]}
                                        />
                                    ) : (
                                        <span className="px-1 font-semibold text-steel">
                                            {bird.kind === 'layer'
                                                ? 'birds'
                                                : 'kg'}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div className="flex flex-wrap items-center justify-between gap-4 py-6">
                        <span className="text-xl font-bold text-navy">
                            Deliver
                        </span>
                        <Choice
                            label="Delivery day"
                            name="day"
                            value={day}
                            onChange={setDay}
                            options={[
                                { value: 'today', label: 'Today' },
                                { value: 'tomorrow', label: 'Tomorrow' },
                            ]}
                        />
                    </div>
                    <a
                        href={message ? whatsappUrl(message) : undefined}
                        target="_blank"
                        rel="noreferrer"
                        aria-disabled={!message}
                        role="link"
                        className={cn(
                            buttonClass('navy', 'w-full text-lg'),
                            !message && 'cursor-not-allowed opacity-50',
                        )}
                    >
                        Send order on WhatsApp
                    </a>
                    <p className="mt-4 text-center text-steel">
                        1 maund is 40 kg
                    </p>
                </div>
            </div>
        </section>
    );
}
