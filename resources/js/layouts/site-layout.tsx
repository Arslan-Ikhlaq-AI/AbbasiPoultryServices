import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ButtonLink } from '@/components/site/button-link';
import { cn } from '@/lib/utils';
import { about, contact, home, services, shops } from '@/routes';
import { birds, business } from '@/site/content';

const links = [
    { label: 'Home', href: home.url() },
    { label: 'Services', href: services.url() },
    { label: 'Our shops', href: shops.url() },
    { label: 'About', href: about.url() },
    { label: 'Contact', href: contact.url() },
];

export const orderUrl = `${services.url()}#order`;

function Header() {
    const { url } = usePage();
    const path = url.split(/[?#]/)[0];
    const [scrolled, setScrolled] = useState(false);
    const [openOn, setOpenOn] = useState<string | null>(null);
    // The menu belongs to the page it was opened on, so moving to another page closes it.
    const open = openOn === path;

    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 24);
        update();
        window.addEventListener('scroll', update, { passive: true });

        return () => window.removeEventListener('scroll', update);
    }, []);

    return (
        <header
            className={cn(
                'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300',
                scrolled || open
                    ? 'bg-white shadow-[0_1px_0_var(--color-line)]'
                    : 'bg-transparent',
            )}
        >
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
                <Link href={home()} aria-label={`${business.name}, home page`}>
                    <img
                        src="/images/logo.png"
                        alt=""
                        width={580}
                        height={367}
                        className="h-16 w-auto"
                    />
                </Link>

                <nav
                    aria-label="Main"
                    className="hidden items-center gap-8 text-[0.95rem] font-medium lg:flex"
                >
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            aria-current={
                                path === link.href ? 'page' : undefined
                            }
                            className="relative py-2 text-ink after:absolute after:inset-x-0 after:bottom-0.5 after:h-[3px] after:origin-left after:scale-x-0 after:-skew-x-[30deg] after:bg-flame after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <ButtonLink
                        href={orderUrl}
                        className="hidden h-11 px-5 sm:inline-flex"
                    >
                        Place an order
                    </ButtonLink>
                    <button
                        type="button"
                        aria-expanded={open}
                        aria-controls="site-menu"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        onClick={() => setOpenOn(open ? null : path)}
                        className="grid size-11 place-items-center rounded-lg text-navy lg:hidden"
                    >
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            <nav
                id="site-menu"
                aria-label="Main"
                hidden={!open}
                className="border-t border-line bg-white px-5 pt-2 pb-6 lg:hidden"
            >
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        aria-current={path === link.href ? 'page' : undefined}
                        className="block border-b border-line py-3.5 text-lg font-semibold aria-[current=page]:text-[#b84d05]"
                    >
                        {link.label}
                    </Link>
                ))}
                <ButtonLink href={orderUrl} className="mt-5 w-full">
                    Place an order
                </ButtonLink>
            </nav>
        </header>
    );
}

function Footer() {
    const { showSamples } = usePage().props;
    const details = [business.phone, business.email, business.address].filter(
        (detail) => showSamples || !detail.sample,
    );

    return (
        <footer className="bg-navy-deep text-white">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
                <div>
                    <img
                        src="/images/logo.png"
                        alt={business.name}
                        width={580}
                        height={367}
                        loading="lazy"
                        className="h-28 w-auto"
                    />
                    <p className="mt-5 max-w-xs text-white/75">
                        Broiler, breeder and layer, from {business.from} to{' '}
                        {business.to}.
                    </p>
                </div>
                <div>
                    <h2 className="font-bold">Pages</h2>
                    <ul className="mt-4 space-y-2.5 text-white/75">
                        {links.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="hover:text-gold"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2 className="font-bold">Our services</h2>
                    <ul className="mt-4 space-y-2.5 text-white/75">
                        {birds.map((bird) => (
                            <li key={bird.kind}>{bird.name}</li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2 className="font-bold">Contact</h2>
                    <ul className="mt-4 space-y-2.5 text-white/75">
                        {details.map((detail) => (
                            <li key={detail.value}>{detail.value}</li>
                        ))}
                        <li>
                            <Link
                                href={contact()}
                                className="font-semibold text-gold hover:underline"
                            >
                                Send us a message
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <p className="border-t border-white/15 py-6 text-sm text-white/65">
                    © {new Date().getFullYear()} {business.name}
                </p>
            </div>
        </footer>
    );
}

export default function SiteLayout({ children }: { children: ReactNode }) {
    return (
        <div className="site flex min-h-svh flex-col">
            <a
                href="#content"
                className="sr-only z-[60] rounded-lg bg-white px-4 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
                Skip to content
            </a>
            <Header />
            <main id="content" className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
}
