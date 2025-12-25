'use client';

import dynamicIconImports from 'lucide-react/dynamicIconImports';
import dynamic from 'next/dynamic';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from 'react';

interface MenuItemProps {
    iconName?: keyof typeof dynamicIconImports,
    label: string,
    route: string,
    onClick?: () => void
}

export default function MenuItem({ iconName, label, route, onClick }: MenuItemProps) {

    const pathname = usePathname();
    const isCurrentRoute = route === pathname;

    // const LucideIcon = useMemo(() => {
    //     if (!iconName) return null;
    //     return dynamic(dynamicIconImports[iconName]);
    // }, [iconName]);

    return (
        <li
            data-is-current-route={isCurrentRoute} 
            className="py-2 px-4 data-[is-current-route=true]:bg-gray-100 hover:bg-gray-100 transition-colors"
        >
            <Link href={route} onClick={() => onClick?.()}>
                <div className="flex gap-2 items-center">
                    {/* {LucideIcon && <LucideIcon size={20} />} */}
                    {label}
                </div>
            </Link>
        </li>
    );
}