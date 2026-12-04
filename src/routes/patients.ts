
import { Router } from "express";
import { prisma } from "../db.js";

const router = Router();

// Get all patients
router.get("/", async (req, res) => {
  try {
    const patients = await prisma.patient.findMany();
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch patients" });
  }
});

// Get one patient
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: "Invalid patient ID" });
      return;
    }

    const patient = await prisma.patient.findUnique({
      where: { id },
    });

    if (!patient) {
      res.status(404).json({ error: "Patient not found" });
      return;
    }

    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch patient" });
  }
});

// Create a patient
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, date_of_birth } = req.body;

    if (!name || !email) {
      res.status(400).json({ error: "Name and email are required" });
      return;
    }

    const patient = await prisma.patient.create({
      data: { name, email, phone, date_of_birth: date_of_birth ? new Date(date_of_birth) : null },
    });

    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ error: "Failed to create patient" });
  }
});

// Update a patient
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: "Invalid patient ID" });
      return;
    }

    const { name, email, phone, date_of_birth } = req.body;

    const patient = await prisma.patient.update({
      where: { id },
      data: {
        name,
        email,
        phone,
        date_of_birth: date_of_birth ? new Date(date_of_birth) : null,
      },
    });

    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: "Failed to update patient" });
  }
});

// Delete a patient
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: "Invalid patient ID" });
      return;
    }

    await prisma.patient.delete({ where: { id } });
    res.json({ message: "Patient deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete patient" });
  }
});

export default router;
