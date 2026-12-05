
import {
  getFirestore,
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

// const db = getFirestore(app);


// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

import { getFirebaseConfig } from "/assets/js/shared/firebase-config.js";

const firebaseConfig = await getFirebaseConfig();
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

// ✅ Email/Password Signup Handler
document.getElementById("signup-btn").addEventListener("click", () => {
  const name = document.getElementById("name").value.trim();
  const userClass = document.getElementById("class").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirm-password").value.trim();
  const messageEl = document.getElementById("message");

  // Basic validation
  if (!name || !userClass || !email || !password || !confirmPassword) {
    messageEl.textContent = "Please fill in all fields.";
    messageEl.style.color = "#f44";
    return;
  }

  if (password !== confirmPassword) {
    messageEl.textContent = "Passwords do not match.";
    messageEl.style.color = "#f44";
    return;
  }

  // Firebase signup
  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      return updateProfile(userCredential.user, {
        displayName: name,
      });
    })
    .then(async () => {
  const user = auth.currentUser;
  const userDocRef = doc(db, "users", user.uid);

  await setDoc(userDocRef, {
    name: user.displayName,
    email: user.email,
    class: userClass,
    labsCompleted: 0,
    badges: [],
    about: "",
    createdAt: new Date()
  });

  window.location.href = "/index.html";
})

});

// ✅ Google Signup Handler
document.getElementById("google-signup-btn").addEventListener("click", () => {
  const messageEl = document.getElementById("message");

  signInWithPopup(auth, provider)
  .then(async (result) => {
    const user = result.user;
    const userDocRef = doc(db, "users", user.uid);

    // Only create the doc if it doesn’t exist
    await setDoc(userDocRef, {
      name: user.displayName,
      email: user.email,
      class: "", // let them update later
      labsCompleted: 0,
      badges: [],
      about: "",
      createdAt: new Date()
    }, { merge: true });

    window.location.href = "/index.html";
  })

});
