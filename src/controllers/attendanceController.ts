import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { Attendance } from "../models/attendance";
import { Employee } from "../models/employee";

const attendanceRepo = AppDataSource.getRepository(Attendance);
const employeeRepo = AppDataSource.getRepository(Employee);

// Login
export const login = async (req: Request, res: Response) => {
    try {
        const { employeeId } = req.body;
        const employee = await employeeRepo.findOneBy({ id: employeeId });
        if (!employee) return res.status(404).json({ message: "Employee not found" });

        const record = attendanceRepo.create({
            employee,
            loginTime: new Date()
        });

        await attendanceRepo.save(record);
        res.json({ message: "Login recorded", record });
    } catch (err) {
        res.status(500).json({ message: "Error logging in", error: err });
    }
};

// Logout
export const logout = async (req: Request, res: Response) => {
    try {
        const { attendanceId } = req.body;
        const record = await attendanceRepo.findOne({ where: { id: attendanceId }, relations: ["employee"] });
        if (!record) return res.status(404).json({ message: "Attendance record not found" });

        record.logoutTime = new Date();
        const diffMs = record.logoutTime.getTime() - record.loginTime.getTime();
        const hours = diffMs / (1000 * 60 * 60);
        record.workingHours = hours;

        await attendanceRepo.save(record);
        res.json({
            message: hours < 6.5 ? "Half Day Recorded" : "Full Day Recorded",
            record
        });
    } catch (err) {
        res.status(500).json({ message: "Error logging out", error: err });
    }
};

// Get all attendance
export const getAttendance = async (req: Request, res: Response) => {
    try {
        const records = await attendanceRepo.find({ relations: ["employee"] });
        res.json(records);
    } catch (err) {
        res.status(500).json({ message: "Error fetching attendance", error: err });
    }
};
