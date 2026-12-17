import { usePage } from '@inertiajs/react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { Breakable } from '@/components/site/breakable';
import { cn } from '@/lib/utils';
import { business, mapUrl, whatsappUrl } from '@/site/content';

const cards = [
    {
        ...business.phone,
        label: 'Call us',
        icon: Phone,
        color: 'from-[#ffb347] to-flame',
        href: `tel:${business.phone.value.replace(/[^+\d]/g, '')}`,
    },
    {
        value: business.whatsappDisplay,
        sample: !business.whatsapp,
        label: 'WhatsApp',
        icon: MessageCircle,
        color: 'from-[#9fe3c1] to-[#3fb587]',
        href: whatsappUrl(),
    },
    {
        ...business.email,
        label: 'Email',
        icon: Mail,
        color: 'from-[#ffe9a8] to-gold',
        href: `mailto:${business.email.value}`,
    },
    {
        ...business.address,
        label: 'Address',
        icon: MapPin,
        color: 'from-[#b9d0ff] to-[#7fa6f5]',
        href: mapUrl(business.address.value),
    },
];

/** Every way to reach us, as glass cards for a navy background or white ones for a light one. Made-up details are left out on the live site. */
export function ContactCards({
    light = false,
    className,
}: {
    light?: boolean;
    className?: string;
}) {
    const { showSamples } = usePage().props;

    return (
        <motion.ul
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.09 }}
            className={cn('grid gap-3 md:grid-cols-2', className)}
        >
            {cards
                .filter((card) => showSamples || !card.sample)
                .map(({ label, value, href, icon: Icon, color }) => (
                    <motion.li
                        key={label}
                        variants={{
                            hidden: { opacity: 0, y: 28 },
                            shown: {
                                opacity: 1,
                                y: 0,
                                transition: {
                                    duration: 0.8,
                                    ease: [0.16, 1, 0.3, 1],
                                },
                            },
                        }}
                    >
                        <a
                            href={href}
                            {...(href.startsWith('https') && {
                                target: '_blank',
                                rel: 'noreferrer',
                            })}
                            className={cn(
                                'group flex h-full items-center gap-4 rounded-[1.75rem] p-4 transition-colors duration-500',
                                light
                                    ? 'bg-white/80 text-navy shadow-[0_18px_40px_-30px_rgb(120_60_0/0.8)] hover:bg-white'
                                    : 'bg-white/7 ring-1 ring-white/12 ring-inset hover:bg-white/14',
                            )}
                        >
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'grid size-12 shrink-0 place-items-center rounded-full bg-linear-to-br text-navy-deep transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-8 motion-reduce:transition-none',
                                    color,
                                )}
                            >
                                <Icon strokeWidth={1.75} className="size-5.5" />
                            </span>
                            <span className="min-w-0">
                                <span
                                    className={cn(
                                        'block text-sm',
                                        light ? 'text-steel' : 'text-white/70',
                                    )}
                                >
                                    {label}
                                </span>
                                <span className="block font-bold wrap-anywhere">
                                    <Breakable>{value}</Breakable>
                                </span>
                            </span>
                        </a>
                    </motion.li>
                ))}
        </motion.ul>
    );
}
