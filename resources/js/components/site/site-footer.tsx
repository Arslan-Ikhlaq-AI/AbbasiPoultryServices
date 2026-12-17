import { Link } from '@inertiajs/react';
import { ContactCards } from '@/components/site/contact-cards';
import { Logo } from '@/components/site/logo';
import { services } from '@/routes';
import { birds, business } from '@/site/content';
import { links } from '@/site/links';

export default function SiteFooter() {
    return (
        <footer className="band bg-navy-deep text-white">
            <div aria-hidden="true" className="aurora" />
            <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 md:pt-20">
                <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
                    <div>
                        <Logo tone="white" className="text-[2.1rem]" />
                        <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-white/80">
                            Broiler, breeder and layer, bought fresh every
                            morning and brought to your door.
                        </p>
                    </div>
                    <nav aria-label="Footer">
                        <h2 className="accent text-2xl text-gold">Pages</h2>
                        <ul className="mt-3">
                            {links.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="inline-block py-1.5 font-medium text-white/80 transition-[color,translate] duration-300 hover:translate-x-1.5 hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div>
                        <h2 className="accent text-2xl text-gold">Our birds</h2>
                        <ul className="mt-3">
                            {birds.map((bird) => (
                                <li key={bird.kind}>
                                    <Link
                                        href={`${services.url()}#${bird.kind}`}
                                        className="inline-block py-1.5 font-medium text-white/80 transition-[color,translate] duration-300 hover:translate-x-1.5 hover:text-white"
                                    >
                                        {bird.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <ContactCards className="mt-12" />

                <p className="mt-10 border-t border-white/15 pt-6 text-sm text-white/70">
                    © {new Date().getFullYear()} {business.name}
                </p>
            </div>

            {/* The name, very large and faint, sinking into the bottom of the page. */}
            <p
                aria-hidden="true"
                className="display -mb-[0.2em] bg-linear-to-b from-white/14 to-transparent bg-clip-text text-center text-[clamp(6rem,25vw,22rem)] leading-[0.95]! text-transparent select-none"
            >
                {business.logo.name}
            </p>
        </footer>
    );
}
