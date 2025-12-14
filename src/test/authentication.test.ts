import { describe, expect, it } from 'vitest';
import zapier, { Function } from 'zapier-platform-core';

import App from '../index.js';

const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

describe('basic auth', () => {
  it('should set Authorization header with Bearer token', async () => {
    const token = process.env.authData_apiToken || '';
    const bundle = {
      authData: {
        apiToken: token,
      },
    };

    const response = await appTester(
      App.authentication!.test as Function,
      bundle,
    );

    expect(response.request.headers.Authorization).toBe(`Bearer ${token}`);
    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('name');
  });

  it('should fail when not providing an apiToken', async () => {
    const bundle = {
      authData: {},
    };

    try {
      await appTester(App.authentication!.test as Function, bundle);
    } catch (err: any) {
      expect(err.message).toContain('Your API token is incorrect');
      return;
    }
    throw new Error('appTester should have thrown');
  });

  it('should fail when providing an invalid apiToken', async () => {
    const bundle = {
      authData: {
        apiToken: 'invalid_token',
      },
    };

    try {
      await appTester(App.authentication!.test as Function, bundle);
    } catch (err: any) {
      expect(err.message).toContain('Your API token is incorrect');
      return;
    }
    throw new Error('appTester should have thrown');
  });
});
