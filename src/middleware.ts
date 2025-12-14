import type {
  ZObject,
  Bundle,
  HttpRequestOptionsWithUrl,
} from 'zapier-platform-core';

const handleBadResponses = (response, z: ZObject, bundle: Bundle) => {
  if (response.status === 401) {
    throw new z.errors.Error(
      'Your API token is incorrect',
      'AuthenticationError',
      response.status,
    );
  }

  return response;
};

const addApiToken = (
  request: HttpRequestOptionsWithUrl,
  _z: ZObject,
  bundle: Bundle,
) => {
  if (bundle.authData.apiToken) {
    request.headers = request.headers || {};
    request.headers['Authorization'] = `Bearer ${bundle.authData.apiToken}`;
  }
  return request;
};

export const befores = [addApiToken];

export const afters = [handleBadResponses];
