// cloud-sync.js (Firebase v10 modular)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect,
  getRedirectResult, onAuthStateChanged, signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore, doc, getDoc, setDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBQXcb-NqSCtG84_kKZ6E6yaBTvP6snM4Y",
  authDomain: "kognis-e485f.firebaseapp.com",
  projectId: "kognis-e485f",
  storageBucket: "kognis-e485f.firebasestorage.app",
  messagingSenderId: "588137750104",
  appId: "1:588137750104:web:4e33f8f0e9eb5d9ed5342d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

let currentUser = null;
let pushTimer = null;

export function initCloudAuth({ onReady, onUserChange, getState, applyRemoteState }) {
  getRedirectResult(auth).catch(() => {});

  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    onUserChange?.(user);

    if (!user) {
      onReady?.(null);
      return;
    }

    const ref = doc(db, "users", user.uid);
    const snap = await getDoc(ref);
    const local = getState() || {};
    const localTs = local._syncedAt || 0;

    if (snap.exists()) {
      const remote = snap.data() || {};
      const remoteTs = remote.syncedAt || 0;
      if (remote.state && remoteTs >= localTs) {
        applyRemoteState({ ...remote.state, _syncedAt: remoteTs });
      } else {
        await pushStateNow(local);
      }
    } else {
      await pushStateNow(local);
    }

    onReady?.(user);
  });
}

export async function signInWithGoogle() {
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    if (e?.code === "auth/popup-blocked" || e?.code === "auth/operation-not-supported-in-this-environment") {
      await signInWithRedirect(auth, provider);
    } else {
      throw e;
    }
  }
}

export function signOutGoogle() {
  return signOut(auth);
}

export function scheduleCloudSync(state) {
  if (!currentUser) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => pushStateNow(state), 800);
}

export async function pushStateNow(state) {
  if (!currentUser || !state) return;
  const syncedAt = Date.now();
  state._syncedAt = syncedAt;
  const { _syncedAt, ...cleanState } = state;
  await setDoc(
    doc(db, "users", currentUser.uid),
    {
      email: currentUser.email || "",
      name: currentUser.displayName || "",
      syncedAt,
      updatedAt: serverTimestamp(),
      state: cleanState,
    },
    { merge: true }
  );
}
