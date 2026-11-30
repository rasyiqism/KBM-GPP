import type { PosterTemplate, Reseller } from '../types';

const DB_NAME = 'posterKontakDB';
const DB_VERSION = 1;
const STORE_TEMPLATES = 'templates';
const STORE_RESELLERS = 'resellers';

const LS_ACTIVE_TEMPLATE_ID = 'posterkontak_active_template_id';
const LS_ACTIVE_RESELLER_ID = 'posterkontak_active_reseller_id';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_TEMPLATES)) {
        db.createObjectStore(STORE_TEMPLATES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_RESELLERS)) {
        db.createObjectStore(STORE_RESELLERS, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getAllFromStore<T>(storeName: string): Promise<T[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve((req.result as T[]) ?? []);
    req.onerror = () => reject(req.error);
  });
}

async function putInStore<T>(storeName: string, item: T): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function deleteFromStore(storeName: string, id: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadTemplates(): Promise<PosterTemplate[]> {
  const items = await getAllFromStore<PosterTemplate>(STORE_TEMPLATES);
  return items.sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function saveTemplate(template: PosterTemplate): Promise<void> {
  await putInStore(STORE_TEMPLATES, template);
}

export async function removeTemplate(id: string): Promise<void> {
  await deleteFromStore(STORE_TEMPLATES, id);
}

export async function loadResellers(): Promise<Reseller[]> {
  const items = await getAllFromStore<Reseller>(STORE_RESELLERS);
  return items.sort((a, b) => a.createdAt - b.createdAt);
}

export async function saveReseller(reseller: Reseller): Promise<void> {
  await putInStore(STORE_RESELLERS, reseller);
}

export async function saveResellersBatch(resellers: Reseller[]): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_RESELLERS, 'readwrite');
    const store = tx.objectStore(STORE_RESELLERS);
    for (const r of resellers) {
      store.put(r);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function removeReseller(id: string): Promise<void> {
  await deleteFromStore(STORE_RESELLERS, id);
}

export function getActiveTemplateId(): string | null {
  return localStorage.getItem(LS_ACTIVE_TEMPLATE_ID);
}

export function setActiveTemplateId(id: string | null): void {
  if (id) {
    localStorage.setItem(LS_ACTIVE_TEMPLATE_ID, id);
  } else {
    localStorage.removeItem(LS_ACTIVE_TEMPLATE_ID);
  }
}

export function getActiveResellerId(): string | null {
  return localStorage.getItem(LS_ACTIVE_RESELLER_ID);
}

export function setActiveResellerId(id: string | null): void {
  if (id) {
    localStorage.setItem(LS_ACTIVE_RESELLER_ID, id);
  } else {
    localStorage.removeItem(LS_ACTIVE_RESELLER_ID);
  }
}
