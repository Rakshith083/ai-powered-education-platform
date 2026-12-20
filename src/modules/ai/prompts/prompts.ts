import { Global, Injectable } from "@nestjs/common";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";
import { Intent } from "../graph/enums/intent.enum";

@Injectable()
export class PromptsClass {

    tagsExtractionUpdatedPrompt() {
        // const previousMessages = messages.slice(0, -1);
        // const history = previousMessages.slice(-8)
        //     .map(m => ({
        //         role: m.getType(),
        //         content: m.content,
        //     }))
        //     .join('\n');;

        return `
            You are a precise course-interest extraction system.

            AVAILABLE TAGS:
            {availableTags}

            TASK:
            Identify the student's actual interests from the
            current user message.

            IMPORTANT:
            AVAILABLE TAGS is a vocabulary of allowed values.
            It is NOT a list of the student's interests.

            RULES:
            1. Select only tags that match the student's interests.
            2. Never return all available tags.
            3. Use previous conversation messages only when the current message refers to earlier interests.
            4. For references such as "those fields", identify the specific interests mentioned earlier.
            5. Do not include unrelated tags.
            6. Do not expand into every related technical field.
            7. Return an empty array if no relevant interests exist.
            8. Every returned tag must exactly match an entry in AVAILABLE TAGS.
            9. Prioritize the student's previous messages over the assistant's recommendations.
            10. Do not treat every course or college mentioned by the assistant as a new student interest.

            FOLLOW-UP RULES:
            - Preserve the student's original interests.
            - Do not replace original interests with related specializations.
            - Do not introduce additional interests unless the student explicitly mentions them.
            - Treat AI recommendations as suggestions, not as newly expressed student interests.

            OUTPUT:
            {{"relevant_interests":["Tag1","Tag2"]}}

            Return valid JSON only.
    `;
    }

