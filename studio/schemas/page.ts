import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'page',
  title: 'Seite',
  type: 'document',
  fields: [
    defineField({
      name: 'heroHeadline',
      title: 'Hero: Überschrift',
      type: 'string',
      description: 'Die große Überschrift ganz oben auf der Seite',
    }),
    defineField({
      name: 'heroSubline',
      title: 'Hero: Unterzeile',
      type: 'text',
      rows: 2,
      description: 'Der kurze Satz unter der Überschrift',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero: Foto',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'aboutText',
      title: 'Über mich: Text',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'services',
      title: 'AI Consulting: Leistungen',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Titel', type: 'string' },
            { name: 'description', title: 'Beschreibung', type: 'text' },
          ],
        },
      ],
    }),
    defineField({
      name: 'contactEmail',
      title: 'Kontakt: E-Mail',
      type: 'string',
    }),
    defineField({
      name: 'calendlyUrl',
      title: 'Kontakt: Calendly-Link',
      type: 'url',
    }),
  ],
})
