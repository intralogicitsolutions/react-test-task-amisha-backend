import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { Shift } from "../models/shift";
import { Employee } from "../models/employee";

const shiftRepo = AppDataSource.getRepository(Shift);

export const getShifts = async (_: Request, res: Response) => {
    try {
        const shifts = await shiftRepo.find({ relations: ["employee"] });
        res.json(shifts);
    } catch (err) {
        res.status(500).json({ message: "Error fetching shifts", error: err });
    }
};
