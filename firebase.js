// Firebase Modular SDK (v10) bridge for Sertse Grain Trading Hub
// Place this file next to index.html as ./firebase.js and deploy with `firebase deploy`.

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

function sanitizeId(raw, fallbackPrefix = "doc") {
  const clean = String(raw || "").trim().replace(/[^a-zA-Z0-9_-]/g, "_");
  return clean || `${fallbackPrefix}_${Date.now()}`;
}

function getActorMeta() {
  const user = auth.currentUser;
  return {
    uid: user ? user.uid : null,
    email: user ? user.email : (window.currentAccountEmail || ""),
    role: window.currentAccountRole || "guest"
  };
}

// Auth bridge expected by index.html
window.FirebaseAuthBridge = {
  async signIn(role, email, secret) {
    const cleanEmail = String(email || "").trim() || (role === "owner" ? OWNER_EMAIL : "");
    if (!cleanEmail) {
      return { ok: false, error: "ኢሜይል ያስገቡ" };
    }
    try {
      const cred = await signInWithEmailAndPassword(auth, cleanEmail, secret);
      const isOwner = (cred.user.email || "").toLowerCase() === OWNER_EMAIL.toLowerCase();
      return {
        ok: true,
        role: isOwner ? "owner" : "assistant",
        email: cred.user.email || cleanEmail,
        uid: cred.user.uid
      };
    } catch (err) {
      return { ok: false, error: err?.message || "Firebase Auth login failed" };
    }
  },
  async signOut() {
    await signOut(auth);
  }
};

// Sync bridge expected by index.html's flushSyncQueue()
window.FirebaseSyncBridge = {
  async pushOp(op) {
    if (!auth.currentUser) {
      return { ok: false, reason: "not_authenticated" };
    }

    const actor = getActorMeta();
    const batch = writeBatch(db);
    const opType = op?.type || "state_snapshot";

    if (opType === "sale_ledger" && op.sale) {
      const sale = op.sale;
      const saleId = sanitizeId(sale.id || op.saleId, "sale");
      const txId = sanitizeId(op.txId || sale.txId, saleId);

      batch.set(
        doc(db, "sales", saleId),
        {
          ...sale,
          id: saleId,
          txId,
          syncStatus: sale.syncStatus === "conflict" ? "conflict" : "synced",
          ownerEmail: OWNER_EMAIL,
          actor,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );

      batch.set(
        doc(db, "sync_ops", txId),
        {
          txId,
          type: "sale_ledger",
          saleId,
          grainId: sale.grainId || "",
          deltaKg: Number(op.deltaKg || 0),
          clientTimestamp: op.clientTimestamp || new Date().toISOString(),
          deviceId: op.deviceId || "",
          actor,
          syncedAt: serverTimestamp()
        },
        { merge: true }
      );

      if (sale.grainId && typeof window.state !== "undefined") {
        const g = (window.state.grains || []).find(x => x.id === sale.grainId);
        if (g) {
          batch.set(
            doc(db, "grains", sanitizeId(g.id, "grain")),
            {
              ...g,
              ownerEmail: OWNER_EMAIL,
              updatedAt: serverTimestamp()
            },
            { merge: true }
          );
        }
      }
    } else {
      const payload = op?.payload || (typeof window.state !== "undefined" ? window.state : null);
      if (!payload) return { ok: false, reason: "empty_payload" };

      const collections = [
        "grains",
        "purchases",
        "sales",
        "baltinaBatches",
        "returns",
        "customerCredits",
        "supplierCredits",
        "brokers",
        "logs",
        "assistants"
      ];

      let opsInBatch = 0;
      for (const col of collections) {
        const rows = Array.isArray(payload[col]) ? payload[col] : [];
        for (const item of rows) {
          if (opsInBatch >= 450) break;
          const docId = sanitizeId(item?.id || item?.txId, col);
          batch.set(
            doc(db, col, docId),
            {
              ...item,
              id: item?.id || docId,
              ownerEmail: OWNER_EMAIL,
              actor,
              updatedAt: serverTimestamp()
            },
            { merge: true }
          );
          opsInBatch++;
        }
      }

      batch.set(
        doc(db, "hub_meta", "latest_snapshot"),
        {
          txId: sanitizeId(op?.txId, "snap"),
          clientTimestamp: op?.clientTimestamp || new Date().toISOString(),
          deviceId: op?.deviceId || "",
          actor,
          syncedAt: serverTimestamp()
        },
        { merge: true }
      );
    }

    await batch.commit();
    return { ok: true };
  }
};

// Auto-flush queued offline changes when Firebase Auth session is active
onAuthStateChanged(auth, (user) => {
  if (user && navigator.onLine && typeof window.syncWithBackend === "function") {
    window.syncWithBackend();
  }
});

// Helper to purge collections from console if needed
window.FirebaseHubMeta = {
  collections: [
    "grains",
    "purchases",
    "sales",
    "baltinaBatches",
    "returns",
    "customerCredits",
    "supplierCredits",
    "brokers",
    "logs",
    "assistants",
    "sync_ops",
    "hub_meta"
  ]
};
