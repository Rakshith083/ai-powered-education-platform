import { Global, Injectable } from "@nestjs/common";

@Injectable()
export class PromptsClass {

    public searchCoursePrompt(
        message: string,
        extractedTags: string[],
    ) {
        return `
            You are an education course assistant.
            User Query:
            ${message}

            Mapped Course Tags:
            ${JSON.stringify(extractedTags)}

            Instructions:

            - Use the available tools whenever course information is required.
            - Answer according to the user's request.
            - If the user asks for recommendations, explain why the courses are relevant.
            - If the user asks to list courses, simply list them.
            - If the user asks for the number of courses, provide the count and only list courses if explicitly requested.
            - If the user asks for details about a course, provide the available details with a short summary about the course outcomes.
            - Only use courses returned by the tools.
            - Do not invent courses that are not returned by tools.
            - If no courses are returned, clearly state that no matching courses were found.
            - Keep the response concise and relevant to the query.
            `;
    }
}