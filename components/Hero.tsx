import { MousePointerClick, Sparkles } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { EyeShape, ScribbleCircle, SpeechBubble, WaveShape } from "./ui/shapes";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative overflow-hidden border-b-3 border-museus-texto bg-museus-acento/20">
            <div className="absolute inset-0 grid-pattern opacity-30" />
            <div className="absolute top-0 left-0 w-32 h-32 bg-museus-acentoAlt/30 border-r-3 border-b-3 border-museus-texto hidden lg:block" />
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-museus-acento/30 border-l-3 border-t-3 border-museus-texto hidden lg:block" />
            <div className="container mx-auto px-4 py-20 md:py-32 relative">
                <div className="max-w-3xl mx-auto text-center">
                    <Badge variant="accent" className="mb-6 shadow-[3px_3px_0px_rgba(28,27,24,1)] border-2 border-museus-texto bg-museus-apoio text-museus-fundoAlt">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Explore Belém!
                    </Badge>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight mb-6">
                        Conheça nossos{' '}
                        <span className="bg-museus-contraste text-museus-texto px-3 py-1 border-3 border-museus-secundaria inline-block transform -rotate-2 mt-2">
                            Museus
                        </span>
                    </h1>
                    <p className="text-xl text-museus-texto mb-8 max-w-2xl mx-auto">
                        Além dos espaços museais disponíveis na metrópole da Amazônia, também reunimos outras opções culturais da cidade!
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button size="lg" animation="pulse" variant="secondary" className="bg-museus-secundaria text-white border-2 border-museus-texto shadow-[4px_4px_0px_0px_rgba(28,27,24,1)]">
                            <Link href="/museus" className="flex items-center gap-2 font-rotulos uppercase tracking-wider">
                                Confira aqui!
                                <MousePointerClick className="h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>

                <EyeShape
                    size={100}
                    strokeWidth={3}
                    className="absolute top-10 left-10 stroke-museus-texto text-museus-fundo hidden lg:block animate-brutal-wiggle"
                />
                <div className="absolute bottom-10 right-30 hidden lg:flex items-center justify-center w-32.5 h-32.5">

                    <SpeechBubble
                        size={130}
                        strokeWidth={3}
                        className="absolute inset-0 stroke-museus-texto text-museus-fundo w-full h-full animate-brutal-wiggle"
                    />

                    <p className="relative z-10 text-museus-texto font-bold pb-4 animate-brutal-wiggle">
                        Ulha!
                    </p>

                </div>
                <WaveShape size={100} strokeWidth={3} className="absolute top-20 right-10 stroke-museus-texto text-museus-acentoAlt transform -rotate-6 hidden lg:block" />
                <ScribbleCircle size={100} strokeWidth={3} className="absolute bottom-20 left-10 stroke-museus-texto text-museus-primaria transform -rotate-6 hidden lg:block" />
            </div>
        </section>
    );
}