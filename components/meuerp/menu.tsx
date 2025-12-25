'use client'

import { MenuContext } from "@/context/menu-context";
import { cn } from "@/lib/utils";
import { ArrowLeftFromLine, LogOut, Settings } from "lucide-react";
import Link from "next/link";
import { useContext } from "react";
import { Button } from "../ui/button";
import MenuItem from "./menu-item";

export default function Menu() {

    const { isOpen, setIsOpen } = useContext(MenuContext);

    console.log(isOpen);

    function handleCloseMenu() {
        setIsOpen(false);
    }

    return (
        <nav className={cn("flex flex-col h-screen bg-white shadow-xl absolute z-10 w-[calc(100svw-30%)] lg:w-[calc(100svw-85%)] transition-transform", isOpen ? "" : "lg:-translate-x-[calc(100svw-85%)] -translate-x-[calc(100svw-30%)]")}>
            <header className="flex justify-between items-center">
                <h1 className="font-bold px-4 pt-5">MeuERP</h1>
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mt-4 me-4 hover:cursor-pointer" onClick={handleCloseMenu}>
                    <ArrowLeftFromLine className="" size={15} />
                </div>
            </header>

            <ul className="my-5">
                <MenuItem
                    onClick={handleCloseMenu}
                    iconName="home"
                    label="Página inicial"
                    route="/meuerp" />
            </ul>


            <section className="max-h-[80%] overflow-y-auto">
                <section>
                    <h2 className="font-semibold px-4 mb-4">Fiscal</h2>

                    <ul>
                        <MenuItem
                            onClick={handleCloseMenu}
                            label="Inclusão NFE"
                            route="/meuerp/fiscal/inclusao" />
                        <MenuItem
                            onClick={handleCloseMenu}
                            label="Produtos"
                            route="/meuerp/fiscal/produtos" />
                        <MenuItem
                            onClick={handleCloseMenu}
                            label="Serviços"
                            route="/meuerp/fiscal/servicos" />
                        <MenuItem
                            onClick={handleCloseMenu}
                            label="Fornecedores"
                            route="/meuerp/fiscal/fornecedores" />
                        <MenuItem
                            onClick={handleCloseMenu}
                            label="Contas a pagar"
                            route="/meuerp/fiscal/contas-pagar" />
                        <MenuItem
                            onClick={handleCloseMenu}
                            label="Contas a receber"
                            route="/meuerp/fiscal/contas-receber" />
                    </ul>
                </section>

                <section className="mt-4">
                    <h2 className="font-semibold px-4 mb-4">Configurações</h2>

                    <ul>
                        <MenuItem
                            onClick={handleCloseMenu}
                            label="Usuários"
                            route="/meuerp/configuracoes/usuarios" />
                        <MenuItem
                            onClick={handleCloseMenu}
                            label="Empresas"
                            route="/meuerp/configuracoes/empresas" />
                    </ul>
                </section>
            </section>

            <footer className="mt-auto p-4">
                <section className="flex gap-2 items-center">
                    <div className="h-10 w-10 rounded-full flex items-center justify-center bg-gray-100">
                        GS
                    </div>
                    <div className="flex flex-col">
                        <p>Gustavo Tavares</p>
                        <small>Administrador</small>
                    </div>
                </section>
                <section className="flex gap-2 mt-4">
                    <Button variant="ghost">
                        <Settings /> Opções
                    </Button>
                    <Link href="/">
                        <Button variant="ghost">
                            <LogOut /> Sair
                        </Button>
                    </Link>
                </section>
            </footer>
        </nav>
    )
}