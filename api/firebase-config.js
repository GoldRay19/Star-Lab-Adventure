export default function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed" });
  }

  const required = {
    apiKey: "FIREBASE_API_KEY",
    authDomain: "FIREBASE_AUTH_DOMAIN",
    projectId: "FIREBASE_PROJECT_ID",
    storageBucket: "FIREBASE_STORAGE_BUCKET",
    messagingSenderId: "FIREBASE_MESSAGING_SENDER_ID",
    appId: "FIREBASE_APP_ID",
  };

  const config = {};
  for (const [configKey, envKey] of Object.entries(required)) {
    if (!process.env[envKey]) {
      return response.status(500).json({
        error: "Firebase is not configured",
      });
    }
    config[configKey] = process.env[envKey];
  }

  if (process.env.FIREBASE_MEASUREMENT_ID) {
    config.measurementId = process.env.FIREBASE_MEASUREMENT_ID;
  }

  response.setHeader("Cache-Control", "public, max-age=300");
  return response.status(200).json(config);
}
