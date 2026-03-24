import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'serviceLine',
  title: 'Línea de Servicio',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Título', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'subtitle', title: 'Subtítulo', type: 'text', rows: 3 }),
    defineField({ name: 'heroImage', title: 'Imagen Hero', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'contentBlocks',
      title: 'Bloques de Contenido',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image', options: { hotspot: true } }]
    })
  ],
  preview: {
    select: { title: 'title', subtitle: 'subtitle', media: 'heroImage' }
  }
});
