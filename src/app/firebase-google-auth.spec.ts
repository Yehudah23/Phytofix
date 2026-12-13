import { HttpErrorResponse } from '@angular/common/http';
import { getGoogleAuthHttpErrorMessage } from './firebase-google-auth';

describe('getGoogleAuthHttpErrorMessage', () => {
  it('shows the backend message when one is returned', () => {
    const error = new HttpErrorResponse({
      status: 500,
      error: { message: 'Google sign-in is not configured on server.' },
    });

    expect(getGoogleAuthHttpErrorMessage(error)).toBe('Google sign-in is not configured on server.');
  });

  it('explains when the API cannot be reached', () => {
    const error = new HttpErrorResponse({ status: 0 });

    expect(getGoogleAuthHttpErrorMessage(error)).toContain('Could not reach the API server');
  });

  it('includes the HTTP status when the server returns an error without a message', () => {
    const error = new HttpErrorResponse({ status: 503 });

    expect(getGoogleAuthHttpErrorMessage(error)).toContain('HTTP 503');
  });
});
