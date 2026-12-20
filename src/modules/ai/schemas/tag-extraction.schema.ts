import { StructuredOutputParser } from "@langchain/core/output_parsers";
import z from "zod";

export const TagExtractorSchema = z.object({
    relevant_interests: z.array(z.string())
})

export const TagExtractionParser = StructuredOutputParser.fromZodSchema(TagExtractorSchema)