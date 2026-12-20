import z from "zod";

export const RecommendationOutputSchema = z.object(
    {
        courses: z.array(
            z.object({
                courseId: z.number().int(),
                courseName: z.string(),
                reason: z.string()
            })
        ),
        colleges: z.array(
            z.object({
                collegeId: z.number().int(),
                collegeName: z.string(),
                state:z.string(),
                city:z.string(),
                website:z.string(),
                reason: z.string()
            })
        ),

        summary: z.string(),
    }
)

export type RecommendationOutput=z.infer< typeof RecommendationOutputSchema>