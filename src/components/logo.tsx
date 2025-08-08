import Image from 'next/image';
import * as React from 'react';

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <Image 
        src="/logo.jpeg" 
        alt="The Shinnovation Co Logo" 
        width={40} 
        height={40}
        className={className}
        {...props}
    />
);

export default Logo;