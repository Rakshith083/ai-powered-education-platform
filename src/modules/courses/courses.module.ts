import { Module } from '@nestjs/common';
import { Course } from './courses.entity';
import { TypeOrmModule } from 'node_modules/@nestjs/typeorm/dist/typeorm.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Course])
    ],
})
export class CoursesModule { }
