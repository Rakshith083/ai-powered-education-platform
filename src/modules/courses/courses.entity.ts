import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
    OneToMany,
} from 'typeorm';
import { CourseTagMap } from '../course-tag-map/course-tag-map.entity';
import { CollegeCourseMap } from '../course-college-map/course-college-map.entity';

@Entity('courses')
export class Course {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        unique: true,
        length: 100,
    })
    name: string;

    @Column({
        nullable: true,
        type: 'text',
    })
    description: string;

    @Column({
        nullable: true,
    })
    duration: string;

    @Column({
        nullable: true,
    })
    level: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn({ default: null })
    deleteDate: Date;

    @OneToMany(() => CourseTagMap, (courseTagMap) => courseTagMap.course)
    courseTagMaps: CourseTagMap[];

    @OneToMany(() => CollegeCourseMap, (courseCollegeMap) => courseCollegeMap.college)
    collegeCourseMaps: CollegeCourseMap[]
}