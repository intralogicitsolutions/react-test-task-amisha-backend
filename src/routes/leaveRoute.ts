import { Router } from "express";
import { getLeaves } from "../controllers/leaveController";

const router = Router();

router.get("/", getLeaves);



export default router;
