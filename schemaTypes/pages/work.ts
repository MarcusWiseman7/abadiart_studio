export default {
    name: 'work',
    title: 'Work with us',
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
        { name: 'bio', title: 'Work with us content', type: 'localeBlockContent' },
        { name: 'images', title: 'Images', type: 'imageGallery', group: 'media' },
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
