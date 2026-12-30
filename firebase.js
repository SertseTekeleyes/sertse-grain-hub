// App version: 2026.12.27.82-full-clean
// Firebase Modular SDK (v10) bridge for Sertse Grain Trading Hub
// Place this file next to index.html as ./firebase.js and deploy with `firebase deploy`.

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  setPersistence,
  browserSessionPersistence,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  collection,
  getDoc,
  getDocs,
  onSnapshot,
  deleteDoc,
  writeBatch,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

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

// Enforce tab-scoped session persistence: stays logged in on refresh, requires login on fresh visit or after logout
const _persistenceReady = setPersistence(auth, browserSessionPersistence).catch(() => {});

const OWNER_EMAIL = "sertsetekeleyes@gmail.com";
const SESSION_FLAG_KEY = "sertse_session_active";
const HUB_COLLECTIONS = [
  "grains",
  "purchases",
  "sales",
  "baltinaBatches",
  "returns",
  "customerCredits",
  "supplierCredits",
  "oldCredits",
  "brokers",
  "logs",
  "assistants"
];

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

function stripMeta(row) {
  if (!row || typeof row !== "object") return row;
  const { ownerEmail, actor, updatedAt, syncedAt, ...clean } = row;
  return clean;
}

let _isSigningIn = false;

window.FirebaseAuthBridge = {
  async signIn(role, email, secret) {
    const cleanEmail = String(email || "").trim() || (role === "owner" ? OWNER_EMAIL : "");
    if (!cleanEmail) {
      return { ok: false, error: "ኢሜይል ያስገቡ" };
    }
    try {
      _isSigningIn = true;
      try { sessionStorage.setItem(SESSION_FLAG_KEY, "1"); } catch {}
      await _persistenceReady;
      const cred = await signInWithEmailAndPassword(auth, cleanEmail, secret);
      _isSigningIn = false;
      const isOwner = (cred.user.email || "").toLowerCase() === OWNER_EMAIL.toLowerCase();
      return {
        ok: true,
        role: isOwner ? "owner" : "assistant",
        email: cred.user.email || cleanEmail,
        uid: cred.user.uid
      };
    } catch (err) {
      _isSigningIn = false;
      try { sessionStorage.removeItem(SESSION_FLAG_KEY); } catch {}
      return { ok: false, error: err?.code || err?.message || "Firebase Auth login failed" };
    }
  },
  async signOut() {
    try { sessionStorage.removeItem(SESSION_FLAG_KEY); } catch {}
    if (_remoteUnsub) {
      _remoteUnsub();
      _remoteUnsub = null;
    }
    await signOut(auth);
  },
  isSignedIn() {
    return Boolean(auth.currentUser);
  },
  async sendPasswordReset(email) {
    await sendPasswordResetEmail(auth, email);
    return { ok: true };
  },
  async changePassword(oldPassword, newPassword) {
    const user = auth.currentUser;
    if (!user || !user.email) {
      return { ok: false, error: "not_signed_in" };
    }
    try {
      if (oldPassword) {
        const cred = EmailAuthProvider.credential(user.email, oldPassword);
        await reauthenticateWithCredential(user, cred);
      }
      await updatePassword(user, newPassword);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err?.code || err?.message || "password_update_failed" };
    }
  }
};

