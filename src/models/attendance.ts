import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Employee } from "./employee";

@Entity()
export class Attendance {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Employee, (employee) => employee.id)
    employee!: Employee;

    @Column()
    loginTime!: Date;

    @Column({ nullable: true })
    logoutTime!: Date;

    @Column("decimal", { precision: 5, scale: 2, nullable: true })
    workingHours!: number;
}
