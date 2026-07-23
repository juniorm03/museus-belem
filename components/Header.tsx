import Link from 'next/link';

export default function Header() {
    return (
        <header className="border-b-3 border-museus-contraste bg-museus-primaria sticky top-0 z-50">
            <div className="w-full h-1 flex">
                <div className="flex-1 bg-museus-acento" />
                <div className="flex-1 bg-museus-acentoAlt" />
                <div className="flex-1 bg-museus-apoio" />
                <div className="flex-1 bg-museus-contraste" />
                <div className="flex-1 bg-museus-secundaria" />
            </div>
            <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-museus-fundo border-3 border-museus-acento" />
                    <span className="text-museus-fundoAlt font-bold text-xl uppercase">
                        Museus de Belém
                    </span>
                </div>
                
                <div className="hidden md:flex items-center gap-6">
                    <Link href="/museus" className="text-museus-fundoAlt font-bold hover:text-museus-secundaria transition-colors uppercase">
                        Museus
                    </Link>
                    <Link href="/" className="text-museus-fundoAlt font-bold hover:text-museus-acentoAlt transition-colors uppercase">
                        Quem somos
                    </Link>
                    <Link href="/" className="text-museus-fundoAlt font-bold hover:text-museus-apoio transition-colors uppercase">
                        Contato
                    </Link>
                </div>

            </nav>

        </header>
    );
}