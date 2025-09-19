import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable } from "typeorm";
import { Employee } from "./employee";

@Entity()
export class Meeting {
    @PrimaryGeneratedColumn()
    id!: number;


    @ManyToMany(() => Employee)
    @JoinTable()
    employees!: Employee[];

    @Column()
    title!: string;

    @Column({ type: "date" })
    meetingDate!: Date;

    @Column({ type: "time" })
    startTime!: string;

    @Column({ type: "time" })
    endTime!: string;
}
