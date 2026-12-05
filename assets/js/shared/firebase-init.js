// firebase-init.js

(async function initializeFirebase() {
  try {
    const response = await fetch("/api/firebase-config");
    if (!response.ok) throw new Error("Firebase configuration unavailable");

    const firebaseConfig = await response.json();
    firebase.initializeApp(firebaseConfig);
    firebase.auth();
    firebase.firestore();
  } catch (error) {
    console.error(error);
  }
})();
