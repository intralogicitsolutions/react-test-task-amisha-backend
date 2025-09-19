import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { Meeting } from "../models/meeting";
import { Employee } from "../models/employee";

const meetingRepo = AppDataSource.getRepository(Meeting);


export const getMeetings = async (_: Request, res: Response) => {
    try {

        const meetings = await meetingRepo.find({ relations: ["employees"] });

        const formattedMeetings = meetings.map(m => ({
            id: m.id,
            title: m.title,
            meetingDate: m.meetingDate,
            startTime: m.startTime,
            endTime: m.endTime,
            employees: m.employees.map(e => ({
                id: e.id,
                name: e.name,
                email: e.email,
                role: e.role,
            })),
        }));

        res.json(formattedMeetings);
    } catch (err) {
        res.status(500).json({ message: "Error fetching meetings", error: err });
    }
};
