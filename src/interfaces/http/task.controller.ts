import { Request, Response } from "express";
import { TaskUseCase } from "../../appliation/task/task.usecase";

export interface AuthRequest extends Request {
  userId?: string;
}

export class TaskController {
  constructor(private taskUseCase: TaskUseCase) {}

  async getTasksByUserId(req: AuthRequest, res: Response) {
    const userId = req.userId || "";
    const tasks = await this.taskUseCase.getTasksByUserId(userId);
    res.json(tasks);
  }

  async createTask(req: AuthRequest, res: Response) {
    const { title, description } = req.body;
    const userId = req.userId || "";

    await this.taskUseCase.createTask(title, description, userId);
    res.status(201).send({
      status: "success",
      message: "Task created successfully",
    });
  }

  async updateTask(req: Request, res: Response) {
    const { id } = req.params;
    await this.taskUseCase.updateTask({ id, ...req.body });
    res.status(200).send({
      status: "success",
      message: "Task updated successfully",
    });
  }

  async deleteTask(req: Request, res: Response) {
    const { id: taskId } = req.params;
    await this.taskUseCase.deleteTask(taskId);
    res.status(200).send({
      status: "success",
      message: "Task deleted successfully",
    });
  }
}
