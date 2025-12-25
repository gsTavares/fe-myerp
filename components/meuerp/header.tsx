'use client';

import { Bell, Menu, Search } from "lucide-react";
import { Input } from "../ui/input";
import { usePathname } from "next/navigation";
import { useContext } from "react";
import { MenuContext } from "@/context/menu-context";

export default function Header() {

    const pathname = usePathname();
    const { setIsOpen } = useContext(MenuContext);

    const formattedPathname = pathname.replaceAll("/", " > ").substring(2);

    function handleToggleMenu() {
        setIsOpen(prev => !prev);
    }

    return (
        <header className="bg-white p-4 flex flex-col lg:flex-row lg:items-center lg:relative">
            <div className="flex items-center">
                <Menu className="me-4 hover:cursor-pointer" onClick={handleToggleMenu} />
                <h3 className="font-semibold capitalize">{formattedPathname}</h3>
                <div className="h-8 w-8 rounded-full flex items-center justify-center bg-gray-100 ms-auto lg:hidden">
                    <Bell size={15} />
                </div>
            </div>
            <div className="flex gap-2 items-center mt-4 lg:mt-0 bg-gray-100 px-2 rounded-md lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:w-1/3">
                <Search size={20} />
                <Input className="shadow-none border-none focus-visible:ring-0" placeholder="Pesquisar" />

            </div>
            <div className="h-8 w-8 rounded-full lg:flex lg:items-center lg:justify-center bg-gray-100 hidden lg:ms-auto">
                <Bell size={15} />
            </div>
        </header>
    )
}