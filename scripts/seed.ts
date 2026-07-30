import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, doc, setDoc } from 'firebase/firestore';
import { readFileSync } from 'fs';
import { join } from 'path';

// Read config
const configPath = join(process.cwd(), 'firebase-applet-config.json');
const config = JSON.parse(readFileSync(configPath, 'utf8'));

// Initialize Firebase
const app = initializeApp({
  projectId: config.projectId,
  apiKey: config.apiKey,
  authDomain: config.authDomain,
  appId: config.appId
});

const firestoreDatabaseId = config.firestoreDatabaseId;

async function seed() {
  const customDb = getFirestore(app, firestoreDatabaseId);

  console.log('Seeding courts...');
  const courts = [
    {
      name: 'Court 1',
      description: 'Championship Court',
      hourly_rate: 800,
      photo_url: '',
      is_active: true
    },
    {
      name: 'Court 2',
      description: 'Standard Court',
      hourly_rate: 800,
      photo_url: '',
      is_active: true
    },
    {
      name: 'Court 3',
      description: 'Standard Court',
      hourly_rate: 800,
      photo_url: '',
      is_active: true
    }
  ];

  for (const court of courts) {
    const docRef = await addDoc(collection(customDb, 'courts'), court);
    console.log('Added court:', docRef.id);
  }

  console.log('Seeding settings...');
  await setDoc(doc(customDb, 'settings', 'config'), {
    operating_hours: {
      open: '08:00',
      close: '22:00'
    },
    slot_duration_minutes: 60,
    gcash_number: '0917 123 4567',
    gcash_name: "Dayo's Kitchen Official"
  });
  console.log('Settings seeded.');

  console.log('Done!');
  process.exit(0);
}

seed().catch((e) => { console.error(e); process.exit(1); });
