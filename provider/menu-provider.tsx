'use client'

import { MenuContext } from "@/context/menu-context";
import { PropsWithChildren, useState } from "react";

export default function MenuProvider({ children }: PropsWithChildren) {

    const [isOpen, setIsOpen] = useState(false);

    return(
        <MenuContext.Provider value={{ isOpen, setIsOpen }}>
            {children}
        </MenuContext.Provider>
    )

}