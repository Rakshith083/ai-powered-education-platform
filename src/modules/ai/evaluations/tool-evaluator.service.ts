import { Injectable } from '@nestjs/common';
import { AIMessage, HumanMessage } from '@langchain/core/messages';

import { RecommendationAgent } from '../agents/recommendation.agent';
import { RecommendationState } from '../graph/interfaces/recommendation-state.interface';
import { Intent } from '../graph/enums/intent.enum';
import { toolEvaluationDataset } from './tool-evaluation-dataset';

export interface ToolEvaluationResult {
    input: string;
    expectedTools: string[];
    actualTools: string[];
    passed: boolean;
}

export interface ToolEvaluationSummary {
    total: number;
    passed: number;
    failed: number;
    accuracy: number;
    results: ToolEvaluationResult[];
}

@Injectable()
export class ToolEvaluatorService {
    constructor(
        private readonly recommendationAgent: RecommendationAgent,
    ) { }

    async evaluate(): Promise<ToolEvaluationSummary> {
        const results: ToolEvaluationResult[] = [];

        for (const test of toolEvaluationDataset) {
            const state: RecommendationState = {
                message: test.input,

                intent: test.input.toLowerCase().includes('college')
                    ? Intent.RECOMMEND_COLLEGES
                    : Intent.RECOMMEND_COURSES,

                tags: test.tags,
                courses: [],
                colleges: [],
                response: '',
                messages: [
                    new HumanMessage(test.input),
                ],
            };

            const agentResult =
                await this.recommendationAgent.execute(state);

            const businessTools = new Set([
                'search_courses',
                'search_colleges',
            ]);

            const actualTools = agentResult.messages
                .filter(
                    (message): message is AIMessage =>
                        message instanceof AIMessage,
                )
                .flatMap(
                    message =>
                        message.tool_calls?.map(
                            call => call.name,
                        ) ?? [],
                )
                .filter(name => businessTools.has(name));

            const passed =
                JSON.stringify(actualTools) ===
                JSON.stringify(test.expectedTools);

            results.push({
                input: test.input,
                expectedTools: test.expectedTools,
                actualTools,
                passed,
            });
        }

        const passed = results.filter(
            result => result.passed,
        ).length;

        return {
            total: results.length,
            passed,
            failed: results.length - passed,
            accuracy:
                results.length > 0
                    ? (passed / results.length) * 100
                    : 0,
            results,
        };
    }
}