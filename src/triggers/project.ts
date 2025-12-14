import {
  defineTrigger,
  type PollingTriggerPerform,
} from 'zapier-platform-core';
import { projectSample } from '../samples/project-sample.js';

const perform = (async (z, bundle) => {
  const response = await z.request({
    url: 'https://api.wistia.com/v1/projects',
    params: {
      sort_by: 'created',
      sort_direction: 0,
      per_page: 100,
      page: 1,
    },
    headers: {
      Authorization: `Bearer ${bundle.authData.apiToken}`,
    },
  });
  return response.data;
}) satisfies PollingTriggerPerform;

export default defineTrigger({
  key: 'project' as const,
  noun: 'Project',
  display: {
    label: 'New Project',
    description: 'Triggers when a new project is created.',
    hidden: true,
  },
  operation: {
    type: 'polling',
    perform,
    inputFields: [],
    sample: projectSample,
    outputFields: [
      { key: 'id', label: 'Project ID', type: 'integer', primary: true },
      { key: 'hashedId', label: 'Hashed ID' },
      { key: 'publicId', label: 'Public ID' },
      { key: 'name', label: 'Project Name' },
      { key: 'description', label: 'Description' },
      { key: 'public', label: 'Public', type: 'boolean' },
      { key: 'mediaCount', label: 'Media Count', type: 'integer' },
      {
        key: 'anonymousCanUpload',
        label: 'Anonymous Can Upload',
        type: 'boolean',
      },
      {
        key: 'anonymousCanDownload',
        label: 'Anonymous Can Download',
        type: 'boolean',
      },
      { key: 'created', label: 'Created Date', type: 'datetime' },
      { key: 'updated', label: 'Updated Date', type: 'datetime' },
    ],
  },
});
