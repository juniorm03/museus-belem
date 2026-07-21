import Link from 'next/link';

export default function Header() {
    return (
        <header className="border-b-3 border-museus-acento bg-museus-primaria sticky top-0 z-50">
            <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-museus-fundo border-3 border-museus-acentoAlt" />
                    <span className="text-museus-fundoAlt font-bold text-xl uppercase">
                        Museus de Belém
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-6">
                    <Link href="/" className="text-museus-fundoAlt font-bold hover:text-museus-acento transition-colors uppercase">
                        Museus
                    </Link>
                    <Link href="/" className="text-museus-fundoAlt font-bold hover:text-museus-acento transition-colors uppercase">
                        Quem somos
                    </Link>
                    <Link href="/" className="text-museus-fundoAlt font-bold hover:text-museus-acento transition-colors uppercase">
                        Contato
                    </Link>
                </div>

            </nav>

        </header>
    );
}