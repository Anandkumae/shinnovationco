import * as React from 'react';

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        {...props}
    >
        <path
            fillRule="evenodd"
            d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z"
            clipRule="evenodd"
        />
        <path d="M15.4 8.2a.5.5 0 00-.7-.7L12 9.3 9.3 8.2a.5.5 0 00-.7.7L11.3 12l-2.7 3.1a.5.5 0 00.7.7L12 14.7l2.7 1.1a.5.5 0 00.7-.7L12.7 12l2.7-3.8z" />
        <path d="M12.5 4.5c-2.3 0-4.2 1.9-4.2 4.2 0 1.2.5 2.3 1.4 3.1l-.7 2.3 2.3-.7c.8.4 1.7.6 2.7.6 2.3 0 4.2-1.9 4.2-4.2s-1.9-4.2-4.2-4.2zM12 11a.5.5 0 01-.5-.5v-3a.5.5 0 011 0v3a.5.5 0 01-.5.5zm0 2a.5.5 0 01-.5-.5v-1a.5.5 0 011 0v1a.5.5 0 01-.5.5z" />
    </svg>
);

export default Logo;
