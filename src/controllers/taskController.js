import express from "express";

import { requireAdmin, readUser } from "../middleware/auth.js";
import * as taskService from "../services/taskService.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const tasks = await taskService.listTasks(req.query);
    res.json({ code: 200, tasks });
  } catch (error) {
    res.status(500).json({ code: 500, message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    res.json({ code: 200, task: await taskService.getTask(req.params.id) });
  } catch (error) {
    res.status(404).json({ code: 404, message: error.message });
  }
});

router.post("/", requireAdmin, async (req, res) => {
  try {
    res.status(201).json({ code: 201, task: await taskService.createTask(req.body, req.user) });
  } catch (error) {
    res.status(500).json({ code: 500, message: error.message });
  }
});

router.post("/createtask", async (req, res) => {
  try {
    const user = readUser(req);
    res.status(201).json({ code: 201, task: await taskService.createTask(req.body, user) });
  } catch (error) {
    res.status(500).json({ code: 500, message: error.message });
  }
});

router.put("/:id", requireAdmin, async (req, res) => {
  try {
    res.json({ code: 200, task: await taskService.updateTask(req.params.id, req.body) });
  } catch (error) {
    res.status(404).json({ code: 404, message: error.message });
  }
});

router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    res.json({ code: 200, task: await taskService.deleteTask(req.params.id) });
  } catch (error) {
    res.status(404).json({ code: 404, message: error.message });
  }
});

export default router;
