import "reflect-metadata";
import { DataSource } from "typeorm";


import { Employee } from "../models/employee";


import * as dotenv from "dotenv";
import { Attendance } from "../models/attendance";
import { Leave } from "../models/leave";
import { Meeting } from "../models/meeting";
import { Shift } from "../models/shift";

dotenv.config();

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    synchronize: true,
    logging: false,
    entities: [Employee, Attendance, Leave, Meeting, Shift],
    migrations: [],
    subscribers: [],
});
