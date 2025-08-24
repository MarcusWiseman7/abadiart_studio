export default {
    name: 'logo',
    title: 'Logo',
    type: 'document',
    fields: [
        { name: 'image', title: 'Image', type: 'image' },
        { name: 'title', title: 'Title', type: 'string', hidden: true },
    ],
    preview: {
        select: {
            title: 'title',
        },
    },
};
