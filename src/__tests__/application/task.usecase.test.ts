import { TaskUseCase } from "../../appliation/task/task.usecase";
import { TaskRepository } from "../../domain/tasks/task.repository";
import { Task } from "../../domain/tasks/task.entity";

describe("TaskUseCase", () => {
  let taskUseCase: TaskUseCase;
  let mockTaskRepository: jest.Mocked<TaskRepository>;

  beforeEach(() => {
    mockTaskRepository = {
      getTasksByUserId: jest.fn(),
      createTask: jest.fn(),
      updateTask: jest.fn(),
      deleteTask: jest.fn(),
    };
    taskUseCase = new TaskUseCase(mockTaskRepository);
  });

  describe("getTasksByUserId", () => {
    it("should return tasks for the given userId", async () => {
      const mockTasks = [
        new Task("1", "Task 1", "Desc 1", "user-1"),
        new Task("2", "Task 2", "Desc 2", "user-1"),
      ];
      mockTaskRepository.getTasksByUserId.mockResolvedValue(mockTasks);

      const result = await taskUseCase.getTasksByUserId("user-1");

      expect(result).toEqual(mockTasks);
      expect(mockTaskRepository.getTasksByUserId).toHaveBeenCalledWith("user-1");
    });

    it("should return empty array when no tasks exist", async () => {
      mockTaskRepository.getTasksByUserId.mockResolvedValue([]);

      const result = await taskUseCase.getTasksByUserId("user-1");

      expect(result).toEqual([]);
    });
  });

  describe("createTask", () => {
    it("should create a task with title, description and userId", async () => {
      await taskUseCase.createTask("New Task", "New description", "user-1");

      expect(mockTaskRepository.createTask).toHaveBeenCalled();
      const callArg = mockTaskRepository.createTask.mock.calls[0][0];
      expect(callArg.title).toBe("New Task");
      expect(callArg.description).toBe("New description");
      expect(callArg.userId).toBe("user-1");
    });
  });

  describe("updateTask", () => {
    it("should update an existing task", async () => {
      const task = new Task("1", "Updated", "Updated desc", "user-1");
      mockTaskRepository.updateTask.mockResolvedValue(undefined);

      await taskUseCase.updateTask(task);

      expect(mockTaskRepository.updateTask).toHaveBeenCalledWith(task);
    });
  });

  describe("deleteTask", () => {
    it("should delete a task by id", async () => {
      mockTaskRepository.deleteTask.mockResolvedValue(undefined);

      await taskUseCase.deleteTask("task-123");

      expect(mockTaskRepository.deleteTask).toHaveBeenCalledWith("task-123");
    });
  });
});
