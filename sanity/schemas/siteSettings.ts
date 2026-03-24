import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Configuración del Sitio',
  type: 'document',
  fields: [
    defineField({ name: 'emergencyPhone', title: 'Teléfono de Emergencia', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'hqAddress', title: 'Dirección HQ', type: 'text', rows: 2, validation: (r) => r.required() }),
    defineField({
      name: 'isoCertificationText',
      title: 'Texto certificación ISO',
      type: 'string',
      initialValue: 'ISO 9001:2015',
      validation: (r) => r.required()
    })
  ],
  preview: {
    select: { title: 'isoCertificationText', subtitle: 'emergencyPhone' }
  }
});
