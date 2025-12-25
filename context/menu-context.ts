'use client';

import { createContext, Dispatch, SetStateAction } from "react";

interface MenuContextValues {
    isOpen: boolean,
    setIsOpen: Dispatch<SetStateAction<boolean>>
}

export const MenuContext = createContext<MenuContextValues>({
    isOpen: false,
    setIsOpen: () => {}
});