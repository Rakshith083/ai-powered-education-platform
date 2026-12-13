export interface CourseRecommendation {
    id: number;
    name: string;
    matchedTags: string[];
    score: number;
    colleges: CollegeRecommendation[];
}

interface CollegeRecommendation {
    id: number,
    name: string
}