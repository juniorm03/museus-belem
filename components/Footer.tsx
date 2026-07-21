import Link from "next/link";

export default function Footer() {
    const anoAtual = new Date().getFullYear();

    return (
        <footer className="py-12 bg-museus-primaria text-museus-fundoAlt">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    <div>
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
                    <div>
                        <h4 className="font-bold text-museus-fundoAlt uppercase mb-4">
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
                        <h4 className="font-bold text-museus-fundoAlt uppercase mb-4">
                            Navegação
                        </h4>
                        <ul className="space-y-2">
                            <Link href="/" className="block text-museus-fundoAlt font-bold hover:text-museus-acento transition-colors uppercase">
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
                <div className="border-t border-museus-fundo/20 pt-8 text-center text-museus-fundoAlt/50">
                    <p>&copy; {anoAtual} - Museus de Belém. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
