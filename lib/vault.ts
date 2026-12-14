// Encrypted, tamper-evident save file.
// The save is AES-GCM encrypted in localStorage. Its key is created on this device as a
// non-extractable CryptoKey and kept in IndexedDB, so it never appears as readable text.
// This stops people editing storage by hand. It cannot stop someone who runs their own
// script in the page: that needs a server.
import { emptySave, sanitize, type Save } from "./progress";

export const SAVE_KEY = "rust-quest.save";

// Open the key database, creating the "keys" store if it is new or half made.
function openDb(version?: number): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("rust-quest", version);
    open.onupgradeneeded = () => {
      if (!open.result.objectStoreNames.contains("keys")) open.result.createObjectStore("keys");
    };
    open.onerror = () => reject(open.error);
    open.onblocked = () => reject(new Error("storage is busy in another tab"));
    open.onsuccess = () => {
      const db = open.result;
      db.onversionchange = () => db.close();
      if (db.objectStoreNames.contains("keys")) return resolve(db);
      db.close();
      openDb(db.version + 1).then(resolve, reject);
    };
  });
}

async function idb<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction("keys", mode);
      const req = run(tx.objectStore("keys"));
      tx.oncomplete = () => resolve(req.result);
      tx.onabort = tx.onerror = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

let cached: Promise<CryptoKey> | null = null;
function getKey() {
  cached ??= (async () => {
    const existing = await idb<CryptoKey | undefined>("readonly", (s) => s.get("save") as IDBRequest<CryptoKey | undefined>);
    if (existing) return existing;
    const fresh = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    try { await idb("readwrite", (s) => s.add(fresh, "save")); } catch { /* another tab saved first */ }
    return (await idb<CryptoKey>("readonly", (s) => s.get("save") as IDBRequest<CryptoKey>));
  })();
  return cached;
}

const aad = new TextEncoder().encode("rust-quest-v1");
const toB64 = (b: Uint8Array) => btoa(Array.from(b, (x) => String.fromCharCode(x)).join(""));
const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

export async function loadSave(): Promise<{ save: Save; tampered: boolean; isNew: boolean }> {
  const key = await getKey();
  const text = localStorage.getItem(SAVE_KEY);
  if (!text) return { save: emptySave(), tampered: false, isNew: true };
  try {
    const [iv, data] = text.split(".");
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromB64(iv), additionalData: aad }, key, fromB64(data));
    return { save: sanitize(JSON.parse(new TextDecoder().decode(plain))), tampered: false, isNew: false };
  } catch {
    return { save: emptySave(), tampered: true, isNew: false };
  }
}

export async function writeSave(save: Save) {
  const key = await getKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: aad }, key, new TextEncoder().encode(JSON.stringify(save)));
  localStorage.setItem(SAVE_KEY, `${toB64(iv)}.${toB64(new Uint8Array(data))}`);
}
