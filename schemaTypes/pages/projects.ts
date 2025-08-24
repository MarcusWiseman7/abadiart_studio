export default {
    name: 'projects',
    title: 'The Linking Line',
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
        {
            name: 'introduction',
            title: 'Introduction',
            description: 'Introduction to Linking Lines',
            type: 'localeBlockContent'
        },
        {
            name: 'projects',
            title: 'Chapters',
            description: 'List of Chapters (projects)',
            type: 'array',
            of: [
                {
                    name: 'project',
                    type: 'project',
                },
            ],
        },
        {
            name: 'misc',
            title: 'Misc translations',
            type: 'array',
            of: [
                {
                    name: 'translation',
                    type: 'object',
                    fields: [
                        {
                            name: 'name',
                            title: 'Name',
                            type: 'string',
                        },
                        {
                            name: 'localeString',
                            title: 'Text',
                            type: 'localeString',
                        },
                    ],
                },
            ],
        },
        { name: 'title', title: 'Page title', type: 'localeString', group: 'seo' },
        {
            name: 'description',
            title: 'Page Description',
            type: 'string',
            description: 'Describe this page for SEO',
            group: 'seo',
        },
    ],
    preview: {
        prepare() {
            return {
                title: 'The Linking Line',
                subtitle: 'Projects'
            }
        }
    }
};
