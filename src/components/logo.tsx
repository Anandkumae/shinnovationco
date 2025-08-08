import * as React from 'react';

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M14.5 12H20a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h.5" />
      <path d="M9.5 12H4a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-.5" />
      <path d="M12 18V2" />
      <path d="M12 2a4.5 4.5 0 0 0-4.5 4.5c0 2.22 1.2 4.14 3 5.19" />
      <path d="M12 2a4.5 4.5 0 0 1 4.5 4.5c0 2.22-1.2 4.14-3 5.19" />
    </svg>
);

export default Logo;
