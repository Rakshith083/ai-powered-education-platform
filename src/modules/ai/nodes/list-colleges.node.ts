import { Injectable } from "@nestjs/common";
import { CollegesService } from "src/modules/colleges/colleges.service";
import { RecommendationState } from "../graph/interfaces/recommendation-state.interface";
import { CustomLogger } from "src/common/logger/custom-logger/custom-logger";

@Injectable()
export class ListCollegesNode {
    constructor(
        private readonly collegesService: CollegesService
    ) { }

    private readonly logger=new CustomLogger(ListCollegesNode.name)

    async execute(state: RecommendationState): Promise<RecommendationState> {
        this.logger.log('Running list colleges node');
        state.colleges = await this.collegesService.findAll();
        return state;
    }
}