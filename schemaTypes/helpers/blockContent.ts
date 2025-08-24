// https://www.sanity.io/docs/studio/portable-text-editor-configuration

export default {
    title: 'Content',
    name: 'blockContent',
    type: 'array',
    of: [
        {
            type: 'block',
        },
        {
            type: 'mainImage',
        },
    ],
};
