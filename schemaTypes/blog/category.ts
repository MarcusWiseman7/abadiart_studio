export default {
    name: 'category',
    title: 'Post Categories',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Title',
            type: 'localeString',
        },
        {
            name: 'description',
            title: 'Description',
            type: 'localeText',
        },
    ],
    preview: {
        select: {
            title: 'title',
        },
    },
};
