import type { ZObject, Bundle, Authentication } from 'zapier-platform-core';

const test = (z: ZObject, _bundle: Bundle) =>
  z.request({ url: 'https://api.wistia.com/v1/account' });

export default {
  type: 'custom',
  fields: [
    {
      key: 'apiToken',
      label: 'API Token',
      type: 'string',
      required: true,
      helpText: 'Your Wistia API token.',
    },
  ],
  test,
  connectionLabel: '{{json.name}}',
} satisfies Authentication;
