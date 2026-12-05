export async function getFirebaseConfig() {
  const response = await fetch("/api/firebase-config", {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error("Firebase configuration is unavailable");
  }

  return response.json();
}
