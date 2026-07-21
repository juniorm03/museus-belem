import { contentfulClient } from "@/lib/contentful";
import { IMuseu } from "@/types/contentful";
import { Badge } from "./ui/badge";

async function getMuseus() {
    const response = await contentfulClient.getEntries<IMuseu>({
        content_type: 'museu',
    });

    return response.items;
}

export default async function Museus() {
    const museus = await getMuseus();

    return (
        <section className="py-20 border-b-3 border-museus-texto">
            <div className="container mx-auto px-4">

                <div className="text-center mb-16">
                    <Badge variant="outline" className="mb-4 shadow-black">
                        Visão geral
                    </Badge>
                    <h2 className="text-3xl md:text-5xl text-museus-texto font-black uppercase tracking-tight mb-4">
                        Museus catalogados por nós:
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {museus.map((museu) => {
                        const thumbnailAsset = museu.fields.thumbnail as any;
                        const fotoThumbail = thumbnailAsset.fields?.file?.url;

                        return (
                            <article
                                key={museu.sys.id}
                                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-slate-100 flex flex-col"
                            >
                                <div className="relative h-48">
                                    {fotoThumbail ? (
                                        <img
                                            src={`https:${fotoThumbail}`}
                                            alt={`Foto do ${museu.fields.nomedoMuseu}`}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-sm">
                                            Sem imagem disponível
                                        </div>
                                    )}
                                </div>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    );
}