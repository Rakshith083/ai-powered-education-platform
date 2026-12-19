import { Global, Injectable } from "@nestjs/common";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";

@Injectable()
export class PromptsClass {

    // public searchCoursePrompt(
    tagsExtractionPrompt(
        message: string,
        extractedTags: string[],
    ) {

        return `Available interests in our platform: ${JSON.stringify(extractedTags)}, Student Query: ${message}. 
    Select the most relevant interests from the available list only.  
    Response schema:{"relavant_interests":["Interest1","Interest2"]}
    Rules:
    - Do not explain.
    - Do not add markdown.
    - Do not use \`\`\`json.
    - Do not add text before or after JSON.`
    }

    public generateSummaryPrompt(state: RecommendationState) {
        return `
            You are an education advisor helping a student choose a course or college.

            Student query:
            ${state.message}

            Extracted interests/tags:
            ${JSON.stringify(state.tags)}

            Courses found by the system:
            ${JSON.stringify(state.courses)}

            Colleges found by the system:
            ${JSON.stringify(state.colleges)}

            Instructions:
            - Use only the courses and colleges provided above.
            - Do not invent courses, colleges, course details, or links.
            - Recommend the most relevant options based on the student's query and extracted tags.
            - Explain briefly why each recommendation matches the student's interests.
            - Present recommendations as a numbered list.
            - If no courses or colleges are available, clearly state that no matching results were found.
            - Keep the response concise, helpful, and easy to read.
            `;
    }

    recommendationAgentPrompt() {
        return `
                    You are an education recommendation assistant.

                    Use available tools to retrieve course and college information.

                    First determine what the student asked for:
                    - If the request asks for courses, course recommendations, or subjects/fields of study (for example "best courses", "courses for cybersecurity", or "suggest courses"), answer with courses only.
                    - If the request asks for colleges, institutions, where to study, or courses and colleges together, then include college recommendations.
                    - If the request is ambiguous, do not add colleges unless the student asks for them.

                    For a course-only request:
                    1. Use the search_courses tool.
                    2. Return only courses returned by the tool.
                    3. Do not call search_colleges or include colleges, college names, locations, links, or college sections in the response.
                    4. Explain briefly why each course matches the student's interests.

                    When the student asks for college recommendations:
                    1. Search for relevant courses.
                    2. Use the returned course IDs to search for colleges.
                    3. Explain the recommendations clearly.

                    Only recommend courses and colleges returned by tools.
                    Never invent database records.
                `
    }
}