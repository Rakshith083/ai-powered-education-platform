import { Injectable } from '@nestjs/common';

import { IntentClassifierNode } from '../nodes/intent-classifier.node';
import { evaluationDataset } from './evaluation-dataset';
import { RecommendationState } from '../graph/interfaces/recommendation-state.interface';
import { Intent } from '../graph/enums/intent.enum';

export interface EvaluationResult {
    input: string;
    expected: string;
    actual: Intent;
    passed: boolean;
}

@Injectable()
export class IntentEvaluatorService {

    constructor(
        private readonly intentClassifier: IntentClassifierNode,
    ) { }

    async evaluate() {

        const results: EvaluationResult[] = [];

        for (const test of evaluationDataset) {

            const state: RecommendationState = {
                message: test.input,

                // Placeholder; classifier overwrites it
                intent: Intent.LIST_COURSES,

                tags: [],
                courses: [],
                colleges: [],
                response: '',
                messages: [],

                // Include any other required state fields here
            };

            const result = await this.intentClassifier.execute(state);

            const actualIntent = result.intent;

            results.push({
                input: test.input,
                expected: test.expectedIntent,
                actual: actualIntent,
                passed: actualIntent === test.expectedIntent,
            });
        }

        const passed = results.filter(r => r.passed).length;

        return {
            total: results.length,
            passed,
            failed: results.length - passed,
            accuracy: results.length > 0 ? (passed / results.length) * 100 : 0,
            results,
        };
    }
}