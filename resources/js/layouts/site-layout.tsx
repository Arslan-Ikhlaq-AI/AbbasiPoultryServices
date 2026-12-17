import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import SiteFooter from '@/components/site/site-footer';
import SiteHeader from '@/components/site/site-header';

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
                <SiteFooter />
            </div>
        </MotionConfig>
    );
}
