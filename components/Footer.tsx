import Link from "next/link";
import { Separator } from './ui/separator';

export default function Footer() {
    const anoAtual = new Date().getFullYear();

    return (
        <footer className="py-12 bg-museus-primaria text-museus-fundoAlt border-t-3 border-museus-texto">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div className="border-r-3 border-museus-texto">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-museus-fundo border-3 border-museus-acentoAlt" />
                            <span className="text-museus-fundoAlt font-bold text-xl uppercase">
                                Museus de Belém
                            </span>
                        </div>
                        <p className="text-museus-fundoAlt uppercase">
                            Um guia cultural independente, mapeamos, divulgamos e valorizamos os espaços museais e culturais de Belém.
                        </p>
                    </div>
                    <div className="border-r-3 border-museus-texto">
                        <h4 className="font-bold text-museus-apoio uppercase mb-4">
                            Links úteis
                        </h4>
                        <ul className="space-y-2">
                            <Link href="/" className="block text-museus-fundoAlt font-bold hover:text-museus-acento transition-colors uppercase">
                                Secult
                            </Link>
                            <Link href="/" className="block text-museus-fundoAlt font-bold hover:text-museus-acento transition-colors uppercase">
                                Prefeitura de Belém
                            </Link>
                            <Link href="/" className="block text-museus-fundoAlt font-bold hover:text-museus-acento transition-colors uppercase">
                                Governo do Pará
                            </Link>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-museus-apoio uppercase mb-4">
                            Navegação
                        </h4>
                        <ul className="space-y-2">
                            <Link href="/museus" className="block text-museus-fundoAlt font-bold hover:text-museus-acento transition-colors uppercase">
                                Museus
                            </Link>
                            <Link href="/" className="block text-museus-fundoAlt font-bold hover:text-museus-acento transition-colors uppercase">
                                Quem somos
                            </Link>
                            <Link href="/" className="block text-museus-fundoAlt font-bold hover:text-museus-acento transition-colors uppercase">
                                Contato
                            </Link>
                        </ul>
                    </div>

                </div>
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <Separator className="w-full" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-museus-primaria px-2 text-museus-texto font-bold">
                            &copy; Museus de Belém - {anoAtual}. Todos os direitos reservados.
                        </span>
                    </div>
                </div>
                
            </div>
        </footer>
    );
}
