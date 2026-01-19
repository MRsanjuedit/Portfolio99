import admin from 'firebase-admin';

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
let privateKey = process.env.FIREBASE_PRIVATE_KEY;

if (!projectId || !clientEmail || !privateKey) {
  console.warn('Firebase credentials are not fully set in environment variables.');
}

// Private key in .env may contain escaped newlines. Convert them to actual newlines.
if (privateKey) {
  privateKey = privateKey.replace(/\\n/g, '\n');
  // Remove surrounding quotes if present
  if (privateKey.startsWith('"') && privateKey.endsWith('"')) {
    privateKey = privateKey.slice(1, -1);
  }
}

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: projectId as string,
        clientEmail: clientEmail as string,
        privateKey: privateKey as string,
      } as any),
    });
    console.log('Initialized Firebase Admin SDK');
  } catch (err) {
    console.error('Failed to initialize Firebase Admin SDK:', err);
  }
}

const db = admin.firestore();

const COUNTERS_COLLECTION = 'counters';

export async function getViews(): Promise<number> {
  const ref = db.collection(COUNTERS_COLLECTION).doc('views');
  const doc = await ref.get();
  if (!doc.exists) {
    // initialize the document so it appears in the console
    try {
      await ref.set({ views: 0 });
    } catch (err) {
      console.error('Failed to initialize views document:', err);
    }
    return 0;
  }
  const data = doc.data();
  return (data?.views as number) ?? 0;
}

export async function incrementViews(): Promise<number> {
  const ref = db.collection(COUNTERS_COLLECTION).doc('views');
  await ref.set({ views: admin.firestore.FieldValue.increment(1) }, { merge: true });
  return getViews();
}

export async function getLoveCount(): Promise<number> {
  const ref = db.collection(COUNTERS_COLLECTION).doc('love');
  const doc = await ref.get();
  if (!doc.exists) {
    // initialize the document so it appears in the console
    try {
      await ref.set({ count: 0 });
    } catch (err) {
      console.error('Failed to initialize love document:', err);
    }
    return 0;
  }
  const data = doc.data();
  return (data?.count as number) ?? 0;
}

export async function incrementLoveCount(): Promise<number> {
  const ref = db.collection(COUNTERS_COLLECTION).doc('love');
  await ref.set({ count: admin.firestore.FieldValue.increment(1) }, { merge: true });
  return getLoveCount();
}

export { db };
 