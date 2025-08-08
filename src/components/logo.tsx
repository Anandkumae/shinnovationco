import * as React from 'react';
import Image from 'next/image';

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <Image
        src="/logo.png"
        alt="The Shinnovation Co Logo"
        width={40}
        height={40}
        className={className}
        {...props}
    />
);

export default Logo;
