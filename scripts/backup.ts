import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import * as fs from 'fs';
import * as path from 'path';

const config = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'firebase-applet-config.json'), 'utf8'));

const app = initializeApp({
  apiKey: config.apiKey,
  authDomain: config.authDomain,
  projectId: config.projectId,
  storageBucket: config.storageBucket,
  messagingSenderId: config.messagingSenderId,
  appId: config.appId
});

const db = getFirestore(app, config.firestoreDatabaseId);

async function runBackup() {
  console.log('Starting client-side database & accounts backup snapshot...');
  const backupDir = path.join(process.cwd(), 'backups');
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupData: Record<string, any> = {
    timestamp: new Date().toISOString(),
    collections: {}
  };

  const knownCollections = ['users', 'courts', 'reservations', 'tournaments', 'trainers', 'auditLogs', 'settings', 'coaching_sessions'];
  
  for (const colName of knownCollections) {
    try {
      const snap = await getDocs(collection(db, colName));
      backupData.collections[colName] = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      console.log(`Backed up collection '${colName}' with ${snap.size} documents.`);
    } catch (err: any) {
      console.warn(`Collection '${colName}' backup warning:`, err.message);
    }
  }

  const filePath = path.join(backupDir, `database_and_accounts_backup_${timestamp}.json`);
  fs.writeFileSync(filePath, JSON.stringify(backupData, null, 2), 'utf8');
  console.log(`Backup completed successfully! Saved to: ${filePath}`);
}

runBackup().then(() => process.exit(0)).catch(err => {
  console.error('Backup failed:', err);
  process.exit(1);
});
