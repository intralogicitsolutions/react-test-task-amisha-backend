import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { Employee } from "../models/employee";
import { Role } from "../constants/enum";

const employeeRepo = AppDataSource.getRepository(Employee);



// Get All Employees
export const getEmployees = async (_req: Request, res: Response) => {
    try {
        const employees = await employeeRepo.find({ where: { role: Role?.EMPLOYEE } });
        res.json(employees);
    } catch (err) {
        res.status(500).json({ message: "Error fetching employees", error: err });
    }
};

// Get Employee by ID
export const getEmployeeById = async (req: Request, res: Response) => {
    try {
        const employee = await employeeRepo.findOneBy({ id: Number(req.params.id) });
        if (!employee) return res.status(404).json({ message: "Employee not found" });
        res.json(employee);
    } catch (err) {
        res.status(500).json({ message: "Error fetching employee", error: err });
    }
};



