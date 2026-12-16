import { Link, usePage } from '@inertiajs/react';
import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import { Logo } from '@/components/site/logo';
import SiteHeader from '@/components/site/site-header';
import { contact } from '@/routes';
import { birds, business } from '@/site/content';
import { links } from '@/site/links';

function Footer() {
    const { showSamples } = usePage().props;
    const details = [business.phone, business.email, business.address].filter(
        (detail) => showSamples || !detail.sample,
    );

    return (
        <footer className="band bg-navy-deep text-white">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
                <div>
                    <Logo tone="white" className="text-[1.9rem]" />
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
        <MotionConfig reducedMotion="user">
            <div className="site flex min-h-svh flex-col">
                <a
                    href="#content"
                    className="sr-only z-[60] rounded-lg bg-white px-4 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
                >
                    Skip to content
                </a>
                <SiteHeader />
                <main id="content" className="flex-1">
                    {children}
                </main>
                <Footer />
            </div>
        </MotionConfig>
    );
}