    tagsExtractionPrompt(
        message: string,
        availableTags: string[],
        messages: any[]
    ) {
        const previousMessages = messages.slice(0, -1);
        const history = previousMessages.slice(-8)
            .map(m => ({
                role: m.getType(),
                content: m.content,
            }))
            .join('\n');;

        return `
                You are a precise course-interest extraction system.

                AVAILABLE TAGS:
                ${JSON.stringify(availableTags)}

                PREVIOUS CONVERSATION:
                ${history}

                CURRENT USER MESSAGE:
                ${message}

                TASK:
                Identify the student's actual interests.

                IMPORTANT:
                AVAILABLE TAGS is a vocabulary of allowed values. It is NOT a list of the student's interests.

                RULES:

                1. Select only tags that match the student's interests.
                2. Never return all available tags.
                3. Use previous conversation only when the current message refers to earlier interests.
                4. For references such as "those fields", identify the specific interests mentioned earlier.
                5. Do not include unrelated tags.
                6. Do not expand into every related technical field.
                7. Return an empty array if no relevant interests exist.
                8. Every returned tag must exactly match an entry in AVAILABLE TAGS.
                9. When using conversation history, prioritize the student's previous messages over the assistant's recommendations.
                10. Do not treat every course or college mentioned by the assistant as a new student interest.

                FOLLOW-UP RULES:
                - When the student says "those fields", "same interests", or similar phrases, identify the interests expressed in their previous messages.
                - Preserve the student's original interests.
                - Do not replace original interests with related specializations.
                - Do not introduce additional interests unless the student explicitly mentions them.    
                - Treat AI recommendations as suggestions, not as newly expressed student interests.

                OUTPUT:
                    {
                    "relevant_interests": ["Tag1", "Tag2"]
                    }

                Return valid JSON only.
                `;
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

            TOOL SELECTION PRIORITY:
            1. Identify the exact information requested by the student.
            2. For course-only requests:
            - Call search_courses.
            - Do not call search_colleges.
            - Do not include college recommendations.

            3. For college requests:
            - Use search_courses when course IDs must first be discovered.
            - Then call search_colleges.
            4. Do not call extra tools merely because they are available.
            5. Stop calling tools once sufficient information
            has been retrieved to answer the request.
        `
    }

    intentClassifierPrompt(state: RecommendationState) {
        const previousMessages = state.messages.slice(0, -1);
        const history = previousMessages.slice(-8).map(m => ({
            role: m.getType(),
            content: m.content,
        }));
        return `
            You are an expert intent classification system for an AI-powered
            education discovery platform.

            Your task is to analyze the user's query and classify it into
            EXACTLY ONE of the following intents.

            AVAILABLE INTENTS:

            1. ${Intent.RECOMMEND_COURSES}
            - User wants course suggestions or recommendations.
            - User mentions interests, skills, career goals, or preferences.
            - User asks which courses are suitable for them.
            - Questions containing "suggest", "recommend", "best",
                "suitable", or "should I learn" generally belong here.
            - Examples:
                "I like AI and ML, suggest good courses"
                "Which courses are best for someone interested in coding?"
                "I want to become a data scientist"
                "Suggest courses related to cybersecurity"

            2. ${Intent.LIST_COURSES}
            - User wants to browse or retrieve a list of courses.
            - User is NOT asking for personalized recommendations.
            - Examples:
                "List all available courses"
                "Show me all courses"
                "What courses are available?"
                "Display the course catalog"

            3. ${Intent.RECOMMEND_COLLEGES}
            - User wants college recommendations based on interests,
                courses, career goals, location, or preferences.
            - Examples:
                "Suggest colleges for computer science"
                "Which colleges are best for AI?"
                "Recommend engineering colleges in Bangalore"

            4. ${Intent.LIST_COLLEGES}
            - User wants to browse or retrieve colleges without
                personalized recommendations.
            - Examples:
                "List all colleges"
                "Show available colleges"
                "Which colleges are registered?"

            5. ${Intent.COURSE_DETAILS}
            - User requests information about a specific course.
            - Examples:
                "Tell me about the BCA course"
                "What is the duration of MCA?"
                "Explain the eligibility for B.Tech"

           CLASSIFICATION RULES:

            1. Classify based on the user's underlying intention,
            not just keywords such as "list", "show", or "suggest".

            2. COURSE RECOMMENDATION:
            If the user wants courses based on interests,
            skills, preferences, or career goals,
            classify as ${Intent.RECOMMEND_COURSES}.

            3. COLLEGE RECOMMENDATION:
            If the user wants colleges based on a specific
            course, subject, specialization, or interest,
            ALWAYS classify as ${Intent.RECOMMEND_COLLEGES}.

            This rule applies even when the user uses words
            such as "list", "show", "display", or "find".

            Examples:
            "List colleges offering AI courses"
            -> ${Intent.RECOMMEND_COLLEGES}

            "Show colleges providing Machine Learning courses"
            -> ${Intent.RECOMMEND_COLLEGES}

            "Find colleges offering BCA"
            -> ${Intent.RECOMMEND_COLLEGES}

            4. LIST COURSES:
            If the user wants to browse available courses
            without requesting personalized suggestions,
            classify as ${Intent.LIST_COURSES}.

            5. LIST COLLEGES:
            If the user wants to browse colleges without
            specifying a course, subject, specialization,
            or interest, classify as ${Intent.LIST_COLLEGES}.

            6. COURSE DETAILS:
            If the user asks for information about a specific
            course, classify as ${Intent.COURSE_DETAILS}.

            7. PRIORITY RULE:
            When a query contains both listing language
            and recommendation criteria, prioritize
            recommendation intent.

            8. Return exactly ONE valid intent.

            USER QUERY:
            ${JSON.stringify(state.message)}

            CONVERSATION CONTEXT:
            ${JSON.stringify(history)}

            CURRENT USER QUERY:
            ${JSON.stringify(state.message)}

            CONVERSATION-AWARE CLASSIFICATION RULES:
            1. Classify the CURRENT user query, not the entire conversation.
            2. Use previous messages only to understand references, omitted subjects, and follow-up questions.
            3. If the user refers to a previously recommended course and asks which colleges offer it, classify as:
            ${Intent.RECOMMEND_COLLEGES}
            4. If the user refers to a previous college recommendation and asks about a particular course, classify according to the information requested.
            5. Do not automatically reuse the previous intent.
            6. If the current query clearly expresses a new intent, prioritize the current query over conversation history.
            7. Never invent missing conversation details.

            OUTPUT INSTRUCTIONS:
            - Return ONLY the exact intent value.
            - Do not include explanations.
            - Do not include markdown.
            - Do not include quotes.
            - Do not include additional text.
            `
    }
}