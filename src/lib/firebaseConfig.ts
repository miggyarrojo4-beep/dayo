type FirebaseClientConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId: string;
  firestoreDatabaseId?: string;
};

const envConfig: FirebaseClientConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "",
  firestoreDatabaseId: import.meta.env.VITE_FIREBASE_DATABASE_ID || "(default)",
};

export function getFirebaseClientConfig() {
  const missing = ["apiKey", "authDomain", "projectId", "appId"].filter(
    (key) => !envConfig[key as keyof FirebaseClientConfig],
  );

  if (missing.length > 0) {
    throw new Error(
      `Missing Firebase client configuration: ${missing.join(", ")}. Set the matching VITE_FIREBASE_* values in your environment.`,
    );
  }

  return envConfig;
}
