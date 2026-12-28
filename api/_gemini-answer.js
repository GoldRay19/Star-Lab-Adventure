// The underscore keeps Vercel from turning this helper into a public route.

const BLOCKED = new Set([
  "SAFETY",
  "BLOCKLIST",
  "PROHIBITED_CONTENT",
  "SPII",
  "RECITATION",
  "IMAGE_SAFETY",
]);

/**
 * Reduce a Gemini response to what the page needs.
 * Returns { text, truncated } or { reason: "blocked" | "empty" | "malformed" }.
 */
export function readAnswer(data) {
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    return { reason: "malformed" };
  }
  if (data.promptFeedback?.blockReason) return { reason: "blocked" };
  if (data.candidates === undefined) return { reason: "empty" };
  if (!Array.isArray(data.candidates)) return { reason: "malformed" };

  const candidate = data.candidates[0];
  if (candidate === undefined) return { reason: "empty" };
  if (candidate === null || typeof candidate !== "object") return { reason: "malformed" };
  if (BLOCKED.has(candidate.finishReason)) return { reason: "blocked" };

  const parts = candidate.content?.parts ?? [];
  if (!Array.isArray(parts)) return { reason: "malformed" };
  const text = parts
    .filter((part) => typeof part?.text === "string" && part.thought !== true)
    .map((part) => part.text)
    .join("")
    .trim();
  if (text === "") return { reason: "empty" };
  return { text, truncated: candidate.finishReason === "MAX_TOKENS" };
}
