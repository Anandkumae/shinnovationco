import Image from 'next/image';
import * as React from 'react';
import { cn } from '@/lib/utils';

const Logo = ({ className, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <div className={cn("bg-white/80 rounded-full p-1", className)}>
        <Image
            src="https://firebasestorage.googleapis.com/v0/b/service-hub-nmwgi.firebasestorage.app/o/logo.jpeg?alt=media&token=2204a7db-6e81-4f38-8862-6880dd180534"
            alt="The Shinnovation Co Logo"
            width={100}
            height={100}
            className="rounded-full"
            {...props}
        />
    </div>
);

export default Logo;
