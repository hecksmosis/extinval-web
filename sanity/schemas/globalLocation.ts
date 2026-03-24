import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'globalLocation',
  title: 'Ubicación Global',
  type: 'document',
  fields: [
    defineField({ name: 'cityRegion', title: 'Ciudad / Región', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', title: 'Descripción', type: 'text', rows: 4 }),
    defineField({
      name: 'mapCoordinates',
      title: 'Coordenadas',
      type: 'object',
      fields: [
        defineField({ name: 'lat', title: 'Latitud', type: 'number', validation: (r) => r.required() }),
        defineField({ name: 'lng', title: 'Longitud', type: 'number', validation: (r) => r.required() })
      ]
    }),
    defineField({
      name: 'contactInfo',
      title: 'Contacto',
      type: 'object',
      fields: [
        defineField({ name: 'phone', title: 'Teléfono', type: 'string' }),
        defineField({ name: 'email', title: 'Email', type: 'string' }),
        defineField({ name: 'address', title: 'Dirección', type: 'text', rows: 2 })
      ]
    })
  ],
  preview: {
    select: { title: 'cityRegion', subtitle: 'description' }
  }
});
