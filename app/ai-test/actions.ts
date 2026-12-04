"use server";

import { extractMemo } from "@/lib/ai/extract-memo";
import type { MemoExtraction } from "@/lib/ai/memo-schema";

export type ExtractState = {
  result?: MemoExtraction;
  error?: string;
};

export async function extractMemoAction(
  prevState: ExtractState,
  formData: FormData,
): Promise<ExtractState> {
  const image = formData.get("image");

  if (!(image instanceof File) || image.size === 0) {
    return { error: "Please choose an image first." };
  }

  if (!image.type.startsWith("image/")) {
    return { error: "That file is not an image." };
  }

  try {
    const bytes = Buffer.from(await image.arrayBuffer());
    const result = await extractMemo(bytes.toString("base64"), image.type);

    console.log("Gemini result:", JSON.stringify(result, null, 2));

    return { result };
  } catch (error) {
    console.error("Extraction failed:", error);
    return { error: "Gemini could not read the memo. Check the terminal for details." };
  }
}