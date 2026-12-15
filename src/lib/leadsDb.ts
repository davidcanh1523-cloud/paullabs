import fs from 'fs';
import path from 'path';
import { db, isFirebaseConfigured, firebaseConfig } from './firebase';
import {
  collection,
  doc,
  setDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';

export interface LeadItem {
  id: string;
  createdAt: string;
  createdAtFormatted: string;
  fullName: string;
  phone: string;
  email?: string;
  brandName?: string;
  source: string;
  projectType: string;
  needs?: string[];
  referenceUrl?: string;
  files?: Array<{ name: string; size: string; type: string }>;
  notes?: string;
  budget?: string;
  timeline?: string;
  estimatedPrice?: number | null;
  status: 'new' | 'contacted' | 'negotiating' | 'closed';
  updatedAt?: string;
}

const LOCAL_DATA_FILE = path.join(process.cwd(), 'data', 'leads.json');

function withTimeout<T>(promise: Promise<T>, ms = 2500): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('Firebase operation timed out')), ms)
    ),
  ]);
}

function readLocalBackup(): LeadItem[] {
  try {
    if (!fs.existsSync(LOCAL_DATA_FILE)) return [];
    const content = fs.readFileSync(LOCAL_DATA_FILE, 'utf-8');
    return JSON.parse(content) || [];
  } catch (err) {
    console.error('[leadsDb] Failed to read local backup:', err);
    return [];
  }
}

function writeLocalBackup(leads: LeadItem[]) {
  try {
    const dir = path.dirname(LOCAL_DATA_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(LOCAL_DATA_FILE, JSON.stringify(leads, null, 2), 'utf-8');
  } catch (err) {
    console.error('[leadsDb] Failed to write local backup:', err);
  }
}

export function getDatabaseMetadata() {
  const configured = isFirebaseConfigured();
  return {
    engine: configured ? `Cloud Firestore (${firebaseConfig.projectId})` : 'Local Persistent Database (Chờ kết nối Firebase)',
    isFirebase: configured,
    projectId: configured ? firebaseConfig.projectId : null,
  };
}

export async function saveLead(lead: LeadItem): Promise<{ success: boolean; storage: 'firestore' | 'local' }> {
  let storage: 'firestore' | 'local' = 'local';

  // 1. Try Cloud Firestore if connected
  if (isFirebaseConfigured() && db) {
    try {
      const docRef = doc(db, 'leads', lead.id);
      await withTimeout(
        setDoc(docRef, {
          ...lead,
          updatedAt: new Date().toISOString(),
        }),
        2500
      );
      storage = 'firestore';
    } catch (err: any) {
      console.warn('[leadsDb] Firestore write bypassed (waiting for Firestore Database activation in console):', err.message);
    }
  }

  // 2. Always persist to local backup replica
  try {
    const current = readLocalBackup();
    const existingIndex = current.findIndex((l) => l.id === lead.id);
    if (existingIndex >= 0) {
      current[existingIndex] = lead;
    } else {
      current.unshift(lead);
    }
    writeLocalBackup(current);
  } catch (err) {
    console.error('[leadsDb] Local backup write error:', err);
  }

  return { success: true, storage };
}

export async function getAllLeads(): Promise<{ leads: LeadItem[]; source: 'firestore' | 'local' }> {
  // 1. Try reading from Cloud Firestore with timeout protection
  if (isFirebaseConfigured() && db) {
    try {
      const leadsCol = collection(db, 'leads');
      const q = query(leadsCol, orderBy('createdAt', 'desc'));
      const snapshot = await withTimeout(getDocs(q), 2500);

      if (!snapshot.empty) {
        const firestoreLeads: LeadItem[] = [];
        snapshot.forEach((d) => {
          firestoreLeads.push(d.data() as LeadItem);
        });

        // Sync local cache
        writeLocalBackup(firestoreLeads);
        return { leads: firestoreLeads, source: 'firestore' };
      }
    } catch (err: any) {
      // If Firestore API not enabled yet or network timeout, gracefully fallback to local DB instantly
      console.warn('[leadsDb] Reading from local database replica (Cloud Firestore pending database creation):', err.message);
    }
  }

  // 2. Instant fallback to local database
  const local = readLocalBackup();
  return { leads: local, source: 'local' };
}

export async function updateLeadStatus(id: string, status: LeadItem['status']): Promise<boolean> {
  const updatedAt = new Date().toISOString();

  if (isFirebaseConfigured() && db) {
    try {
      const docRef = doc(db, 'leads', id);
      await withTimeout(updateDoc(docRef, { status, updatedAt }), 2500);
    } catch (err: any) {
      console.warn('[leadsDb] Firestore update error:', err.message);
    }
  }

  const current = readLocalBackup();
  const target = current.find((l) => l.id === id);
  if (target) {
    target.status = status;
    target.updatedAt = updatedAt;
    writeLocalBackup(current);
    return true;
  }
  return false;
}

export async function deleteLead(id: string): Promise<boolean> {
  if (isFirebaseConfigured() && db) {
    try {
      const docRef = doc(db, 'leads', id);
      await withTimeout(deleteDoc(docRef), 2500);
    } catch (err: any) {
      console.warn('[leadsDb] Firestore delete error:', err.message);
    }
  }

  const current = readLocalBackup();
  const filtered = current.filter((l) => l.id !== id);
  writeLocalBackup(filtered);
  return true;
}
