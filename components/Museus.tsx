import { contentfulClient } from "@/lib/contentful";
import { IMuseu } from "@/types/contentful";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import Link from "next/link";
import { Sticker } from "./ui/sticker";

async function getMuseus() {
    const response = await contentfulClient.getEntries<IMuseu>({
        content_type: 'museu',
    });

    return response.items;
}


export default async function Museus() {
    const museus = await getMuseus();

    return (
        <section className="py-20">
            <div className="container mx-auto px-4">

                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl text-museus-texto font-black uppercase tracking-tight mb-4">
                        Museus catalogados por nós:
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {museus.map((museu) => {
                        const fields = museu.fields as any;
                        const nomeMuseu = fields.nomeDoMuseu || "Museu sem nome";
                        const thumbnailAsset = fields.thumbnail;
                        const fotoThumbail = thumbnailAsset.fields?.file?.url;

                        return (
                            <Card key={museu.sys.id} className="border-4 border-museus-texto bg-museus-fundo transition-all duration-200 group hover:-translate-x-2 hover:-translate-y-2 shadow-[4px_4px_0px_0px_rgba(28,27,24,1)] hover:shadow-[12px_12px_0px_0px_rgba(28,27,24,1)]">
                                <CardHeader className="bg-museus-contraste">
                                    <CardTitle className="uppercase text-center text-museus-texto">
                                        <Sticker tape size="lg" shadow="default" className="bg-museus-acento">
                                            {nomeMuseu}
                                        </Sticker>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-0 grow">
                                    <CardDescription className="relative h-48">
                                        {fotoThumbail ? (
                                            <img
                                                src={`https:${fotoThumbail}`}
                                                alt={`Foto do ${nomeMuseu}`}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-sm">
                                                Sem imagem disponível
                                            </div>
                                        )}
                                    </CardDescription>
                                </CardContent>
                                <CardFooter className="bg-museus-contraste flex justify-end items-end">
                                    <Button size="lg" animation="pulse" variant="secondary" className="bg-museus-apoio text-white border-2 border-museus-texto shadow-[4px_4px_0px_0px_rgba(28,27,24,1)]">
                                        <Link href="/" className="flex items-center gap-2 font-rotulos uppercase tracking-wider">
                                            Saiba mais!
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>


            </div>
        </section>
    );
}