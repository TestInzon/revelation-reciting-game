// Firebase configuration for the 13 Pages Project hub + 13 Pages Showdown.
//
// Project: the-13-pages-project (free Spark plan), created 16 Dec 2026
// under Paul's test Google account (paulinzon2@gmail.com), project name
// "13 Pages Project", project number 364523147055. Migrated from the old
// project revelation-reciting-game (kept intact as a fallback) so that
// Firebase's built-in sign-in emails render %APP_NAME% from the project
// name "13 Pages Project" instead of the old project ID. The IDs
// "13-pages-project" and "13pages-project" were rejected by the console
// ("Project ID must start with a lowercase letter"), hence the
// "the-13-pages-project" ID. Realtime Database:
// https://the-13-pages-project-default-rtdb.firebaseio.com (us-central1),
// with the rules from database.rules.json published 16 Dec 2026.
//
// These values are public web-app identifiers, not passwords, but the
// database security rules decide who can read and write.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDFn1FaFmc5D91Hcx7qH18iKdjSsf1JX2w",
  authDomain: "the-13-pages-project.firebaseapp.com",
  databaseURL: "https://the-13-pages-project-default-rtdb.firebaseio.com",
  projectId: "the-13-pages-project",
  storageBucket: "the-13-pages-project.firebasestorage.app",
  messagingSenderId: "364523147055",
  appId: "1:364523147055:web:783ad07c66f9771f0bdbda"
};

// Optional visitor analytics (GoatCounter).
//
// This game's OWN GoatCounter site code, added to Paul's GoatCounter account
// on 15 Dec 2026 as a second, separate site. Do NOT replace this with the
// 13 Pages code: this game's statistics must stay separate from the live
// 13 Pages dashboard. Dashboard:
// https://revelation-reciting-game.goatcounter.com/
window.GOATCOUNTER_CODE = "revelation-reciting-game";
