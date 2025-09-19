// src/models/shift.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Employee } from "./employee";

@Entity()
export class Shift {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Employee, (employee) => employee.id)
    employee!: Employee;

    @Column({ type: "date" })
    shiftDate!: Date;

    @Column({ type: "time" })
    shiftStart!: string;

    @Column({ type: "time" })
    shiftEnd!: string;
}
