import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { contentfulClient } from "@/lib/contentful";
import { IMuseu } from "@/types/contentful";
import { ArrowRight, Clock } from "lucide-react";

async function getMuseus() {
    const response = await contentfulClient.getEntries<IMuseu>({
        content_type: 'museu',
    });

    return response.items;
}

function tratamentoRichText(richTextObj: any): string {
    if (!richTextObj || !richTextObj.content) return "";

    return richTextObj.content
        .map((node: any) => {
            if (node.nodeType === "paragraph") {
                return node.content.map((subNode: any) => subNode.value).join("");
            }
            return "";
        })
        .join(" ");
}

export default async function Muses() {
    const museus = await getMuseus();

    return (
        <section className="py-4 md:py-6 max-w-7xl mx-auto">
            <div className="container mx-auto px-1">
                <div className="flex items-center gap-2 mb-6">
                    <h2 className="font-black uppercase tracking-wide text-5xl">
                        Museus
                    </h2>
                </div>

                <div className="grid gap-4 grid-cols-1">
                    {museus.map((museu) => {
                        const fields = museu.fields as any;
                        const nomeMuseu = fields.nomeDoMuseu || "Museu sem nome";
                        const thumbnailAsset = fields.thumbnail;
                        const fotoThumbail = thumbnailAsset.fields?.file?.url;
                        const descricaoMuseu = tratamentoRichText(fields.descricaoDoMuseu);

                        return (
                            <Card
                                key={museu.sys.id}
                                className="group overflow-hidden w-full flex flex-col md:flex-row border-4 border-museus-texto hover:-translate-x-1 hover:-translate-y-1 shadow-[4px_4px_0px_0px_rgba(28,27,24,1)] hover:shadow-[8px_8px_0px_0px_rgba(28,27,24,1)] transition-all bg-museus-acentoAlt"
                            >
                                <div className="w-full md:w-1/2 border-b-4 md:border-b-0 md:border-r-4 border-museus-texto">
                                    <AspectRatio ratio={16 / 9}>
                                        <div
                                            className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                                            style={{ backgroundImage: `url('https:${fotoThumbail}')` }}
                                        />
                                    </AspectRatio>
                                </div>

                                <CardContent className="p-5 w-full md:w-1/2 md:p-8 flex flex-col justify-center">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Badge variant="outline" className="text-museus-texto border-museus-texto">
                                            TESTE
                                        </Badge>
                                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                                            <Clock className="h-3 w-3" />
                                            Tempo de leitura
                                        </span>
                                    </div>

                                    <h3 className="font-black uppercase tracking-tight mb-2 group-hover:text-primary transition-colors text-2xl md:text-3xl leading-tight">
                                        {nomeMuseu}
                                    </h3>

                                    <p className="text-museus-texto/80 mb-4 line-clamp-2 text-sm leading-relaxed">
                                        {descricaoMuseu}
                                    </p>

                                    <Button variant="ghost" size="sm" className="gap-1 opacity-0 group-hover:opacity-100 transition-opacity w-fit bg-slate-50 border-2 border-museus-texto shadow-[2px_2px_0px_0px_rgba(28,27,24,1)]">
                                        Ler mais <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>

            </div>
        </section>
    );
}
