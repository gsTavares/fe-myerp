import Container from "@/components/meuerp/container";
import Header from "@/components/meuerp/header";
import MenuProvider from "@/provider/menu-provider";
import type { Metadata } from "next";
import Menu from "@/components/meuerp/menu";

export const metadata: Metadata = {
    title: "Meu ERP",
    description: "Um ERP criado para lidar de forma simplificada com as operações mais comuns presentes do dia a dia de uma empresa",
};

export default function MeuErpLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <main className="flex">
            <MenuProvider>
                <Menu />

                <div className="bg-gray-100 w-full">
                    <Header />

                    <Container>
                        {children}
                    </Container>
                </div>
            </MenuProvider>
        </main>
    );
}
