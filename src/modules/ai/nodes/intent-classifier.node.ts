import { Injectable, Inject } from "@nestjs/common";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";
import type { AiModel } from "../models/interfaces/ai-model.interface";
import { Intent } from "../graph/enums/intent.enum";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";

@Injectable()
export class IntentClassifierNode {

    constructor(
        @Inject('AI_MODEL')
        private readonly model: AiModel,
    ) { }
    private readonly logger = new CustomLogger(IntentClassifierNode.name)

    async execute(state: RecommendationState,): Promise<RecommendationState> {
        this.logger.log("Running intent classifier")
        const prompt = `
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

            OUTPUT INSTRUCTIONS:
            - Return ONLY the exact intent value.
            - Do not include explanations.
            - Do not include markdown.
            - Do not include quotes.
            - Do not include additional text.
            `;

        let intentResponse: string;
        try { intentResponse = await this.model.invoke(prompt) }
        catch (e) {
            this.logger.error(`Error invoking AI model for intent classification: ${e}`)
            throw new Error(`Error invoking AI model for intent classification: ${e}`);
        }

        const intentMap: Record<string, Intent> = {
            [Intent.LIST_COURSES]: Intent.LIST_COURSES,
            [Intent.LIST_COLLEGES]: Intent.LIST_COLLEGES,
            [Intent.RECOMMEND_COURSES]: Intent.RECOMMEND_COURSES,
            [Intent.RECOMMEND_COLLEGES]: Intent.RECOMMEND_COLLEGES,
            [Intent.COURSE_DETAILS]: Intent.COURSE_DETAILS,
        };

        const intent = intentMap[intentResponse.trim()];

        if (!intent) {
            this.logger.error(`Failed to classify intent`)
            throw new Error(`Invalid intent returned by the model: ${intentResponse}`);
        }
        this.logger.log(`Intent found: ${intent}`)
        state.intent = intent;
        return state;
    }
}