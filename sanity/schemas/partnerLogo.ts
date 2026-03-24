import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'partnerLogo',
  title: 'Logo de Partner',
  type: 'document',
  fields: [
    defineField({ name: 'companyName', title: 'Nombre de la empresa', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'logoImage', title: 'Logo', type: 'image', options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          { title: 'IACS', value: 'iacs' },
          { title: 'OEM', value: 'oem' }
        ],
        layout: 'radio'
      },
      validation: (r) => r.required()
    })
  ],
  preview: {
    select: { title: 'companyName', subtitle: 'category', media: 'logoImage' }
  }
});
