import express from 'express'
import cors from "cors";
import { AppDataSource } from "./config/db";
import { runSeed } from './seeds/seed';
import attendanceRoutes from './routes/attendanceRoute'
import employeeRoutes from "./routes/employeeRoute";
import leaveRoutes from "./routes/leaveRoute";
import meetingRoutes from "./routes/meetingRoute";
import shiftRoutes from "./routes/shiftRoute";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 7000;

app.use("/api/leaves", leaveRoutes);
app.use("/api/meetings", meetingRoutes);
app.use("/api/shifts", shiftRoutes);

app.use("/api/attendance", attendanceRoutes);
app.use("/api/employee", employeeRoutes);
app.listen(PORT, () => {

    console.log(`🚀 Server running on http://localhost:${PORT}`);
    AppDataSource.initialize()
        .then(async () => {
            console.log("✅ Database connected");
            await runSeed();
        })
        .catch((err) => console.error("❌ DB Connection Error:", err));
});

export default app;