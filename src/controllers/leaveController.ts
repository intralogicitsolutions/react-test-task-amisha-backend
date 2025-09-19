import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { Leave } from "../models/leave";
import { Employee } from "../models/employee";

const leaveRepo = AppDataSource.getRepository(Leave);



export const getLeaves = async (_: Request, res: Response) => {
    try {
        const leaves = await leaveRepo.find({ relations: ["employee"] });
        res.json(leaves);
    } catch (err) {
        res.status(500).json({ message: "Error fetching leaves", error: err });
    }
};
