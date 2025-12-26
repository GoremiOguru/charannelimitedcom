import {defineField, defineType} from 'sanity'
export const project = defineType({
  name: 'project',
  title: 'Track Record (Projects)',
  type: 'document',
  fields: [
    {name: 'projectName', type: 'string'},
    {name: 'description', type: 'text'},
    {name: 'beforeImage', type: 'image'},
    {name: 'afterImage', type: 'image'},
    {name: 'dateCompleted', type: 'date'}
  ],
})