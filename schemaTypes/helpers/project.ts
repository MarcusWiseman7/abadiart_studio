export default {
    name: 'project',
    title: 'Project',
    type: 'object',
    fields: [
        { name: 'title', title: 'Title', type: 'localeString' },
        { name: 'summary', title: 'Summary', type: 'localeBlockContent' },
        { name: 'description', title: 'Description', type: 'localeBlockContent' },
    ],
    preview: {
        select: {
            title: 'title.en',
        },
    },
};
