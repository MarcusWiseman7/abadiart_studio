export default {
    name: 'press',
    title: 'Press',
    type: 'document',
    groups: [
        {
            name: 'content',
            title: 'Content',
        },
        {
            name: 'seo',
            title: 'SEO',
        },
    ],
    fields: [
        { name: 'title', title: 'Page title', type: 'localeString', group: 'seo' },
        {
            name: 'pressLinks',
            title: 'Press links',
            type: 'object',
            group: 'content',
            description: 'For links to press articles, provide section headline and URL links',
            fields: [
                { name: 'headline', title: 'Headline', type: 'localeString' },
                { name: 'links', type: 'array', of: [{ type: 'url' }] },
            ],
        },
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
