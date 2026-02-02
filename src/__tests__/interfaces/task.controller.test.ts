import { Request, Response } from "express";
import { AuthRequest, TaskController } from "../../interfaces/http/task.controller";
import { TaskUseCase } from "../../appliation/task/task.usecase";
import { Task } from "../../domain/tasks/task.entity";

describe("TaskController", () => {
  let taskController: TaskController;
  let mockTaskUseCase: jest.Mocked<TaskUseCase>;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    mockTaskUseCase = {
      getTasksByUserId: jest.fn(),
      createTask: jest.fn(),
      updateTask: jest.fn(),
      deleteTask: jest.fn(),
    } as unknown as jest.Mocked<TaskUseCase>;

    taskController = new TaskController(mockTaskUseCase);

    mockResponse = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis(),
      send: jest.fn().mockReturnThis(),
    };
  });

  describe("getTasksByUserId", () => {
    it("should return tasks from userId (set by auth middleware)", async () => {
      const mockTasks = [
        new Task("1", "Task 1", "Desc 1", "user-1"),
      ];
      mockTaskUseCase.getTasksByUserId.mockResolvedValue(mockTasks);
      mockRequest = {
        userId: "user-123",
      } as AuthRequest;

      await taskController.getTasksByUserId(
        mockRequest as AuthRequest,
        mockResponse as Response
      );

      expect(mockTaskUseCase.getTasksByUserId).toHaveBeenCalledWith("user-123");
      expect(mockResponse.json).toHaveBeenCalledWith(mockTasks);
    });
  });

  describe("createTask", () => {
    it("should create task and return 201", async () => {
      mockRequest = {
        body: { title: "New Task", description: "Desc" },
        userId: "user-123",
      } as AuthRequest;

      await taskController.createTask(
        mockRequest as AuthRequest,
        mockResponse as Response
      );

      expect(mockTaskUseCase.createTask).toHaveBeenCalledWith(
        "New Task",
        "Desc",
        "user-123"
      );
      expect(mockResponse.status).toHaveBeenCalledWith(201);
      expect(mockResponse.send).toHaveBeenCalledWith({
        status: "success",
        message: "Task created successfully",
      });
    });
  });

  describe("updateTask", () => {
    it("should update task and return 200", async () => {
      mockRequest = {
        params: { id: "1" },
        body: { title: "Updated", description: "Updated", completed: true },
      };

      await taskController.updateTask(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockTaskUseCase.updateTask).toHaveBeenCalled();
      expect(mockResponse.status).toHaveBeenCalledWith(200);
    });
  });

  describe("deleteTask", () => {
    it("should delete task and return 200", async () => {
      mockRequest = {
        params: { id: "task-123" },
      };

      await taskController.deleteTask(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockTaskUseCase.deleteTask).toHaveBeenCalledWith("task-123");
      expect(mockResponse.status).toHaveBeenCalledWith(200);
    });
  });
});
