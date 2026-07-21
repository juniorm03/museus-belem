import { Asset, EntryFields } from "contentful";

export interface IMuseu {
    contentTypeId: 'museu';
    fields: {
        nomedoMuseu: EntryFields.Text,
        slug: EntryFields.Text,
        thumbnail: Asset, // O contentful usa o termo asset para arquivos e imagens
        imagemDeDestaque: Asset,
        descricaoDoMuseu: EntryFields.RichText,
        galeriaDoMuseu: Asset[], //Aqui é uma lista (array) de um campo de galeria
        localizacaoDoMuseu: EntryFields.Location,
    },
};
