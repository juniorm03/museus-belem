import { createClient } from "contentful";

const spaceId = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;

if (!spaceId || !accessToken) {
    throw new Error("As variáveis de ambiente não foram configuradas")
}

export const contentfulClient = createClient({
    space: spaceId,
    accessToken: accessToken,
});
