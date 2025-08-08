import * as React from 'react';

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
        className={className}
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <g>
            <path d="M 50,5 A 45,45 0 1 1 50,95 A 45,45 0 1 1 50,5 Z" fill="hsl(var(--primary))" />
            <path d="M 50,15 A 35,35 0 1 1 50,85 A 35,35 0 1 1 50,15 Z" fill="hsl(var(--secondary))" />
            <text x="50" y="60" textAnchor="middle" fontSize="40" fill="white" fontFamily="sans-serif">S</text>
        </g>
    </svg>
);

export default Logo;
