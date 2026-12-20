// App version: 2026.12.20.3
// Direct Online-First Firebase Modular SDK (v10) bridge for Sertse Grain Trading Hub

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  collection,
  getDocs,
  onSnapshot,
  writeBatch,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCB61yL7MRK-oHcEm3a6Ia9Up-sCQK-GMk",
  authDomain: "sertse-grain-hub.firebaseapp.com",
  projectId: "sertse-grain-hub",
  storageBucket: "sertse-grain-hub.firebasestorage.app",
  messagingSenderId: "502014834725",
  appId: "1:502014834725:web:6032324be1ea897b8a27cc",
  measurementId: "G-RTEGWDVYPY"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const OWNER_EMAIL = "sertsetekeleyes@gmail.com";
const HUB_COLLECTIONS = [
  "grains", "purchases", "sales", "baltinaBatches", "returns",
  "customerCredits", "supplierCredits", "brokers", "logs", "assistants"
];

function sanitizeId(raw, fallbackPrefix = "doc") {
  const clean = String(raw || "").trim().replace(/[^a-zA-Z0-9_-]/g, "_");
  return clean || `${fallbackPrefix}_${Date.now()}`;
}

function stripMeta(row) {
  if (!row || typeof row !== "object") return row;
  const { ownerEmail, actor, updatedAt, syncedAt, ...clean } = row;
  return clean;
}

window.FirebaseAuthBridge = {
  async signIn(role, email, secret) {
    const cleanEmail = String(email || "").trim() || (role === "owner" ? OWNER_EMAIL : "");
    if (!cleanEmail) return { ok: false, error: "ኢሜይል ያስገቡ" };
    try {
      const cred = await signInWithEmailAndPassword(auth, cleanEmail, secret);
      const isOwner = (cred.user.email || "").toLowerCase() === OWNER_EMAIL.toLowerCase();
      return { ok: true, role: isOwner ? "owner" : "assistant", email: cred.user.email || cleanEmail, uid: cred.user.uid };
    } catch (err) {
      return { ok: false, error: err?.message || "Firebase Auth login failed" };
    }
  },
  async signOut() {
    await signOut(auth);
  }
};

window.FirebaseSyncBridge = {
  async pushOp(op) {
    if (!auth.currentUser) {
      return { ok: false, reason: "not_authenticated" };
    }
    const actor = { uid: auth.currentUser.uid, email: auth.currentUser.email || "" };
    const batch = writeBatch(db);
    const opType = op?.type || "state_snapshot";

    if (opType === "delete_doc" && op.col && op.docId) {
      batch.delete(doc(db, op.col, sanitizeId(op.docId, op.col)));
      await batch.commit();
      return { ok: true };
    }

    if (opType === "upsert_doc" && op.col && op.doc) {
      const docId = sanitizeId(op.doc.id || op.docId, op.col);
      batch.set(
        doc(db, op.col, docId),
        { ...stripMeta(op.doc), id: op.doc.id || docId, ownerEmail: OWNER_EMAIL, actor, updatedAt: serverTimestamp() },
        { merge: true }
      );
      await batch.commit();
      return { ok: true };
    }

    const payload = op?.payload || window.state;
    if (!payload) return { ok: false, reason: "empty_payload" };
    for (const col of HUB_COLLECTIONS) {
      const rows = Array.isArray(payload[col]) ? payload[col] : [];
      for (const item of rows) {
        const docId = sanitizeId(item?.id, col);
        batch.set(doc(db, col, docId), { ...stripMeta(item), id: item?.id || docId, ownerEmail: OWNER_EMAIL, actor, updatedAt: serverTimestamp() }, { merge: true });
      }
    }
    await batch.commit();
    return { ok: true };
  },

  async pullSnapshot() {
    if (!auth.currentUser) return { ok: false, reason: "not_authenticated" };
    const result = {};
    let hasAnyDoc = false;
    for (const col of HUB_COLLECTIONS) {
      const snap = await getDocs(collection(db, col));
      if (!snap.empty) hasAnyDoc = true;
      result[col] = snap.docs.map(d => ({ id: d.id, ...stripMeta(d.data()) }));
    }
    return { ok: true, hasAnyDoc, data: result };
  },

  subscribeAll(onUpdate) {
    if (!auth.currentUser || typeof onUpdate !== "function") return () => {};
    const unsubs = HUB_COLLECTIONS.map(col =>
      onSnapshot(collection(db, col), (snap) => {
        const rows = snap.docs.map(d => ({ id: d.id, ...stripMeta(d.data()) }));
        onUpdate(col, rows);
      })
    );
    return () => unsubs.forEach(fn => { try { fn(); } catch {} });
  }
};

let _remoteUnsub = null;
onAuthStateChanged(auth, async (user) => {
  if (_remoteUnsub) { _remoteUnsub(); _remoteUnsub = null; }
  if (!user) return;
  const isOwner = (user.email || "").toLowerCase() === OWNER_EMAIL.toLowerCase();
  window.currentAccountEmail = user.email || "";
  window.currentAccountRole = isOwner ? "owner" : "assistant";
  window.isOwnerLoggedIn = isOwner;
  if (typeof window.updateRoleUI === "function") window.updateRoleUI();
  const pulled = await window.FirebaseSyncBridge.pullSnapshot();
  if (pulled?.ok && pulled.hasAnyDoc && typeof window.applyFirebaseSnapshot === "function") {
    window.applyFirebaseSnapshot(pulled.data);
  }
  _remoteUnsub = window.FirebaseSyncBridge.subscribeAll((col, rows) => {
    if (typeof window.applyFirebaseCollection === "function") window.applyFirebaseCollection(col, rows);
  });
});
