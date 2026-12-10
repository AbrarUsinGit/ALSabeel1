import { doc, getDoc } from 'firebase/firestore/lite';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { app, db } from '../lib/firebase';

// Loaded only by the admin routes (lazy chunk), so public visitors never download firebase/auth.
const auth = app ? getAuth(app) : null;

export function subscribeToAuth(callback) {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function signIn(email, password) {
  if (!auth) throw new Error('Firebase is not configured. Copy .env.example to .env and fill in your Firebase keys.');
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  return cred.user;
}

export function signOutAdmin() {
  return auth ? signOut(auth) : Promise.resolve();
}

/**
 * A user is an admin only if a document exists at admins/{uid}.
 * Those documents can only be created from the Firebase console (rules forbid client writes),
 * so nobody can promote themselves. Firestore rules perform the same check on every write.
 */
export async function checkIsAdmin(uid) {
  if (!db || !uid) return false;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export function friendlyAuthError(error) {
  switch (error?.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-email':
      return 'Incorrect email or password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a few minutes and try again.';
    case 'auth/network-request-failed':
      return 'Network error. Check your connection and try again.';
    default:
      return error?.message || 'Could not sign in. Please try again.';
  }
}
