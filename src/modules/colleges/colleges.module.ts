import { Module } from '@nestjs/common';
import { College } from './college.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CollegesController } from './colleges.controller';
import { CollegeService } from './provider/college.service';

@Module({
    imports: [TypeOrmModule.forFeature([College])],
    controllers: [CollegesController],
    providers: [CollegeService],
})
export class CollegesModule { }
