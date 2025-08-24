export default {
    name: 'contact',
    title: 'Contact us',
    type: 'document',
    groups: [
        {
            name: 'form',
            title: 'Form',
        },
        {
            name: 'seo',
            title: 'SEO',
        },
    ],
    fields: [
        { name: 'title', title: 'Page title', type: 'localeString', group: 'seo' },
        {
            name: 'form',
            title: 'Contact form',
            type: 'object',
            group: 'form',
            fields: [
                {
                    name: 'headline',
                    title: 'Headline block',
                    type: 'object',
                    fields: [
                        {
                            name: 'title',
                            title: 'Title',
                            type: 'localeString',
                        },
                        {
                            name: 'subtitle',
                            title: 'Subtitle',
                            type: 'localeString',
                        },
                    ],
                },
                {
                    name: 'questions',
                    title: 'Questions',
                    type: 'array',
                    of: [
                        {
                            name: 'question',
                            type: 'object',
                            fields: [
                                {
                                    name: 'id',
                                    title: 'Question ID',
                                    type: 'string',
                                    readOnly: true,
                                    description: 'ID to reference question',
                                },
                                {
                                    name: 'label',
                                    title: 'Question label',
                                    type: 'localeString',
                                },
                                {
                                    name: 'placeholder',
                                    title: 'Question placeholder',
                                    type: 'localeString',
                                },
                                {
                                    name: 'required',
                                    title: 'Question required',
                                    type: 'boolean',
                                    // hidden: true,
                                },
                                {
                                    name: 'type',
                                    title: 'Question type',
                                    type: 'string',
                                    hidden: true,
                                },
                            ],
                        },
                    ],
                },
                {
                    name: 'details',
                    title: 'Details',
                    type: 'array',
                    of: [
                        {
                            name: 'detail',
                            type: 'localeString',
                        },
                    ],
                },
                {
                    name: 'formButtons',
                    title: 'Form buttons',
                    type: 'object',
                    fields: [
                        {
                            name: 'submit',
                            title: 'Submit',
                            type: 'localeString',
                        },
                    ],
                },
                {
                    name: 'validations',
                    title: 'Validation messages',
                    type: 'object',
                    fields: [
                        {
                            name: 'required',
                            title: 'Required',
                            type: 'localeString',
                        },
                        {
                            name: 'validEmail',
                            title: 'Not valid email address',
                            type: 'localeString',
                        },
                    ],
                },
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
