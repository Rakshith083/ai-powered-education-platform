import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
    ManyToMany,
} from 'typeorm';
import { CourseTagMap } from '../course-tag-map/course-tag-map.entity';

@Entity('course_tags')
export class CourseTag {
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

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn({ default: null })
    deleteDate: Date;

    @ManyToMany(() => CourseTagMap, (courseTagMap) => courseTagMap.courseTag)
    courseTagMaps: CourseTagMap[];
}