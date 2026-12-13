import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    DeleteDateColumn,
    JoinColumn,
    ManyToOne,
} from "typeorm";
import { Course } from "../courses/courses.entity";
import { CourseTag } from "../course-tags/course-tags.entity";

@Entity('course_tag_map')
export class CourseTagMap {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    courseId: number;

    @Column()
    tagId: number;

    @DeleteDateColumn({ default: null })
    deleteDate: Date;

    @ManyToOne(() => Course, (course) => course.courseTagMaps)
    @JoinColumn({ name: 'courseId' })
    course: Course;

    @ManyToOne(() => CourseTag, (courseTag) => courseTag.courseTagMaps)
    @JoinColumn({ name: 'tagId' })
    courseTag: CourseTag;
}