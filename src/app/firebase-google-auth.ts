import { HttpErrorResponse } from '@angular/common/http';
import { FirebaseError, getApps, initializeApp, type FirebaseOptions } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { ApiService } from './api.service';

interface AuthResponse {
  user: {
    name: string;
    email: string;
    role?: 'admin' | 'user';
  };
  token: string;
}

export function getGoogleAuthHttpErrorMessage(error: HttpErrorResponse): string {
  const message = error.error?.message;
  if (typeof message === 'string' && message.trim()) {
    return message;
  }

  if (error.status === 0) {
    return 'Could not reach the API server. Make sure the backend is running and try again.';
  }

  if (error.status >= 500) {
    return `The API server could not complete Google sign-in (HTTP ${error.status}). Check the backend logs.`;
  }

  return `Google sign-in request failed (HTTP ${error.status}).`;
}

export async function authenticateWithGoogle(
  api: ApiService,
  config: FirebaseOptions,
): Promise<AuthResponse> {
  const app = getApps().find((candidate) => candidate.name === '[DEFAULT]')
    ?? initializeApp(config);

  try {
    const credential = await signInWithPopup(getAuth(app), new GoogleAuthProvider());
    const idToken = await credential.user.getIdToken();
    return await api.request<AuthResponse>('POST', '/auth/google', { id_token: idToken });
  } catch (error: unknown) {
    if (error instanceof FirebaseError && error.code === 'auth/unauthorized-domain') {
      throw new Error('This website domain is not authorized for Google sign-in in Firebase Authentication.');
    }

    if (error instanceof HttpErrorResponse) {
      throw new Error(getGoogleAuthHttpErrorMessage(error));
    }

    throw error;
  }
}
