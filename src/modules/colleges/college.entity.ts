import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToMany } from "typeorm";
import { CollegeCourseMap } from "../course-college-map/course-college-map.entity";

@Entity('colleges')
export class College {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({unique: true})
    name: string;

    @Column()
    city: string;

    @Column()
    state: string;

    @Column({ nullable: true })
    website: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn({ default: null })
    deleteDate: Date;

    @OneToMany(() => CollegeCourseMap, (collegeCourseMap) => collegeCourseMap.college)
    collegeCourseMap: CollegeCourseMap[];
}