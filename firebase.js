import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
    import {
      getAuth, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword,
      updatePassword, reauthenticateWithCredential, EmailAuthProvider, onAuthStateChanged
    } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
    import {
      getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot, serverTimestamp
    } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

    const OWNER_EMAIL = "sertsetekeleyes@gmail.com";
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

    const secondaryApp = getApps().find(a => a.name === "SecondaryAuth") || initializeApp(firebaseConfig, "SecondaryAuth");
    const secondaryAuth = getAuth(secondaryApp);

    let unsubState = null;
    let unsubStaff = null;
    let staffCache = [];

    function renderStaffTable() {
      const tb = document.getElementById("fb-assistants-tbody");
      if (!tb) return;
      if (!staffCache.length) {
        tb.innerHTML = '<tr><td colspan="4" class="card-sub">ምንም አሲስታንት አልተመዘገበም</td></tr>';
        return;
      }
      tb.innerHTML = staffCache.map(s => {
        const perms = ["sales","purchases","baltina","brokers","credits","delete"].filter(k => s[k]).join(", ") || "None";
        return `<tr>
          <td><b>${esc(s.name || "")}</b></td>
          <td>${esc(s.email || "")}</td>
          <td><span class="badge b-neutral">${esc(perms)}</span></td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-sm btn-soft" onclick="editFirebaseAssistant('${esc(s.email)}')">✏️ አርም / ፓስወርድ</button>
            <button type="button" class="btn btn-sm btn-danger" onclick="removeFirebaseAssistant('${esc(s.email)}')">🗑️</button>
          </td>
        </tr>`;
      }).join("");
    }

    function startFirestoreSync() {
      if (unsubState) unsubState();
      if (unsubStaff) unsubStaff();

      const stateDocRef = doc(db, "sertse_hub", "main_state");
      unsubState = onSnapshot(stateDocRef, (snap) => {
        if (!snap.exists()) return;
        const remote = snap.data()?.payload;
        if (!remote || typeof remote !== "object") return;
        state = { ...defaultState(), ...remote };
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
        renderAll();
      });

      unsubStaff = onSnapshot(collection(db, "staff_permissions"), (snap) => {
        staffCache = snap.docs.map(d => ({ email: d.id, ...d.data() }));
        renderStaffTable();
      });
    }

    window.FirebaseAuthBridge = {
      async signIn(role, email, secret) {
        const cleanEmail = (email || "").trim().toLowerCase();
        if (!cleanEmail) {
          return { ok: false, error: "እባክዎ ኢሜይል ያስገቡ" };
        }
        if (role === "owner" && cleanEmail !== OWNER_EMAIL.toLowerCase()) {
          return { ok: false, error: `የኦነር ኢሜይል ${OWNER_EMAIL} መሆን አለበት` };
        }
        try {
          const cred = await signInWithEmailAndPassword(auth, cleanEmail, secret);
          const signedEmail = (cred.user.email || cleanEmail).toLowerCase();
          const detectedRole = signedEmail === OWNER_EMAIL.toLowerCase() ? "owner" : "assistant";
          startFirestoreSync();
          return { ok: true, role: detectedRole, email: signedEmail };
        } catch (err) {
          return { ok: false, error: err.message || "የFirebase መግቢያ አልተሳካም" };
        }
      },
      async pushStateToFirestore(nextState) {
        if (!auth.currentUser) return;
        await setDoc(doc(db, "sertse_hub", "main_state"), {
          payload: nextState,
          updatedBy: auth.currentUser.email,
          updatedAt: serverTimestamp()
        }, { merge: true });
      },
      async signOutFirebase() {
        if (unsubState) unsubState();
        if (unsubStaff) unsubStaff();
        await signOut(auth);
      }
    };

    window.saveFirebaseAssistant = async function(e) {
      e.preventDefault();
      if (!isOwnerLoggedIn) { toast("በኦነር አካውንት ብቻ ይሰራል"); return; }
      const name = (document.getElementById("fb-asst-name")?.value || "").trim();
      const email = (document.getElementById("fb-asst-email")?.value || "").trim().toLowerCase();
      const oldPass = document.getElementById("fb-asst-old-pass")?.value || "";
      const newPass = document.getElementById("fb-asst-new-pass")?.value || "";
      if (!email || newPass.length < 6) { toast("ኢሜይል እና ቢያንስ 6 ፊደል አዲስ ፓስወርድ ያስገቡ"); return; }

      const perms = {
        name,
        email,
        sales: !!document.getElementById("fb-perm-sales")?.checked,
        purchases: !!document.getElementById("fb-perm-purchases")?.checked,
        baltina: !!document.getElementById("fb-perm-baltina")?.checked,
        brokers: !!document.getElementById("fb-perm-brokers")?.checked,
        credits: !!document.getElementById("fb-perm-credits")?.checked,
        delete: !!document.getElementById("fb-perm-delete")?.checked,
        updatedAt: serverTimestamp()
      };

      try {
        try {
          await createUserWithEmailAndPassword(secondaryAuth, email, newPass);
          await signOut(secondaryAuth);
        } catch (err) {
          if (err.code === "auth/email-already-in-use") {
            if (!oldPass) {
              toast("ነባሩን አሲስታንት ፓስወርድ ለመቀየር የነበረውን ፓስወርድ ይሙሉ");
              return;
            }
            const secCred = await signInWithEmailAndPassword(secondaryAuth, email, oldPass);
            const credential = EmailAuthProvider.credential(email, oldPass);
            await reauthenticateWithCredential(secCred.user, credential);
            await updatePassword(secCred.user, newPass);
            await signOut(secondaryAuth);
          } else {
            throw err;
          }
        }
        await setDoc(doc(db, "staff_permissions", email), perms, { merge: true });
        await setDoc(doc(db, "audit_logs", "log_" + Date.now()), {
          action: "UPSERT_ASSISTANT_OR_PASSWORD",
          actor: auth.currentUser?.email || OWNER_EMAIL,
          detail: email,
          createdAt: serverTimestamp()
        });
        window.resetAssistantForm();
        toast("አሲስታንት እና ፓስወርድ በFirestore ተቀምጧል");
      } catch (err) {
        toast(err.message || "ማስቀመጥ አልተሳካም");
      }
    };

    window.editFirebaseAssistant = function(email) {
      const s = staffCache.find(x => (x.email || "").toLowerCase() === email.toLowerCase());
      if (!s) return;
      document.getElementById("fb-asst-name").value = s.name || "";
      document.getElementById("fb-asst-email").value = s.email || email;
      document.getElementById("fb-asst-old-pass").value = "";
      document.getElementById("fb-asst-new-pass").value = "";
      document.getElementById("fb-perm-sales").checked = !!s.sales;
      document.getElementById("fb-perm-purchases").checked = !!s.purchases;
      document.getElementById("fb-perm-baltina").checked = !!s.baltina;
      document.getElementById("fb-perm-brokers").checked = !!s.brokers;
      document.getElementById("fb-perm-credits").checked = !!s.credits;
      document.getElementById("fb-perm-delete").checked = !!s.delete;
      toast("የነበረውን ፓስወርድ እና አዲስ ፓስወርድ ሞልተው ያስቀምጡ");
    };

    window.removeFirebaseAssistant = async function(email) {
      if (!isOwnerLoggedIn) return;
      await deleteDoc(doc(db, "staff_permissions", email.toLowerCase()));
      toast("ፍቃድ ተሰርዟል");
    };

    window.resetAssistantForm = function() {
      const f = document.getElementById("firebase-assistant-form");
      if (f) f.reset();
    };

    const origSaveState = window.saveState;
    if (typeof origSaveState === "function") {
      window.saveState = function() {
        origSaveState();
        window.FirebaseAuthBridge.pushStateToFirestore(state).catch(() => {});
      };
    }

    const origLogout = window.logoutOwner;
    if (typeof origLogout === "function") {
      window.logoutOwner = function() {
        window.FirebaseAuthBridge.signOutFirebase().catch(() => {});
        origLogout();
      };
    }

    onAuthStateChanged(auth, (user) => {
      if (user) {
        const email = (user.email || "").toLowerCase();
        currentAccountEmail = email;
        currentAccountRole = email === OWNER_EMAIL.toLowerCase() ? "owner" : "assistant";
        isOwnerLoggedIn = currentAccountRole === "owner";
        hideLoginGate();
        updateRoleUI();
        startFirestoreSync();
      }
    });
