export default {
    name: 'seo',
    title: 'Whole site SEO',
    type: 'document',
    fields: [
        { name: 'title', title: 'title', type: 'string', hidden: true },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
            description: 'Global description for the whole site, describe the site in paragraph form',
        },
    ],
    preview: {
        select: {
            title: 'title',
        },
    },
};
