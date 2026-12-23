import { HttpErrorResponse } from '@angular/common/http';
import { FirebaseError } from 'firebase/app';
import { getGoogleAuthFirebaseErrorMessage, getGoogleAuthHttpErrorMessage } from './firebase-google-auth';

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

describe('getGoogleAuthFirebaseErrorMessage', () => {
  it('explains how to resolve a popup closed before sign-in completes', () => {
    const error = new FirebaseError('auth/popup-closed-by-user', 'Popup closed');

    expect(getGoogleAuthFirebaseErrorMessage(error)).toContain('Authorized domains');
  });

  it('explains when a duplicate popup request cancels the previous one', () => {
    const error = new FirebaseError('auth/cancelled-popup-request', 'Popup cancelled');

    expect(getGoogleAuthFirebaseErrorMessage(error)).toContain('Another Google sign-in popup');
  });

  it('does not replace messages for unrelated Firebase errors', () => {
    const error = new FirebaseError('auth/network-request-failed', 'Network failed');

    expect(getGoogleAuthFirebaseErrorMessage(error)).toBeUndefined();
  });
});
