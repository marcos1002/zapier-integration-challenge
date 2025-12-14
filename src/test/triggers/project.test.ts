import { describe, expect, it } from 'vitest';
import zapier, {
  BasicPollingOperation,
  PollingTriggerPerform,
} from 'zapier-platform-core';

import App from '../../index';

const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

describe('triggers.project', () => {
  it('should run', async () => {
    const bundle = {
      authData: { apiToken: process.env.authData_apiToken || '' },
    };

    const results = await appTester(
      (App.triggers['project'].operation as BasicPollingOperation)
        .perform as PollingTriggerPerform,
      bundle,
    );
    expect(results).toBeDefined();
  });

  it('should retrieve a list of project items with expected properties', async () => {
    const bundle = {
      authData: { apiToken: process.env.authData_apiToken || '' },
    };
    const results = await appTester(
      (App.triggers['project'].operation as BasicPollingOperation)
        .perform as PollingTriggerPerform,
      bundle,
    );

    expect(Array.isArray(results)).toBe(true);
    if (results.length > 0) {
      const projectItem = results[0];
      expect(projectItem).toHaveProperty('id');
      expect(projectItem).toHaveProperty('hashedId');
      expect(projectItem).toHaveProperty('publicId');
      expect(projectItem).toHaveProperty('name');
      expect(projectItem).toHaveProperty('description');
      expect(projectItem).toHaveProperty('public');
      expect(projectItem).toHaveProperty('mediaCount');
      expect(projectItem).toHaveProperty('anonymousCanUpload');
      expect(projectItem).toHaveProperty('anonymousCanDownload');
      expect(projectItem).toHaveProperty('created');
      expect(projectItem).toHaveProperty('updated');
    }
  });
});
