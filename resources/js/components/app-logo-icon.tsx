import type { SVGAttributes } from 'react';
import { logoBox, logoShapes } from '@/site/logo';

/** The logo in one colour, for the login and account pages. */
export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox={`${logoBox.x} ${logoBox.y} ${logoBox.width} ${logoBox.height}`}
            xmlns="http://www.w3.org/2000/svg"
        >
            {logoShapes.map((shape) => (
                <path key={shape.d} fillRule="evenodd" d={shape.d} />
            ))}
        </svg>
    );
}
