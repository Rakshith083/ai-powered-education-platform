import {
    Entity,
    PrimaryGeneratedColumn,
    ManyToOne,
    JoinColumn,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
} from 'typeorm';
import { College } from '../colleges/college.entity';
import { Course } from '../courses/courses.entity';

@Entity('college_course_map')
export class CollegeCourseMap {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => College,(college)=>college.collegeCourseMap ,{ nullable: false })
    @JoinColumn({ name: 'collegeId' })
    college: College;

    @ManyToOne(() => Course, { nullable: false })
    @JoinColumn({ name: 'courseId' })
    course: Course;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn({
        nullable: true,
    })
    deletedAt?: Date;
}