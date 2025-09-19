import { Router } from "express";
import { login, logout, getAttendance } from "../controllers/attendanceController";

const router = Router();

router.post("/login", login);

router.post("/logout", logout);

router.get("/", getAttendance);

export default router;
