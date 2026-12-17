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
            {/* One path, so the rooster is cut out of the pin and shows what is behind it. */}
            <path
                fillRule="evenodd"
                d={logoShapes.map((shape) => shape.d).join('')}
            />
        </svg>
    );
}
