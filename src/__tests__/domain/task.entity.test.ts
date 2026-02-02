import { Task } from "../../domain/tasks/task.entity";

describe("Task Entity", () => {
  it("should create a task with default values", () => {
    const task = new Task("1", "Test", "Description", "user-1");
    expect(task.id).toBe("1");
    expect(task.title).toBe("Test");
    expect(task.description).toBe("Description");
    expect(task.userId).toBe("user-1");
    expect(task.completed).toBe(false);
    expect(task.createdAt).toBeInstanceOf(Date);
  });

  it("should create a task with custom completed status", () => {
    const task = new Task("2", "Done task", "Done", "user-1", new Date(), true);
    expect(task.completed).toBe(true);
  });

  it("should toggle completed status", () => {
    const task = new Task("3", "Task", "Desc", "user-1", new Date(), false);
    expect(task.completed).toBe(false);
    task.toggleCompleted();
    expect(task.completed).toBe(true);
    task.toggleCompleted();
    expect(task.completed).toBe(false);
  });
});
