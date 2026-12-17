import type { MouseEvent } from 'react';

/** Takes the customer down to the order form, with the cursor already in that bird's box. */
export function startOrder(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const box = document.getElementById(id);

    if (!box) {
        return;
    }

    event.preventDefault();
    box.scrollIntoView({
        block: 'center',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
    });
    box.focus({ preventScroll: true });
}
