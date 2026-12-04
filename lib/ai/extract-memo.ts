import { ChatGoogle } from "@langchain/google/node"
import "server-only"
import { MemoExtraction, memoExtractionSchema } from "./memo-schema"
import { HumanMessage } from "@langchain/core/messages";



const model = new ChatGoogle({
    model: process.env.GEMINI_MODEL??"gemini-3.5-flash-lite",
    maxRetries:2,
})

const extractor = model.withStructuredOutput(memoExtractionSchema);

const INSTRUCTIONS = `You read shop memos (handwritten or printed) and extract product data.
Rules:
- Extract every product line you can see.
- Copy names exactly as written. Never invent products, SKUs or prices.
- Use null when a value is missing or unreadable.
- Price and quantity are plain numbers: no currency symbols, no units.`;

export async function extractMemo(imageBase64:string,mimeType:string):Promise<MemoExtraction>{
   const message = new HumanMessage({
     contentBlocks:[
        {type:"text",text:INSTRUCTIONS},
        {type:"image",mimeType,data:imageBase64}
     ]
   });
   return extractor.invoke([message]);
}

