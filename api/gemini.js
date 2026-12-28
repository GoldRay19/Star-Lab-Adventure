import { readAnswer } from "./_gemini-answer.js";

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";
const TIMEOUT_MS = 9000;

// The browser only gets these messages, never the text of an upstream error.
const FAILURES = {
  blocked: [422, "I can't answer that one. Please try a different question."],
  empty: [502, "The AI service gave no answer. Please try again."],
  malformed: [502, "The AI service gave an answer I couldn't read. Please try again."],
  busy: [429, "The AI service is busy. Please try again in a moment."],
  timeout: [504, "The AI service took too long. Please try again."],
  unavailable: [502, "AI service unavailable"],
};

function fail(response, reason) {
  const [status, error] = FAILURES[reason];
  return response.status(status).json({ error, reason });
}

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

  let data;
  try {
    const upstream = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt.trim() }] }],
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!upstream.ok) {
      console.error("Gemini request failed with status", upstream.status);
      return fail(response, upstream.status === 429 ? "busy" : "unavailable");
    }
    data = await upstream.json();
  } catch (error) {
    // Only the name: a message can hold parts of the answer.
    console.error("Gemini request failed:", error.name);
    if (error.name === "TimeoutError") return fail(response, "timeout");
    return fail(response, error.name === "SyntaxError" ? "malformed" : "unavailable");
  }

  const answer = readAnswer(data);
  return answer.reason ? fail(response, answer.reason) : response.status(200).json(answer);
}
