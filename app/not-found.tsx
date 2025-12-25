import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
    return (
        <section className="h-screen w-screen flex flex-col items-center justify-center bg-gray-100">
            <h2 className="text-3xl">Página não encontrada</h2>
            <p>Desculpe, não conseguimos encontrar a página que você está procurando</p>
            <Link href="/">
                <Button className="mt-4">
                    <ArrowLeft />
                    Voltar para o início
                </Button>
            </Link>
        </section>
    )
}