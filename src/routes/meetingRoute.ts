import { Router } from "express";
import { getMeetings } from "../controllers/meetingController";

const router = Router();

router.get("/", getMeetings);


export default router;
