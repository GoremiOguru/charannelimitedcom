import {defineField, defineType} from 'sanity'
export const product = defineType({
  name: 'product',
  title: 'Products',
  type: 'document',
  fields: [
    {name: 'title', type: 'string'},
    {name: 'category', type: 'string', options: {list: ['Construction', 'Hardware', 'Supplies']}},
    {name: 'image', type: 'image', options: {hotspot: true}},
    {name: 'description', type: 'text'},
    {name: 'supplier', type: 'string'}
  ],
})