export default {
    name: 'imageGallery',
    type: 'object',
    title: 'Gallery',
    fields: [
        {
            name: 'images',
            type: 'array',
            title: 'Images',
            of: [
                {
                    name: 'mainImage',
                    type: 'mainImage',
                    title: 'Image',
                },
            ],
            options: {
                layout: 'grid',
            },
        },
    ],
};
