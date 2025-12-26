import { defineField, defineType } from 'sanity'
export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Us',
  type: 'document',
  fields: [
    {name: 'mission', type: 'text', title: 'Our Mission'},
    {name: 'vision', type: 'text', title: 'Our Vision'},
    {name: 'description', type: 'array', of: [{type: 'block'}], title: 'Detailed Company Description'},
    {
      name: 'team',
      type: 'array',
      title: 'Team Bios',
      of: [{
        type: 'object',
        fields: [
          {name: 'name', type: 'string'},
          {name: 'role', type: 'string'},
          {name: 'image', type: 'image'}
        ]
      }]
    }
  ],
})