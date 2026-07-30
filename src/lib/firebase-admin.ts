import { initializeApp, getApps, App } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import { getAuth, Auth } from 'firebase-admin/auth';
import { serverConfig } from './serverConfig';

let app: App;
if (!getApps().length) {
  app = initializeApp({
    ...(serverConfig.firebase.projectId ? { projectId: serverConfig.firebase.projectId } : {}),
  });
} else {
  app = getApps()[0];
}

export const adminDb: Firestore = getFirestore(app, serverConfig.firebase.firestoreDatabaseId);
export const adminAuth: Auth = getAuth(app);
