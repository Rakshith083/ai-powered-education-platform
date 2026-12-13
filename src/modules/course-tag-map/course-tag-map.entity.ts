import { Entity, PrimaryGeneratedColumn, Column, DeleteDateColumn, ManyToMany } from "typeorm";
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

    @ManyToMany(() => Course, (course) => course.courseTagMaps)
    course: Course;

    @ManyToMany(() => CourseTag, (courseTag) => courseTag.courseTagMaps)
    courseTag: CourseTag;
}