import { appendFile } from "fs/promises";
import path from "path";

interface FeedbackEntry {
  timestamp: string;
  prompt: string;
  response: string;
  mode: string;
  rating: "helpful" | "not_helpful";
}

const feedbackFile = path.resolve(import.meta.dirname, "..", "feedback.jsonl");

export async function saveFeedback(feedback: FeedbackEntry): Promise<void> {
  const line = JSON.stringify(feedback) + "\n";
  await appendFile(feedbackFile, line, "utf-8");
}
