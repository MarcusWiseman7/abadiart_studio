export default {
    name: 'about',
    title: 'About us',
    type: 'document',
    groups: [
        {
            name: 'media',
            title: 'Media',
        },
        {
            name: 'seo',
            title: 'SEO',
        },
    ],
    fields: [
        { name: 'title', title: 'Page title', type: 'localeString', group: 'seo' },
        { name: 'aboutUs', title: 'About us content', type: 'localeBlockContent' },
        {
            name: 'description',
            title: 'Description',
            type: 'string',
            description: 'Describe this page for SEO',
            group: 'seo',
        },
    ],
    preview: {
        select: {
            title: 'title.en',
        },
    },
};
