async function initializeFirebase() {
  const response = await fetch("/api/firebase-config");
  if (!response.ok) throw new Error("Firebase configuration unavailable");

  const firebaseConfig = await response.json();
  firebase.initializeApp(firebaseConfig);
  return { auth: firebase.auth(), db: firebase.firestore() };
}

let auth;
let db;

const calendar = document.getElementById('calendar');
const totalStreakDiv = document.getElementById('totalStreak');
const monthYearDiv = document.getElementById('monthYear');

// Map labs/login counts to color intensity
function getColorForCount(count) {
  if(count === 0) return '#2c2c2c'; // no login/labs
  if(count === 1) return '#fff176'; // login or 1 lab
  if(count === 2) return '#ffeb3b';
  return '#fbc02d'; // 3+ labs
}

// Generate calendar grid
function generateCalendar(labsPerDay) {
  calendar.innerHTML = "";

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  // Month & Year display
  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  monthYearDiv.textContent = `${monthNames[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    const emptyCell = document.createElement('div');
    emptyCell.classList.add('day');
    calendar.appendChild(emptyCell);
  }

  // Fill days
  for (let day = 1; day <= lastDate; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    const count = labsPerDay[dateStr] || 0; // includes login or labs

    const dayCell = document.createElement('div');
    dayCell.classList.add('day');
    dayCell.textContent = day;
    dayCell.style.backgroundColor = getColorForCount(count);
    dayCell.setAttribute('data-tooltip', count === 0 ? 'No login today' : `${count} lab(s) / login`);

    // Highlight today
    const todayStr = today.toISOString().split('T')[0];
    if(dateStr === todayStr) dayCell.classList.add('today');

    calendar.appendChild(dayCell);
  }

  updateTotalStreak(labsPerDay);
}

// Calculate streak
function updateTotalStreak(labsPerDay) {
  const today = new Date();
  let streakCount = 0;

  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    if(labsPerDay[dateStr] !== undefined && labsPerDay[dateStr] > 0) streakCount++;
    else break;
  }

  totalStreakDiv.textContent = `Current streak: ${streakCount} day(s)`;
}

// Convert achievements + logins into a date-count map
function parseDataToLabsPerDay(achievements=[], logins=[]) {
  const labsPerDay = {};

  // Count labs per date
  achievements.forEach(entry => {
    const dateStr = entry.completedAt.split('T')[0];
    labsPerDay[dateStr] = (labsPerDay[dateStr] || 0) + 1;
  });

  // Add login days if not already counted
  logins.forEach(dateStr => {
    if(!labsPerDay[dateStr]) labsPerDay[dateStr] = 1; // light color for login
  });

  return labsPerDay;
}

// Fetch Firestore data and render calendar
function fetchAndRenderCalendar(uid) {
  db.collection('users').doc(uid).get().then(doc => {
    if(doc.exists) {
      const achievements = doc.data().achievements || [];
      const logins = doc.data().logins || [];
      const labsPerDay = parseDataToLabsPerDay(achievements, logins);
      generateCalendar(labsPerDay);
    } else {
      generateCalendar({});
    }
  }).catch(console.error);
}

// Mark today's login in Firestore
function markLogin(uid) {
  const todayStr = new Date().toISOString().split('T')[0];
  const userRef = db.collection('users').doc(uid);
  userRef.update({
    logins: firebase.firestore.FieldValue.arrayUnion(todayStr)
  }).catch(error => {
    console.error("Error marking login:", error);
  });
}

initializeFirebase()
  .then((firebaseServices) => {
    auth = firebaseServices.auth;
    db = firebaseServices.db;

    auth.onAuthStateChanged(user => {
      if (user) {
        const uid = user.uid;
        markLogin(uid);
        fetchAndRenderCalendar(uid);
      } else {
        calendar.innerHTML = "<p>Please log in to see your daily streak.</p>";
      }
    });
  })
  .catch(console.error);
