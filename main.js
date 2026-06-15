import cors from "cors";
import dotenv from "dotenv";
import express from "express";

import { connectDB, usingMemoryStore } from "./src/config/connectDB.js";
import taskRouter from "./src/controllers/taskController.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 8002;

app.use(cors({ origin: ["http://localhost:5175", "http://localhost:5174", "http://localhost:5173", "http://localhost:8000"], credentials: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    code: 200,
    message: "Node.js task service running",
    database: usingMemoryStore() ? "memory-fallback" : "mongodb",
  });
});

app.use("/tasks", taskRouter);

await connectDB();

app.listen(port, () => {
  console.log(`Node task service running on port ${port}`);
});
