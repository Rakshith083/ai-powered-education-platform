import { Injectable } from "@nestjs/common";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";
import { TagExtractorProvider } from "../provider/tag-extractor.provider.ts";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";

@Injectable()
export class ExtractTagsNode {
    constructor(
        private readonly tagExtractor: TagExtractorProvider
    ) { }
    private logger = new CustomLogger(ExtractTagsNode.name)
    async execute(state: RecommendationState): Promise<RecommendationState> {
        this.logger.log("Running tag extractor")
        state.tags = await this.tagExtractor.extract(state.message)
        return state;
    }
}