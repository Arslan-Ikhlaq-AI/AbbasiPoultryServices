import { Link, usePage } from '@inertiajs/react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { ButtonLink } from '@/components/site/button-link';
import { Logo } from '@/components/site/logo';
import { cn } from '@/lib/utils';
import { home, services } from '@/routes';
import { birds, business } from '@/site/content';
import { links, orderUrl } from '@/site/links';

/** What opens under "Services": the three birds. */
function ServicesPanel({ onPick }: { onPick: () => void }) {
    return (
        <motion.div
            id="services-panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            // The gap above the card belongs to it, so the pointer can cross without closing it.
            className="absolute top-full -left-5 w-72 pt-2"
        >
            <ul className="rounded-[1.75rem] bg-white p-2.5 shadow-[0_24px_50px_-20px_rgb(10_28_66/0.45)]">
                {birds.map((bird) => (
                    <li key={bird.kind}>
                        <Link
                            href={`${services.url()}#${bird.kind}`}
                            onClick={onPick}
                            className="flex items-center gap-3.5 rounded-full p-2 transition-colors duration-200 hover:bg-mist"
                        >
                            <img
                                src={`/images/birds/${bird.kind}.webp`}
                                alt=""
                                width={1000}
                                height={1000}
                                className="size-12 rounded-full object-cover"
                            />
                            <span>
                                <span className="block font-bold text-navy">
                                    {bird.name}
                                </span>
                                <span className="block text-sm text-steel">
                                    {bird.line}
                                </span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </motion.div>
    );
}

/** The links on a wide screen: plain words, with a short line under the page you are on. */
function Links({ path }: { path: string }) {
    const item = useRef<HTMLLIElement>(null);
    const caret = useRef<HTMLButtonElement>(null);
    const [panel, setPanel] = useState(false);

    useEffect(() => {
        if (!panel) {
            return;
        }

        const close = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setPanel(false);
                caret.current?.focus();
            }
        };
        const leave = (event: PointerEvent | FocusEvent) => {
            if (!item.current?.contains(event.target as Node)) {
                setPanel(false);
            }
        };
        window.addEventListener('keydown', close);
        window.addEventListener('pointerdown', leave);
        window.addEventListener('focusin', leave);

        return () => {
            window.removeEventListener('keydown', close);
            window.removeEventListener('pointerdown', leave);
            window.removeEventListener('focusin', leave);
        };
    }, [panel]);

    return (
        <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9 font-semibold">
                {links.map((link) => {
                    const opens = link.href === services.url();
                    const hover = (shown: boolean) =>
                        opens
                            ? (event: ReactPointerEvent) => {
                                  if (event.pointerType === 'mouse') {
                                      setPanel(shown);
                                  }
                              }
                            : undefined;

                    return (
                        <li
                            key={link.href}
                            ref={opens ? item : undefined}
                            onPointerEnter={hover(true)}
                            onPointerLeave={hover(false)}
                            className="relative flex items-center"
                        >
                            <Link
                                href={link.href}
                                aria-current={
                                    path === link.href ? 'page' : undefined
                                }
                                onClick={() => setPanel(false)}
                                className="relative py-3 after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-flame after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none"
                            >
                                {link.label}
                            </Link>
                            {opens && (
                                <button
                                    ref={caret}
                                    type="button"
                                    aria-label="Show the services"
                                    aria-expanded={panel}
                                    aria-controls="services-panel"
                                    onClick={() => setPanel(!panel)}
                                    className="-mr-2 grid size-7 place-items-center rounded-full"
                                >
                                    <ChevronDown
                                        aria-hidden="true"
                                        className={cn(
                                            'size-4 transition-transform duration-300',
                                            panel && 'rotate-180',
                                        )}
                                    />
                                </button>
                            )}
                            {opens && (
                                <AnimatePresence>
                                    {panel && (
                                        <ServicesPanel
                                            onPick={() => setPanel(false)}
                                        />
                                    )}
                                </AnimatePresence>
                            )}
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

export default function SiteHeader() {
    const { url } = usePage();
    const path = url.split(/[?#]/)[0];
    const [scrolled, setScrolled] = useState(false);
    const [openOn, setOpenOn] = useState<string | null>(null);
    const toggle = useRef<HTMLButtonElement>(null);
    // The menu belongs to the page it was opened on, so moving to another page closes it.
    const open = openOn === path;
    // Every page opens on film or navy, where the menu is white on a light, fading blur.
    // Further down it stands on a round white bar, or its words would run into the page's.
    const solid = scrolled || open;

    useEffect(() => {
        const update = () => setScrolled(window.scrollY > 24);
        update();
        window.addEventListener('scroll', update, { passive: true });

        return () => window.removeEventListener('scroll', update);
    }, []);

    useEffect(() => {
        if (!open) {
            return;
        }

        const close = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpenOn(null);
                toggle.current?.focus();
            }
        };
        window.addEventListener('keydown', close);

        return () => window.removeEventListener('keydown', close);
    }, [open]);

    return (
        <MotionConfig reducedMotion="user">
            <div
                aria-hidden="true"
                onClick={() => setOpenOn(null)}
                className={cn(
                    'fixed inset-0 z-40 bg-navy-deep/50 transition-opacity duration-300 lg:hidden',
                    open ? 'opacity-100' : 'pointer-events-none opacity-0',
                )}
            />
            <header
                className={cn(
                    'pointer-events-none fixed inset-x-0 top-0 z-50 transition-[color] duration-300 ease-out motion-reduce:transition-none',
                    solid ? 'text-navy' : 'text-white',
                )}
            >
                <div className="drop pointer-events-auto relative mx-auto max-w-7xl">
                    {/* The round white bar, from the logo to the button, once you scroll or open the menu. */}
                    <div
                        aria-hidden="true"
                        className={cn(
                            'pointer-events-none absolute inset-x-2 top-2 bottom-0 -z-10 rounded-[2.125rem] bg-white shadow-[0_14px_36px_-16px_rgb(10_28_66/0.45)] transition-opacity duration-300 sm:inset-x-5',
                            !solid && 'opacity-0',
                        )}
                    />
                    {/* A light blur from the logo to the button. It fades out below and at both ends, so it has no edge. */}
                    <div
                        aria-hidden="true"
                        className={cn(
                            'pointer-events-none absolute inset-x-0 top-0 -z-10 h-[135%] bg-navy-deep/25 mask-[linear-gradient(#000_35%,transparent),linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] mask-intersect backdrop-blur-[3px] transition-opacity duration-300',
                            solid && 'opacity-0',
                        )}
                    />
                    <div
                        className={cn(
                            'flex items-center justify-between gap-4 px-5 transition-[padding] duration-300 motion-reduce:transition-none sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr]',
                            solid ? 'pt-4.5 pb-2.5' : 'py-4 lg:py-6',
                        )}
                    >
                        <Link
                            href={home()}
                            aria-label={`${business.name}, home page`}
                            className="group/logo flex justify-self-start rounded-full"
                        >
                            <Logo tone={solid ? 'navy' : 'white'} />
                        </Link>

                        <Links path={path} />

                        <div className="flex items-center gap-2 justify-self-end">
                            <ButtonLink
                                small
                                href={orderUrl}
                                className="hidden sm:inline-flex"
                            >
                                Place an order
                            </ButtonLink>
                            <button
                                ref={toggle}
                                type="button"
                                aria-expanded={open}
                                aria-controls="site-menu"
                                aria-label={open ? 'Close menu' : 'Open menu'}
                                onClick={() => setOpenOn(open ? null : path)}
                                className="relative -mr-2.5 size-12 rounded-full lg:hidden"
                            >
                                {[
                                    '-translate-y-[4px]',
                                    'translate-y-[4px]',
                                ].map((apart, i) => (
                                    <span
                                        key={apart}
                                        className={cn(
                                            'absolute top-1/2 left-1/2 -mt-px -ml-3 h-0.5 w-6 rounded-full bg-current transition-[translate,rotate] duration-300',
                                            open
                                                ? i === 0
                                                    ? 'rotate-45'
                                                    : '-rotate-45'
                                                : apart,
                                        )}
                                    />
                                ))}
                            </button>
                        </div>
                    </div>

                    {/* On a small screen the links open out below the logo. */}
                    <div
                        id="site-menu"
                        inert={!open}
                        className={cn(
                            'grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:hidden',
                            open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                        )}
                    >
                        <div className="overflow-hidden">
                            <nav
                                aria-label="Main"
                                className="max-h-[calc(100svh-5rem)] overflow-y-auto px-5 pt-2 pb-7 sm:px-8"
                            >
                                {links.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        aria-current={
                                            path === link.href
                                                ? 'page'
                                                : undefined
                                        }
                                        onClick={() => setOpenOn(null)}
                                        className="block py-3 text-2xl font-bold tracking-tight text-navy aria-[current=page]:text-[#b84d05]"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <ButtonLink
                                    href={orderUrl}
                                    onClick={() => setOpenOn(null)}
                                    className="mt-5 w-full sm:hidden"
                                >
                                    Place an order
                                </ButtonLink>
                            </nav>
                        </div>
                    </div>
                </div>
            </header>
        </MotionConfig>
    );
}
