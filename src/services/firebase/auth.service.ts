import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  createUserWithEmailAndPassword,
  type User,
} from 'firebase/auth'
import { firebaseAuth } from './firebase.config'
import type { AuthUser } from '../../modules/auth/types'

const toAuthUser = (user: User): AuthUser => ({
  uid: user.uid,
  email: user.email,
})

export async function loginWithEmail(email: string, password: string): Promise<AuthUser> {
  const credential = await signInWithEmailAndPassword(firebaseAuth, email, password)
  return toAuthUser(credential.user)
}

export async function signUpWithEmail(email: string, password: string): Promise<AuthUser> {
  const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password)
  return toAuthUser(credential.user)
}

export async function logout(): Promise<void> {
  await signOut(firebaseAuth)
}

export function subscribeToAuthChanges(
  onChange: (user: AuthUser | null) => void,
): () => void {
  return onAuthStateChanged(firebaseAuth, (user) => {
    onChange(user ? toAuthUser(user) : null)
  })
}
