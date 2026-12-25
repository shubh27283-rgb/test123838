# Kognis — Final Deployment Bundle (Flat, No Suffixes)

All files are placed directly at the root of the archive with clean filenames (no `_2` or `_3` suffixes):

- `index.html` — Google auth gate, `localStorage` + Firestore sync hooks, `pyq:0` in `blank().quest`, safe wipe handler, and `srsGet`/`srsLabel` exports.
- `flashcards.js` — clean `window.fcRestore` export and SRS grading.
- `formulas.js` — formula list and SRS status rendering.
- `pyq.js` — `.pqact2` XP anchor fix.
- `cloud-sync.js` — Firebase Google Auth + Firestore sync (`users/{uid}`).
- `auth-gate.css` — sign-in modal and top-bar user chip styles.
- `firestore.rules` — per-user Firestore security rules.

## Deploy to GitHub Pages
1. Replace `firebaseConfig` placeholders in `cloud-sync.js`.
2. Enable **Google** sign-in in Firebase Console -> Authentication.
3. Add your `*.github.io` domain (and `localhost`) to Authorized domains.
4. Publish `firestore.rules`.
5. Upload all files from this ZIP directly to your repository root.
