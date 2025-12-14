import {
  defineInputFields,
  defineCreate,
  type CreatePerform,
  type InferInputData,
} from 'zapier-platform-core';
import { mediaCreateSample } from '../samples/media-sample.js';

const inputFields = defineInputFields([
  {
    key: 'project_id',
    required: true,
    label: 'Project ID',
    dynamic: 'project.id.name',
  },
  { key: 'name', required: true, type: 'string', label: 'Name' },
  { key: 'description', required: false, type: 'string', label: 'Description' },
  { key: 'file', required: true, type: 'file', label: 'File' },
]);

export const perform = (async (z, bundle) => {
  const { project_id, name, description, file } = bundle.inputData;

  const response = await z.request({
    method: 'POST',
    url: 'https://upload.wistia.com/',
    body: {
      project_id,
      name,
      description,
      url: file,
    },
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });
  return response.data;
}) satisfies CreatePerform<InferInputData<typeof inputFields>>;

export default defineCreate({
  key: 'media',
  noun: 'Media',

  display: {
    label: 'Upload Media',
    description: 'Uploads a new media to a specific project.',
  },

  operation: {
    perform,
    inputFields,
    sample: mediaCreateSample,
    outputFields: [
      { key: 'id', label: 'Media ID', type: 'integer', primary: true },
      { key: 'hashed_id', label: 'Hashed ID' },
      { key: 'name', label: 'Media Name' },
      { key: 'type', label: 'Media Type' },
      { key: 'status', label: 'Status' },
      { key: 'progress', label: 'Processing Progress', type: 'number' },
      { key: 'archived', label: 'Archived', type: 'boolean' },
      { key: 'description', label: 'Description' },
      { key: 'created', label: 'Created Date', type: 'datetime' },
      { key: 'updated', label: 'Updated Date', type: 'datetime' },
      { key: 'thumbnail__url', label: 'Thumbnail URL' },
      { key: 'thumbnail__width', label: 'Thumbnail Width', type: 'integer' },
      { key: 'thumbnail__height', label: 'Thumbnail Height', type: 'integer' },
      { key: 'account_id', label: 'Account ID', type: 'integer' },
    ],
  },
});
