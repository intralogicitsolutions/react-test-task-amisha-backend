// src/seeds/seed.ts
import { AppDataSource } from "../config/db";
import { Employee } from "../models/employee";
import { Attendance } from "../models/attendance";
import { Shift } from "../models/shift";
import { Meeting } from "../models/meeting";
import { Leave } from "../models/leave";
import { Role } from "../constants/enum";

export const runSeed = async () => {
    const empRepo = AppDataSource.getRepository(Employee);

    const existing = await empRepo.findOne({ where: { email: "admin@example.com" } });
    if (existing) {
        console.log("⚠️ Seed data already exists, skipping...");
        return;
    }

    // Employees
    const employees = empRepo.create([
        { name: "Admin User", email: "admin@example.com", password: "hashed_password", role: Role.ADMIN },
        { name: "John Doe", email: "john@example.com", password: "hashed_password", role: Role.EMPLOYEE },
        { name: "Mark Keifer", email: "mark@example.com", password: "hashed_password", role: Role.EMPLOYEE },
        { name: "Nitya Uday", email: "nitya@example.com", password: "hashed_password", role: Role.EMPLOYEE },
        { name: "Priya Sharma", email: "priya@example.com", password: "hashed_password", role: Role.EMPLOYEE },
        { name: "Rahul Singh", email: "rahul@example.com", password: "hashed_password", role: Role.EMPLOYEE },
        { name: "Amit Verma", email: "amit@example.com", password: "hashed_password", role: Role.EMPLOYEE },
        { name: "Sneha Patel", email: "sneha@example.com", password: "hashed_password", role: Role.EMPLOYEE },
        { name: "Rohan Mehta", email: "rohan@example.com", password: "hashed_password", role: Role.EMPLOYEE },
        { name: "Kavya Rao", email: "kavya@example.com", password: "hashed_password", role: Role.EMPLOYEE },
    ]);

    await empRepo.save(employees);

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const todayStr = `${yyyy}-${mm}-${dd}`;

    const attRepo = AppDataSource.getRepository(Attendance);

    await attRepo.save([
        { employee: employees[1], loginTime: new Date(`${todayStr}T09:00:00`), logoutTime: new Date(`${todayStr}T14:00:00`), workingHours: 5, halfDay: true },
        { employee: employees[2], loginTime: new Date(`${todayStr}T09:00:00`), logoutTime: new Date(`${todayStr}T17:30:00`), workingHours: 8.5, halfDay: false },
        { employee: employees[3], loginTime: new Date(`${todayStr}T09:00:00`), logoutTime: new Date(`${todayStr}T14:30:00`), workingHours: 5.5, halfDay: true },
        { employee: employees[4], loginTime: new Date(`${todayStr}T09:00:00`), logoutTime: new Date(`${todayStr}T17:30:00`), workingHours: 8.5, halfDay: false },
        { employee: employees[5], loginTime: new Date(`${todayStr}T09:30:00`), logoutTime: new Date(`${todayStr}T14:30:00`), workingHours: 5, halfDay: true },
        { employee: employees[7], loginTime: new Date(`${todayStr}T09:00:00`), logoutTime: new Date(`${todayStr}T14:00:00`), workingHours: 5, halfDay: true },
        { employee: employees[8], loginTime: new Date(`${todayStr}T09:00:00`), logoutTime: new Date(`${todayStr}T17:30:00`), workingHours: 8.5, halfDay: false },
        { employee: employees[9], loginTime: new Date(`${todayStr}T09:00:00`), logoutTime: new Date(`${todayStr}T17:30:00`), workingHours: 8.5, halfDay: false },
    ]);

    // Shifts
    const shiftRepo = AppDataSource.getRepository(Shift);
    await shiftRepo.save([
        { employee: employees[1], shiftDate: today, shiftStart: "09:00", shiftEnd: "18:00" },
        { employee: employees[2], shiftDate: today, shiftStart: "09:00", shiftEnd: "18:00" },
        { employee: employees[3], shiftDate: today, shiftStart: "12:00", shiftEnd: "21:00" },
        { employee: employees[4], shiftDate: today, shiftStart: "09:00", shiftEnd: "14:00" },
    ]);

    // Meetings (adjusted for half-day employees)
    const meetingRepo = AppDataSource.getRepository(Meeting);
    await meetingRepo.save([
        { employees: [employees[1], employees[4], employees[3]], title: "Daily Standup", meetingDate: today, startTime: "10:00", endTime: "10:30" },
        { employees: [employees[2]], title: "Client Sync", meetingDate: today, startTime: "11:00", endTime: "11:45" },
        { employees: [employees[3], employees[6], employees[9], employees[5]], title: "Design Review", meetingDate: today, startTime: "13:00", endTime: "14:00" }, // moved earlier for Nitya & Rahul
        { employees: [employees[4], employees[2]], title: "Team A Planning", meetingDate: today, startTime: "14:00", endTime: "15:00" },
    ]);

    // Leaves
    const leaveRepo = AppDataSource.getRepository(Leave);
    await leaveRepo.save([
        { employee: employees[5], leaveType: "Sick", startDate: today, endDate: today, reason: "Flu" },
        { employee: employees[6], leaveType: "PTO", startDate: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000), endDate: new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000), reason: "Family Trip" },
        { employee: employees[8], leaveType: "Sick", startDate: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000), endDate: new Date(today.getTime() + 1 * 24 * 60 * 60 * 1000), reason: "Fever" },
        { employee: employees[9], leaveType: "PTO", startDate: new Date(today.getTime() + 4 * 24 * 60 * 60 * 1000), endDate: new Date(today.getTime() + 6 * 24 * 60 * 60 * 1000), reason: "Wedding Function" },
    ]);

    console.log("✅ Seed data for 10 employees inserted (attendance & meetings aligned)");
};
