export default {
    name: 'elPadrino',
    title: 'Tree adoption form',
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
            title: 'Form',
            type: 'object',
            group: 'form',
            fields: [
                { name: 'heroImage', title: 'Top image', type: 'mainImage' },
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
                        {
                            name: 'finePrint',
                            title: 'Fine print',
                            type: 'localeString',
                        },
                    ],
                },
                {
                    name: 'formSteps',
                    title: 'Form steps',
                    description: 'This form has 4 steps',
                    type: 'array',
                    of: [
                        {
                            name: 'formStep',
                            type: 'object',
                            fields: [
                                {
                                    name: 'title',
                                    title: 'Title',
                                    type: 'string',
                                },
                                {
                                    name: 'formStepBlocks',
                                    title: 'Info and questions on this step',
                                    type: 'array',
                                    of: [
                                        {
                                            name: 'stepBlock',
                                            type: 'object',
                                            fields: [
                                                {
                                                    name: 'what',
                                                    title: 'Which block type',
                                                    type: 'string',
                                                    hidden: true,
                                                    description: `"question" or "info" only`,
                                                },
                                                {
                                                    name: 'title',
                                                    title: 'Info title',
                                                    type: 'localeString',
                                                },
                                                {
                                                    name: 'highlightedTitle',
                                                    title: 'Highlight title',
                                                    type: 'boolean',
                                                    hidden: true,
                                                },
                                                {
                                                    name: 'text',
                                                    title: 'Info text paragraphs',
                                                    type: 'array',
                                                    of: [
                                                        {
                                                            name: 'paragraph',
                                                            type: 'localeString',
                                                        },
                                                    ],
                                                },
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
                                                    hidden: true,
                                                },
                                                {
                                                    name: 'type',
                                                    title: 'Question type',
                                                    type: 'string',
                                                    hidden: true,
                                                },
                                                {
                                                    name: 'images',
                                                    title: 'Images in this block',
                                                    type: 'array',
                                                    of: [{ name: 'blockImage', type: 'mainImage' }],
                                                },
                                                {
                                                    name: 'radioOptions',
                                                    title: 'Choice options',
                                                    description:
                                                        'If question has options to select, these are the options',
                                                    type: 'array',
                                                    of: [
                                                        {
                                                            name: 'radioOption',
                                                            type: 'localeString',
                                                        },
                                                    ],
                                                },
                                            ],
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    name: 'paymentDetails',
                    title: 'Payment details',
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
                            name: 'next',
                            title: 'Next',
                            type: 'localeString',
                        },
                        {
                            name: 'back',
                            title: 'Back',
                            type: 'localeString',
                        },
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
                        {
                            name: 'availableTreeId',
                            title: 'Not available tree ID',
                            type: 'localeString',
                        },
                        {
                            name: 'treeIdNAN',
                            title: 'Tree ID not a number',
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
