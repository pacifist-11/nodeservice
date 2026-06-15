import crypto from "node:crypto";

import { hasMongoConnection } from "../config/connectDB.js";
import { Task } from "../models/task.js";

const memoryTasks = [
  {
    id: "task-seed-1",
    title: "Audit Lab A equipment",
    description: "Verify stock count and damaged equipment notes",
    assignedTo: 1,
    priority: 2,
    deadline: "2026-06-20",
    status: 1,
    createdBy: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

function normalize(task) {
  const obj = task.toObject ? task.toObject() : task;
  return {
    id: String(obj._id || obj.id),
    title: obj.title,
    description: obj.description,
    assignedTo: obj.assignedTo,
    priority: obj.priority,
    deadline: obj.deadline,
    status: obj.status,
    createdBy: obj.createdBy,
    createdAt: obj.createdAt,
    updatedAt: obj.updatedAt,
  };
}

export async function listTasks(filters = {}) {
  if (hasMongoConnection()) {
    const query = {};
    if (filters.status) query.status = Number(filters.status);
    if (filters.assignedTo) query.assignedTo = Number(filters.assignedTo);
    const tasks = await Task.find(query).sort({ updatedAt: -1 });
    return tasks.map(normalize);
  }

  return memoryTasks
    .filter((task) => !filters.status || task.status === Number(filters.status))
    .filter((task) => !filters.assignedTo || task.assignedTo === Number(filters.assignedTo));
}

export async function getTask(id) {
  if (hasMongoConnection()) {
    const task = await Task.findById(id);
    if (!task) throw new Error("Task not found");
    return normalize(task);
  }

  const task = memoryTasks.find((entry) => entry.id === id);
  if (!task) throw new Error("Task not found");
  return task;
}

export async function createTask(data, user) {
  const payload = {
    title: data.title,
    description: data.description,
    assignedTo: Number(data.assignedTo),
    priority: Number(data.priority || 2),
    deadline: data.deadline || "",
    status: Number(data.status || 1),
    createdBy: Number(user.id || 1),
  };

  if (hasMongoConnection()) {
    return normalize(await Task.create(payload));
  }

  const now = new Date().toISOString();
  const task = { id: crypto.randomUUID(), ...payload, createdAt: now, updatedAt: now };
  memoryTasks.unshift(task);
  return task;
}

export async function updateTask(id, data) {
  if (hasMongoConnection()) {
    const task = await Task.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    if (!task) throw new Error("Task not found");
    return normalize(task);
  }

  const index = memoryTasks.findIndex((entry) => entry.id === id);
  if (index === -1) throw new Error("Task not found");
  memoryTasks[index] = { ...memoryTasks[index], ...data, updatedAt: new Date().toISOString() };
  return memoryTasks[index];
}

export async function deleteTask(id) {
  if (hasMongoConnection()) {
    const task = await Task.findByIdAndDelete(id);
    if (!task) throw new Error("Task not found");
    return normalize(task);
  }

  const index = memoryTasks.findIndex((entry) => entry.id === id);
  if (index === -1) throw new Error("Task not found");
  return memoryTasks.splice(index, 1)[0];
}
