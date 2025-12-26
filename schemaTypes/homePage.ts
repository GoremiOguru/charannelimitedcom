import {defineField, defineType} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({name: 'headline', type: 'string', title: 'Main Headline'}),
    defineField({name: 'subheadline', type: 'text', title: 'Brief Service Summary'}),
    defineField({name: 'cacNumber', type: 'string', title: 'CAC Number'}),
    defineField({name: 'ctaText', type: 'string', title: 'CTA Button Text'}),
  ],
})