export default {
    name: 'home',
    title: 'Home',
    type: 'document',
    groups: [
        {
            name: 'media',
            title: 'Media',
        },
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
        { name: 'missionStatement', title: 'Mission statement', type: 'localeBlockContent', group: 'content' },
        { name: 'desktopImages', title: 'Desktop images', type: 'imageGallery', group: 'media' },
        { name: 'mobileImages', title: 'Mobile images', type: 'imageGallery', group: 'media' },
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
