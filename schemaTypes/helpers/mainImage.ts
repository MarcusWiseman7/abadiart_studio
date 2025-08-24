export default {
    name: 'mainImage',
    title: 'Image',
    type: 'image',
    options: {
        hotspot: true,
    },
    fields: [
        {
            name: 'alt',
            title: 'Alternative text',
            type: 'string',
            description:
                'Required, important for SEO and accessibility, very short description of what is in the image',
        },
        {
            name: 'caption',
            title: 'Caption',
            description: 'Not required, but nice to have',
            type: 'string',
        },
        {
            name: 'keepOriginalSize',
            title: 'Keep original size',
            description: 'Never render image bigger than their original size',
            type: 'boolean',
            hidden: false,
            initialValue: false,
        },
    ],
    preview: {
        select: {
            imageUrl: 'asset.url',
            title: 'caption',
        },
    },
};
