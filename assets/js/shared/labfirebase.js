// ✅ Import Firebase SDK (modular)
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { getFirestore, doc, updateDoc, arrayUnion, increment, getDoc } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";

import { getFirebaseConfig } from "/assets/js/shared/firebase-config.js";

const firebaseConfig = await getFirebaseConfig();
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// 🔹 Mark a lab as completed
export async function markLabCompleted(userUID, labId, labName) {
  const userRef = doc(db, "users", userUID);
  const snap = await getDoc(userRef);

  if (!snap.exists()) return;
  const data = snap.data();

  // 🔹 Check if lab already completed
  const alreadyCompleted = (data.achievements || []).some(a => a.labId === labId);
  if (alreadyCompleted) {
    alert(`⚠️ You have already completed ${labName}.`);
    return; // stop here
  }

  // 🔹 Otherwise, add achievement
  const achievement = {
    labId: labId,
    labName: labName,
    completedAt: new Date().toISOString()
  };

  await updateDoc(userRef, {
    labsCompleted: increment(1),
    achievements: arrayUnion(achievement)
  });

  await checkAndAwardBadge(userUID);
  alert(`🎉 Congrats! You completed ${labName}. Check your Achievements page.`);
}


// 🔹 Badge awarding logic
async function checkAndAwardBadge(userUID) {
  const userRef = doc(db, "users", userUID);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return;

  const data = snap.data();
  const completed = data.labsCompleted || 0;
  let newBadge = null;

  if (completed === 1 && !data.badges?.includes("Bronze Explorer")) {
    newBadge = "Bronze Explorer";
  } else if (completed === 5 && !data.badges?.includes("Silver Scientist")) {
    newBadge = "Silver Scientist";
  } else if (completed === 10 && !data.badges?.includes("Gold Innovator")) {
    newBadge = "Gold Innovator";
  }

  if (newBadge) {
    await updateDoc(userRef, { badges: arrayUnion(newBadge) });
  }
}

// 🔹 Attach button for completion
// 🔹 Attach button for completion
export function setupLabCompletion(labId, labName) {
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      const completeBtn = document.getElementById("completeLabBtn");
      if (!completeBtn) return;

      // 🔍 Check if lab already completed
      const userRef = doc(db, "users", user.uid);
      const snap = await getDoc(userRef);

      if (snap.exists()) {
        const data = snap.data();
        const alreadyCompleted = (data.achievements || []).some(a => a.labId === labId);

        if (alreadyCompleted) {
          completeBtn.disabled = true;
          completeBtn.innerHTML = "✔ Lab Completed";
        }
      }

      // 🎯 On click: mark lab as completed
      completeBtn.addEventListener("click", () => {
        markLabCompleted(user.uid, labId, labName).then(() => {
          completeBtn.disabled = true;
          completeBtn.innerHTML = "✔ Lab Completed";
        });
      });
    }
  });
}


// ***********************************************
document.getElementById("completeLabBtn").addEventListener("click", () => {
  // Small click animation
  const btn = document.getElementById("completeLabBtn");
  btn.style.transform = "scale(0.9)";
  setTimeout(() => {
    btn.style.transform = "scale(1)";
  }, 200);

  // 🎉 Optional confetti effect
  // You can integrate a library like canvas-confetti here
});
