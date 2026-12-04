
import express from "express";
import { prisma } from "./db.js";
import patientsRouter from "./routes/patients.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hospital Appointment API is running!" });
});

app.get("/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "OK", database: "Connected" });
  } catch (error) {
    res.status(500).json({ status: "Error", database: "Disconnected" });
  }
});

app.use("/api/patients", patientsRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
