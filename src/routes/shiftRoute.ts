import { Router } from "express";
import { getShifts } from "../controllers/shiftController";

const router = Router();

router.get("/", getShifts);


export default router;
