import { describe, expect, it } from 'vitest';
import zapier, {
  BasicPollingOperation,
  PollingTriggerPerform,
} from 'zapier-platform-core';

import App from '../../index';

const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

describe('triggers.media', () => {
  it('should run', async () => {
    const bundle = {
      authData: { apiToken: process.env.authData_apiToken || '' },
    };

    const results = await appTester(
      (App.triggers['media'].operation as BasicPollingOperation)
        .perform as PollingTriggerPerform,
      bundle,
    );
    expect(results).toBeDefined();
  });

  it('should retrieve a list of media items with expected properties', async () => {
    const bundle = {
      authData: { apiToken: process.env.authData_apiToken || '' },
    };
    const results = await appTester(
      (App.triggers['media'].operation as BasicPollingOperation)
        .perform as PollingTriggerPerform,
      bundle,
    );

    expect(Array.isArray(results)).toBe(true);
    if (results.length > 0) {
      const mediaItem = results[0];
      expect(mediaItem).toHaveProperty('id');
      expect(mediaItem).toHaveProperty('hashed_id');
      expect(mediaItem).toHaveProperty('name');
      expect(mediaItem).toHaveProperty('type');
      expect(mediaItem).toHaveProperty('status');
      expect(mediaItem).toHaveProperty('duration');
      expect(mediaItem).toHaveProperty('progress');
      expect(mediaItem).toHaveProperty('archived');
      expect(mediaItem).toHaveProperty('description');
      expect(mediaItem).toHaveProperty('created');
      expect(mediaItem).toHaveProperty('updated');
      expect(mediaItem).toHaveProperty('thumbnail');
      expect(mediaItem).toHaveProperty('project');
    }
  });
});