window.FirebaseSyncBridge = {
  async pushOp(op) {
    if (!auth.currentUser) {
      return { ok: false, reason: "not_authenticated" };
    }

    const actor = getActorMeta();
    const batch = writeBatch(db);
    const opType = op?.type || "state_snapshot";

    if (opType === "delete_doc" && op.col && op.docId) {
      const rawId = String(op.docId).trim();
      const safeId = sanitizeId(rawId, op.col);
      try { await deleteDoc(doc(db, op.col, rawId)); } catch {}
      if (safeId !== rawId) {
        try { await deleteDoc(doc(db, op.col, safeId)); } catch {}
      }
      batch.delete(doc(db, op.col, safeId));
      batch.set(
        doc(db, "sync_ops", sanitizeId(op.txId, "del")),
        {
          txId: sanitizeId(op.txId, "del"),
          type: "delete_doc",
          col: op.col,
          docId: rawId,
          clientTimestamp: op.clientTimestamp || new Date().toISOString(),
          actor,
          syncedAt: serverTimestamp()
        },
        { merge: true }
      );
      await batch.commit();
      return { ok: true };
    }

    if (opType === "upsert_doc" && op.col && op.doc) {
      const docId = sanitizeId(op.doc.id || op.docId, op.col);
      batch.set(
        doc(db, op.col, docId),
        {
          ...stripMeta(op.doc),
          id: op.doc.id || docId,
          ownerEmail: OWNER_EMAIL,
          actor,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );
      await batch.commit();
      return { ok: true };
    }

    if (opType === "sale_ledger" && op.sale) {
      const sale = op.sale;
      const saleId = sanitizeId(sale.id || op.saleId, "sale");
      const txId = sanitizeId(op.txId || sale.txId, saleId);

      batch.set(
        doc(db, "sales", saleId),
        {
          ...stripMeta(sale),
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
              ...stripMeta(g),
              ownerEmail: OWNER_EMAIL,
              updatedAt: serverTimestamp()
            },
            { merge: true }
          );
        }
      }

      if (typeof window.state !== "undefined" && Array.isArray(window.state.customerCredits)) {
        for (const acc of window.state.customerCredits) {
          if ((acc.items || []).some(it => it.ref === saleId)) {
            const accId = sanitizeId(acc.id, "cc");
            batch.set(
              doc(db, "customerCredits", accId),
              { ...stripMeta(acc), id: accId, ownerEmail: OWNER_EMAIL, actor, updatedAt: serverTimestamp() },
              { merge: true }
            );
          }
        }
      }
      await batch.commit();
      return { ok: true };
    } else if (opType === "meta_sync") {
      const payload = op?.payload || {};
      await writeBatch(db).set(
        doc(db, "hub_meta", "app_settings"),
        {
          ...payload,
          ownerEmail: OWNER_EMAIL,
          actor,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      ).commit();
      return { ok: true };
    } else {
      const payload = op?.payload || (typeof window.state !== "undefined" ? window.state : null);
      if (!payload) return { ok: false, reason: "empty_payload" };

      const batches = [writeBatch(db)];
      let countInCurrent = 0;
      const addOp = (ref, data) => {
        if (countInCurrent >= 450) {
          batches.push(writeBatch(db));
          countInCurrent = 0;
        }
        batches[batches.length - 1].set(ref, data, { merge: true });
        countInCurrent++;
      };

      for (const col of HUB_COLLECTIONS) {
        const rows = Array.isArray(payload[col]) ? payload[col] : [];
        for (const item of rows) {
          const docId = sanitizeId(item?.id || item?.txId, col);
          addOp(doc(db, col, docId), {
            ...stripMeta(item),
            id: item?.id || docId,
            ownerEmail: OWNER_EMAIL,
            actor,
            updatedAt: serverTimestamp()
          });
        }
      }

      addOp(doc(db, "hub_meta", "latest_snapshot"), {
        txId: sanitizeId(op?.txId, "snap"),
        clientTimestamp: op?.clientTimestamp || new Date().toISOString(),
        deviceId: op?.deviceId || "",
        actor,
        syncedAt: serverTimestamp()
      });

      for (const b of batches) {
        await b.commit();
      }
      return { ok: true };
    }
  },

  async pullSnapshot() {
    if (!auth.currentUser) {
      return { ok: false, reason: "not_authenticated" };
    }
    const isOwner = (auth.currentUser.email || "").toLowerCase() === OWNER_EMAIL.toLowerCase();
    const cols = isOwner ? HUB_COLLECTIONS : HUB_COLLECTIONS.filter(c => c !== "logs" && c !== "assistants");
    const snaps = await Promise.all(
      cols.map(col => getDocs(collection(db, col)).then(snap => ({ col, snap })))
    );
    const result = {};
    let hasAnyDoc = false;
    for (const { col, snap } of snaps) {
      if (!snap.empty) hasAnyDoc = true;
      result[col] = snap.docs.map(d => ({ id: d.id, ...stripMeta(d.data()) }));
    }
    return { ok: true, hasAnyDoc, data: result };
  },

  subscribeAll(onUpdate) {
    if (!auth.currentUser || typeof onUpdate !== "function") return () => {};
    const isOwner = (auth.currentUser.email || "").toLowerCase() === OWNER_EMAIL.toLowerCase();
    const cols = isOwner ? HUB_COLLECTIONS : HUB_COLLECTIONS.filter(c => c !== "logs" && c !== "assistants");
    const unsubs = cols.map(col =>
      onSnapshot(collection(db, col), (snap) => {
        const rows = snap.docs.map(d => ({ id: d.id, ...stripMeta(d.data()) }));
        onUpdate(col, rows);
      }, () => {})
    );
    return () => unsubs.forEach(fn => { try { fn(); } catch {} });
  }
};

let _remoteUnsub = null;

onAuthStateChanged(auth, async (user) => {
  if (_remoteUnsub) {
    _remoteUnsub();
    _remoteUnsub = null;
  }

  let hasSessionFlag = false;
  try { hasSessionFlag = sessionStorage.getItem(SESSION_FLAG_KEY) === "1"; } catch {}

  // Require explicit login on fresh open or after logout; stay logged in on refresh within the same authenticated session
  if (!user || (!hasSessionFlag && !_isSigningIn)) {
    if (user && !hasSessionFlag && !_isSigningIn) {
      try { await signOut(auth); } catch {}
    }
    window.isOwnerLoggedIn = false;
    window.currentAccountRole = "guest";
    window.currentAccountEmail = "";
    if (typeof window.updateRoleUI === "function") window.updateRoleUI();
    if (typeof window.showLoginGate === "function") window.showLoginGate("owner");
    return;
  }

  const isOwner = (user.email || "").toLowerCase() === OWNER_EMAIL.toLowerCase();
  window.currentAccountEmail = user.email || "";
  window.currentAccountRole = isOwner ? "owner" : "assistant";
  window.isOwnerLoggedIn = isOwner;
  if (typeof window.hideLoginGate === "function") window.hideLoginGate();
  if (typeof window.updateRoleUI === "function") window.updateRoleUI();

  // Load saved app metadata (custom banks, saved old-credit grain names, categories) in parallel
  if (isOwner) {
    getDoc(doc(db, "hub_meta", "app_settings")).then((metaSnap) => {
      if (metaSnap.exists() && typeof window.applyFirebaseMeta === "function") {
        window.applyFirebaseMeta(stripMeta(metaSnap.data()));
      }
    }).catch(() => {});
  }

  // Single fast parallel real-time subscription (no redundant pullSnapshot)
  _remoteUnsub = window.FirebaseSyncBridge.subscribeAll((col, rows) => {
    if (typeof window.applyFirebaseCollection === "function") {
      window.applyFirebaseCollection(col, rows);
    }
  });

  if (navigator.onLine && typeof window.syncWithBackend === "function") {
    window.syncWithBackend();
  }
});

window.FirebaseHubMeta = {
  collections: [...HUB_COLLECTIONS, "sync_ops", "hub_meta"]
};
