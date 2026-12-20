export interface ToolEvaluationCase {
    input: string;
    tags: string[];
    expectedTools: string[];
}

export const toolEvaluationDataset: ToolEvaluationCase[] = [
    {
        input: 'Suggest courses for AI',
        tags: ['Artificial Intelligence'],
        expectedTools: ['search_courses'],
    },
    {
        input: 'Suggest colleges for programming',
        tags: ['Programming'],
        expectedTools: [
            'search_courses',
            'search_colleges',
        ],
    },
    {
        input: 'Recommend cybersecurity courses',
        tags: ['Cyber Security'],
        expectedTools: ['search_courses'],
    },
];