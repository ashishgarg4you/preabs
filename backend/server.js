import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

dotenv.config();
connectDB();

const app = express();

// ✅ Enable CORS (important for Render + frontend)
app.use(
  cors({
    origin: "*", // or your frontend domain
    credentials: true,
  })
);
app.use(express.json());

// ✅ API Routes
app.use("/api/attendance", attendanceRoutes);
app.use("/api/users", userRoutes);

// ✅ Error Handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
