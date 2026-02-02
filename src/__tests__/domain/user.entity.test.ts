import { User } from "../../domain/users/user.entity";

describe("User Entity", () => {
  it("should create a user with id and email", () => {
    const user = new User("user-123", "test@example.com");
    expect(user.id).toBe("user-123");
    expect(user.email).toBe("test@example.com");
  });
});
