import {defineField, defineType} from 'sanity'
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Contact & Links',
  type: 'document',
  fields: [
    {name: 'email', type: 'string'},
    {name: 'whatsapp', type: 'string', initialValue: '+2348033562978'},
    {name: 'officeAddress', type: 'text'},
    {name: 'facebookUrl', type: 'url'},
  ],
})