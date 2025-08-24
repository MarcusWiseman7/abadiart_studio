export default {
    name: 'nav',
    title: 'Navigation',
    type: 'document',
    fields: [
        {
            name: 'navList',
            title: 'Navigation list',
            type: 'array',
            of: [
                {
                    name: 'link',
                    title: 'Link',
                    type: 'object',
                    fields: [
                        {
                            name: 'name',
                            title: 'Name',
                            type: 'localeString',
                        },
                        {
                            name: 'href',
                            title: 'URL',
                            type: 'string',
                            readOnly: true,
                        },
                    ],
                },
            ],
        },
        {
            name: 'previewTitle',
            type: 'string',
            hidden: true,
        },
    ],
    preview: {
        select: {
            title: 'previewTitle',
        },
    },
};
