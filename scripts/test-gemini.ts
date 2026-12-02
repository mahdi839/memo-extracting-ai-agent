import "dotenv/config";
import { ChatGoogle } from "@langchain/google/node";

const model = new ChatGoogle({
  model: process.env.GEMINI_MODEL ?? "gemini-4-hydrogen",
  maxRetries: 2
});

async function main() {
  const response = await model.invoke("Say hello in one short sentence.");
  console.log("Gemini says:", response.text);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});