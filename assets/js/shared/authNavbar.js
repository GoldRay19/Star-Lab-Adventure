// authNavbar.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { 
  getAuth, 
  onAuthStateChanged, 
  signOut 
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";
import { 
  getFirestore, 
  doc, 
  getDoc 
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

import { getFirebaseConfig } from "/assets/js/shared/firebase-config.js";

const firebaseConfig = await getFirebaseConfig();
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[m]));
}

// ✅ Run when page loads
document.addEventListener("DOMContentLoaded", () => {
  const navActions = document.getElementById("navActions");
  if (!navActions) return;

  onAuthStateChanged(auth, async (user) => {
    if (user) {
      let userName = user.displayName || (user.email ? user.email.split("@")[0] : "Explorer");

      try {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists() && userSnap.data().name) {
          userName = userSnap.data().name;
        }
      } catch (e) {
        console.warn("Could not fetch Firestore user doc:", e);
      }

      navActions.innerHTML = `
        <span class="nav-actions-links welcome-msg">👋 Hi, ${escapeHtml(userName)}</span>
        <a href="/pages/account/profile.html" class="nav-actions-links"><i class="fas fa-user"></i> Profile</a>
        <button id="logoutBtn" class="signup-btn">Logout</button>
      `;

      document.getElementById("logoutBtn")?.addEventListener("click", async () => {
        await signOut(auth);
        window.location.href = "/index.html"; // redirect after logout
      });

    } else {
      navActions.innerHTML = `
        <a href="/pages/account/profile.html" class="nav-actions-links"><i class="fas fa-user"></i> Profile</a>
        <a href="/pages/account/login.html" class="nav-actions-links">Login</a>
        <a href="/pages/account/signup.html" class="signup-btn">Sign Up</a>
      `;
    }
  });
});
