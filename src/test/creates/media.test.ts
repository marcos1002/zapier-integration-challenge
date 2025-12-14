import { describe, expect, it, vi } from 'vitest';

import { perform } from '../../creates/media';

describe('creates.media', () => {
  it('should call request with the correct input data', async () => {
    const bundle = {
      inputData: {
        project_id: 'abc123',
        name: 'Test Media',
        description: 'This is a test media upload',
        file: 'https://example.com/test-video.mp4',
      },
    };

    const z = {
      request: vi.fn().mockResolvedValue({
        data: {},
      }),
    };

    await perform(z as any, bundle as any);
    expect(z.request).toHaveBeenCalledWith({
      method: 'POST',
      url: 'https://upload.wistia.com/',
      body: {
        project_id: 'abc123',
        name: 'Test Media',
        description: 'This is a test media upload',
        file: 'https://example.com/test-video.mp4',
      },
      headers: {
        'Content-Type': 'x-www-form-urlencoded',
      },
    });
  });
});
