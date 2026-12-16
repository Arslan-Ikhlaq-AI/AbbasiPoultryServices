import { Component, Suspense, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';

let webgl: boolean | undefined;

function canDraw() {
    if (webgl === undefined) {
        const gl = document.createElement('canvas').getContext('webgl2');
        webgl = gl !== null;
        gl?.getExtension('WEBGL_lose_context')?.loseContext();
    }

    return webgl;
}

class Catch extends Component<
    { fallback: ReactNode; children: ReactNode },
    { failed: boolean }
> {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        return this.state.failed ? this.props.fallback : this.props.children;
    }
}

const noSubscription = () => () => {};

/** Loads a 3D scene in the browser only; shows `fallback` where 3D is not available. */
export default function LazyScene({
    children,
    fallback = null,
}: {
    children: ReactNode;
    fallback?: ReactNode;
}) {
    const support = useSyncExternalStore(
        noSubscription,
        () => (canDraw() ? 'yes' : 'no'),
        () => 'server',
    );

    if (support === 'server') {
        return null;
    }

    if (support === 'no') {
        return fallback;
    }

    return (
        <Catch fallback={fallback}>
            <Suspense fallback={null}>{children}</Suspense>
        </Catch>
    );
}
