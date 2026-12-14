import { Module } from '@nestjs/common';
import { College } from './college.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CollegesController } from './colleges.controller';
import { CollegesService } from './colleges.service';

@Module({
    imports: [TypeOrmModule.forFeature([College])],
    controllers: [CollegesController],
    providers: [CollegesService],
    exports: [CollegesService]
})
export class CollegesModule { }
