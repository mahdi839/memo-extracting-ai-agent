import {z} from "zod";

export const categorySchema = z.object({
    name: z.string().trim().min(1,"name is required").max(50,"keep it under 50 characters")
})