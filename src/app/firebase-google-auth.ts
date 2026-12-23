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

export function getGoogleAuthFirebaseErrorMessage(error: unknown): string | undefined {
  if (!(error instanceof FirebaseError)) return undefined;

  if (error.code === 'auth/unauthorized-domain') {
    return 'This website domain is not authorized for Google sign-in in Firebase Authentication.';
  }

  if (error.code === 'auth/popup-closed-by-user') {
    return 'The Google sign-in popup closed before sign-in finished. If it closed unexpectedly, add this site’s hostname under Firebase Console > Authentication > Settings > Authorized domains, and verify the Firebase authDomain configuration.';
  }

  if (error.code === 'auth/cancelled-popup-request') {
    return 'Another Google sign-in popup was started. Close any open sign-in popup and try again.';
  }

  return undefined;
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
    const firebaseMessage = getGoogleAuthFirebaseErrorMessage(error);
    if (firebaseMessage) throw new Error(firebaseMessage);

    if (error instanceof HttpErrorResponse) {
      throw new Error(getGoogleAuthHttpErrorMessage(error));
    }

    throw error;
  }
}
