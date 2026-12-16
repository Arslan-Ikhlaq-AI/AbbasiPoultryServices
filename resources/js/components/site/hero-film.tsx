import { useEffect, useRef } from 'react';

/**
 * The film behind the opening: the poultry house, then trucks on a mountain
 * road. Cut from clips on Pexels, free for commercial use: 39703648 and
 * 39703635 by Media Dung, 17615358 by Luan Gonçalves.
 *
 * It plays without end. People who ask their device for less motion or less
 * data see its first picture.
 */
export default function HeroFilm() {
    const film = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const { connection } = navigator as Navigator & {
            connection?: { saveData?: boolean };
        };

        if (
            connection?.saveData ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        const play = () => {
            if (!document.hidden) {
                film.current?.play().catch(() => {});
            }
        };
        play();
        // A browser may stop the film in a hidden tab, and a phone saving battery waits for a touch.
        document.addEventListener('visibilitychange', play);
        window.addEventListener('pointerdown', play);

        return () => {
            document.removeEventListener('visibilitychange', play);
            window.removeEventListener('pointerdown', play);
        };
    }, []);

    return (
        <video
            ref={film}
            muted
            loop
            playsInline
            preload="metadata"
            poster="/video/supply.webp"
            aria-hidden="true"
            tabIndex={-1}
            className="settle absolute inset-0 size-full object-cover object-[20%_50%] lg:object-left"
        >
            <source
                src="/video/supply-tall.mp4"
                type="video/mp4"
                media="(max-width: 767px) and (orientation: portrait)"
            />
            <source src="/video/supply.mp4" type="video/mp4" />
        </video>
    );
}
