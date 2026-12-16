import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { birdColors } from '@/components/site/bird-colors';
import { ButtonLink } from '@/components/site/button-link';
import { Logo } from '@/components/site/logo';
import { cn } from '@/lib/utils';
import { home, services } from '@/routes';
import { birds, business } from '@/site/content';
import { links, orderUrl } from '@/site/links';

/** Written out in full so that Tailwind finds them. */
const panelTints = {
    broiler: 'hover:bg-peach',
    breeder: 'hover:bg-blush',
    layer: 'hover:bg-butter',
};

const slide = { type: 'spring', stiffness: 420, damping: 36 } as const;

/** A word that rolls over to a second copy of itself when the pointer arrives. */
function Roll({ children, still }: { children: string; still: boolean }) {
    return (
        <span className="relative block overflow-hidden">
            <span
                className={cn(
                    'block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                    !still && 'group-hover/tab:-translate-y-full',
                )}
            >
                {children}
            </span>
            <span
                aria-hidden="true"
                className={cn(
                    'absolute inset-0 block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                    !still && 'group-hover/tab:translate-y-0',
                )}
            >
                {children}
            </span>
        </span>
    );
}

/** What opens under "Services": the three birds, and a way to order them. */
function ServicesPanel({ onPick }: { onPick: () => void }) {
    return (
        <motion.div
            id="services-panel"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            // The gap above the card belongs to it, so the pointer can cross without closing it.
            className="absolute top-full left-1/2 w-[41rem] origin-top -translate-x-1/2 pt-4"
        >
            <div className="grid grid-cols-[1.25fr_1fr] gap-2 rounded-[2.25rem] bg-white p-2.5 text-ink shadow-[0_30px_60px_-24px_rgb(10_28_66/0.55)]">
                <ul className="grid gap-1">
                    {birds.map((bird) => (
                        <li key={bird.kind}>
                            <Link
                                href={`${services.url()}#${bird.kind}`}
                                onClick={onPick}
                                className={cn(
                                    'group flex items-center gap-4 rounded-full p-2.5 pr-6 transition-colors duration-200',
                                    panelTints[bird.kind],
                                )}
                            >
                                <img
                                    src={`/images/birds/${bird.kind}.webp`}
                                    alt=""
                                    width={1000}
                                    height={1000}
                                    className={cn(
                                        'size-16 rounded-full object-cover ring-3 transition-transform duration-300 group-hover:scale-105',
                                        birdColors[bird.kind].ring,
                                    )}
                                />
                                <span>
                                    <span className="block text-xl font-bold text-navy">
                                        {bird.name}
                                    </span>
                                    <span className="text-[0.95rem] text-steel">
                                        {bird.line}
                                    </span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link
                    href={orderUrl}
                    onClick={onPick}
                    className="group relative isolate flex flex-col justify-end overflow-hidden rounded-[1.75rem] bg-navy-deep p-6 text-white"
                >
                    <img
                        src="/images/farm/house.webp"
                        alt=""
                        className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep via-navy-deep/60 to-transparent" />
                    <span className="text-xl leading-snug font-bold">
                        Order for today or tomorrow
                    </span>
                </Link>
            </div>
        </motion.div>
    );
}

/** The links on a wide screen. One round tab slides to the page you are on, and a pale one follows the pointer. */
function Tabs({ path, solid }: { path: string; solid: boolean }) {
    const nav = useRef<HTMLElement>(null);
    const caret = useRef<HTMLButtonElement>(null);
    const [pointed, setPointed] = useState<string | null>(null);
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
            if (!nav.current?.contains(event.target as Node)) {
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
        <nav
            ref={nav}
            aria-label="Main"
            onPointerLeave={(event) => {
                if (event.pointerType === 'mouse') {
                    setPointed(null);
                    setPanel(false);
                }
            }}
            className="relative hidden lg:block"
        >
            <ul
                className={cn(
                    'isolate flex items-center rounded-full p-1 text-[0.95rem] font-semibold ring-1 transition-colors duration-500 ring-inset',
                    solid
                        ? 'bg-mist ring-transparent'
                        : 'bg-white/10 ring-white/15',
                )}
            >
                {links.map((link) => {
                    const current = path === link.href;
                    const opens = link.href === services.url();

                    return (
                        <li
                            key={link.href}
                            onPointerEnter={(event) => {
                                if (event.pointerType === 'mouse') {
                                    setPointed(link.href);
                                    setPanel(opens);
                                }
                            }}
                            className={cn(
                                'group/tab relative flex h-11 items-center transition-colors duration-150',
                                current
                                    ? 'text-ink'
                                    : solid
                                      ? 'text-navy'
                                      : 'text-white',
                            )}
                        >
                            <AnimatePresence>
                                {pointed === link.href && !current && (
                                    <motion.span
                                        layoutId="pointed-tab"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={slide}
                                        style={{ borderRadius: 22 }}
                                        className={cn(
                                            'absolute inset-0',
                                            solid
                                                ? 'bg-navy/10'
                                                : 'bg-white/15',
                                        )}
                                    />
                                )}
                            </AnimatePresence>
                            {current && (
                                <motion.span
                                    layoutId="current-tab"
                                    transition={slide}
                                    style={{ borderRadius: 22 }}
                                    className="absolute inset-0 bg-linear-to-r from-flame to-gold shadow-[0_8px_20px_-8px_rgb(246_116_18/0.9)]"
                                />
                            )}
                            {/* Above every tab, so a sliding tab passes behind the words. */}
                            <Link
                                href={link.href}
                                aria-current={current ? 'page' : undefined}
                                onClick={() => setPanel(false)}
                                className={cn(
                                    'relative z-10 flex h-full items-center rounded-full pl-5',
                                    opens ? 'pr-1' : 'pr-5',
                                )}
                            >
                                <Roll still={current}>{link.label}</Roll>
                            </Link>
                            {opens && (
                                <button
                                    ref={caret}
                                    type="button"
                                    aria-label="Show the services"
                                    aria-expanded={panel}
                                    aria-controls="services-panel"
                                    onClick={() => setPanel(!panel)}
                                    className="relative z-10 mr-2.5 grid size-7 place-items-center rounded-full"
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
                        </li>
                    );
                })}
            </ul>
            <AnimatePresence>
                {panel && <ServicesPanel onPick={() => setPanel(false)} />}
            </AnimatePresence>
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
    // Every page opens on navy. The bar is dark glass over it, and white everywhere else.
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
            <motion.header
                layoutRoot
                className={cn(
                    'pointer-events-none fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                    solid ? 'px-3 pt-3 sm:px-6' : 'px-3 pt-3 sm:px-8 sm:pt-5',
                )}
            >
                <div
                    aria-hidden="true"
                    onClick={() => setOpenOn(null)}
                    className={cn(
                        'fixed inset-0 -z-10 bg-navy-deep/50 transition-opacity duration-300 lg:hidden',
                        open ? 'pointer-events-auto opacity-100' : 'opacity-0',
                    )}
                />
                <div
                    className={cn(
                        'rim drop pointer-events-auto relative mx-auto rounded-[2.125rem] p-2.5 transition-[max-width,background-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                        solid
                            ? 'max-w-[68rem] bg-white shadow-[0_22px_50px_-22px_rgb(10_28_66/0.55)]'
                            : 'max-w-[76rem] bg-navy-deep/50 backdrop-blur-xl',
                    )}
                >
                    <div className="flex items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
                        <Link
                            href={home()}
                            aria-label={`${business.name}, home page`}
                            className="group/logo flex justify-self-start rounded-full pr-4"
                        >
                            <Logo tone={solid ? 'navy' : 'white'} />
                        </Link>

                        <Tabs path={path} solid={solid} />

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
                                className={cn(
                                    'relative size-12 rounded-full text-white transition-colors duration-500 lg:hidden',
                                    solid ? 'bg-navy' : 'bg-white/15',
                                )}
                            >
                                {[
                                    '-translate-y-[3.5px]',
                                    'translate-y-[3.5px]',
                                ].map((apart, i) => (
                                    <span
                                        key={apart}
                                        className={cn(
                                            'absolute top-1/2 left-1/2 -mt-px -ml-2.5 h-0.5 w-5 rounded-full bg-current transition-transform duration-300',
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

                    {/* On a small screen the bar itself opens up to show the links. */}
                    <div
                        id="site-menu"
                        inert={!open}
                        className={cn(
                            'grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:hidden',
                            open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                        )}
                    >
                        <div className="overflow-hidden">
                            <nav
                                aria-label="Main"
                                className="max-h-[calc(100svh-7rem)] overflow-y-auto rounded-[1.75rem] pt-3"
                            >
                                {links.map((link, i) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        aria-current={
                                            path === link.href
                                                ? 'page'
                                                : undefined
                                        }
                                        onClick={() => setOpenOn(null)}
                                        style={{
                                            transitionDelay: open
                                                ? `${60 + i * 45}ms`
                                                : '0ms',
                                        }}
                                        className={cn(
                                            'group flex items-center justify-between rounded-full py-2.5 pr-2.5 pl-6 text-xl font-bold text-navy transition-[opacity,translate] duration-500 aria-[current=page]:bg-linear-to-r aria-[current=page]:from-flame aria-[current=page]:to-gold aria-[current=page]:text-ink motion-reduce:transition-none',
                                            !open && 'translate-y-3 opacity-0',
                                        )}
                                    >
                                        {link.label}
                                        <span
                                            aria-hidden="true"
                                            className="grid size-10 place-items-center rounded-full bg-mist text-navy group-aria-[current=page]:bg-white"
                                        >
                                            <ArrowUpRight className="size-5" />
                                        </span>
                                    </Link>
                                ))}
                                <ButtonLink
                                    href={orderUrl}
                                    onClick={() => setOpenOn(null)}
                                    className="mt-3 w-full sm:hidden"
                                >
                                    Place an order
                                </ButtonLink>
                            </nav>
                        </div>
                    </div>
                </div>
            </motion.header>
        </MotionConfig>
    );
}
