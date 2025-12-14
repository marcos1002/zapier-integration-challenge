import {
  defineTrigger,
  type PollingTriggerPerform,
} from 'zapier-platform-core';
import { mediaSample } from '../samples/media-sample.js';

interface MediaListParams {
  sort_by: string;
  sort_direction: number;
  per_page: number;
  page: number;
  project_id?: string;
}

const perform = (async (z, bundle) => {
  const params: MediaListParams = {
    sort_by: 'created',
    sort_direction: 0,
    per_page: 100,
    page: 1,
  };

  const { project_id } = bundle.inputData;
  if (project_id) {
    params.project_id = project_id as string;
  }

  const response = await z.request({
    url: 'https://api.wistia.com/v1/medias',
    params,
    headers: {
      Authorization: `Bearer ${bundle.authData.apiToken}`,
    },
  });
  return response.data;
}) satisfies PollingTriggerPerform;

export default defineTrigger({
  key: 'media' as const,
  noun: 'Media',
  display: {
    label: 'New Media',
    description: 'Triggers when a new media is created.',
  },
  operation: {
    type: 'polling',
    perform,
    inputFields: [
      {
        key: 'project_id',
        label: 'Project ID',
        dynamic: 'project.id.name',
        required: false,
        helpText:
          'If provided, only media from the specified project will be retrieved.',
      },
    ],
    sample: mediaSample,
    outputFields: [
      { key: 'id', label: 'Media ID', type: 'integer', primary: true },
      { key: 'hashed_id', label: 'Hashed ID' },
      { key: 'name', label: 'Media Name' },
      { key: 'type', label: 'Media Type' },
      { key: 'status', label: 'Status' },
      { key: 'duration', label: 'Duration (seconds)', type: 'number' },
      { key: 'progress', label: 'Processing Progress', type: 'number' },
      { key: 'archived', label: 'Archived', type: 'boolean' },
      { key: 'description', label: 'Description' },
      { key: 'created', label: 'Created Date', type: 'datetime' },
      { key: 'updated', label: 'Updated Date', type: 'datetime' },
      { key: 'thumbnail__url', label: 'Thumbnail URL' },
      { key: 'thumbnail__width', label: 'Thumbnail Width', type: 'integer' },
      { key: 'thumbnail__height', label: 'Thumbnail Height', type: 'integer' },
      { key: 'project__id', label: 'Project ID', type: 'integer' },
      { key: 'project__name', label: 'Project Name' },
      { key: 'project__hashed_id', label: 'Project Hashed ID' },
    ],
  },
});
