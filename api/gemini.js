export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return response.status(500).json({ error: "AI service is not configured" });
  }

  const prompt = request.body?.prompt;
  if (typeof prompt !== "string" || !prompt.trim()) {
    return response.status(400).json({ error: "A prompt is required" });
  }

  if (prompt.length > 4000) {
    return response.status(400).json({ error: "Prompt is too long" });
  }

  try {
    const upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt.trim() }] }],
        }),
      }
    );

    const data = await upstream.json();
    if (!upstream.ok) {
      return response.status(upstream.status).json({
        error: data.error?.message || "AI request failed",
      });
    }

    return response.status(200).json(data);
  } catch (error) {
    console.error("Gemini proxy error:", error);
    return response.status(502).json({ error: "AI service unavailable" });
  }
}
