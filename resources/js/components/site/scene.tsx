import { Canvas } from '@react-three/fiber';
import type { CanvasProps } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * A 3D canvas that fades in when ready, stops drawing while it is off screen,
 * and draws a single still frame for people who ask for reduced motion.
 */
export default function Scene({
    className,
    children,
    ...props
}: Omit<CanvasProps, 'onCreated'> & { className?: string }) {
    const box = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(true);
    const [ready, setReady] = useState(false);
    const [still] = useState(
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) =>
            setVisible(entry.isIntersecting),
        );

        if (box.current) {
            observer.observe(box.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={box}
            aria-hidden="true"
            className={cn(
                'transition-opacity duration-1000',
                ready ? 'opacity-100' : 'opacity-0',
                className,
            )}
        >
            <Canvas
                shadows
                flat
                dpr={[1, 1.75]}
                frameloop={still ? 'demand' : visible ? 'always' : 'never'}
                gl={{ antialias: true, alpha: true }}
                onCreated={() => setReady(true)}
                {...props}
            >
                {children}
            </Canvas>
        </div>
    );
}
