import { Injectable } from "@nestjs/common";
import { RecommendationState } from "../interfaces/recommendation-state.interface";
import { TagExtractorProvider } from "../provider/tag-extractor.provider.ts";

@Injectable()
export class ExtracttagsNode {
    constructor(
        private readonly tagExtractor: TagExtractorProvider
    ) { }

    async execute(state: RecommendationState): Promise<RecommendationState> {
        state.tags = await this.tagExtractor.extract(state.message)
        return state;
    }
}