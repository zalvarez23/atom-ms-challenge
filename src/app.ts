import express from "express";
import cors from "cors";
import { FirestoreTaskRepository } from "./infrastructure/persistence/task.repository.impl";
import { TaskUseCase } from "./appliation/task/task.usecase";
import { TaskController } from "./interfaces/http/task.controller";
import { UserController } from "./interfaces/http/user.controller";
import { FirestoreUserRepository } from "./infrastructure/persistence/user.repository.impl";
import { UserUseCase } from "./appliation/users/user.usecase";
import { authMiddleware } from "./interfaces/http/auth.middleware";
import {
  createTaskValidation,
  updateTaskValidation,
  createUserValidation,
  emailParamValidation,
  validate,
} from "./interfaces/http/validators";

const app = express();

app.use(cors());
app.use(express.json());

// Repositories
const taskRepository = new FirestoreTaskRepository();
const userRepository = new FirestoreUserRepository();

// Use cases
const taskUseCase = new TaskUseCase(taskRepository);
const userUseCase = new UserUseCase(userRepository);

// Controllers
const taskController = new TaskController(taskUseCase);
const userController = new UserController(userUseCase);

// Health check (sin auth)
app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "atom-ms-challenge" });
});

// Rutas de tareas (requieren auth)
app.get(
  "/tasks",
  authMiddleware,
  taskController.getTasksByUserId.bind(taskController)
);
app.post(
  "/tasks",
  authMiddleware,
  createTaskValidation,
  validate,
  taskController.createTask.bind(taskController)
);
app.put(
  "/tasks/:id",
  authMiddleware,
  updateTaskValidation,
  validate,
  taskController.updateTask.bind(taskController)
);
app.delete(
  "/tasks/:id",
  authMiddleware,
  taskController.deleteTask.bind(taskController)
);

// Rutas de usuarios
app.post(
  "/users",
  createUserValidation,
  validate,
  userController.saveUser.bind(userController)
);
app.get(
  "/users/:email",
  emailParamValidation,
  validate,
  userController.findByEmail.bind(userController)
);

export default app;
