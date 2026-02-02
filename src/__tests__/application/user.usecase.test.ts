import { UserUseCase } from "../../appliation/users/user.usecase";
import { UserRepository } from "../../domain/users/user.repository";
import { User } from "../../domain/users/user.entity";

describe("UserUseCase", () => {
  let userUseCase: UserUseCase;
  let mockUserRepository: jest.Mocked<UserRepository>;

  beforeEach(() => {
    mockUserRepository = {
      findByEmail: jest.fn(),
      createUser: jest.fn(),
    };
    userUseCase = new UserUseCase(mockUserRepository);
  });

  describe("createUser", () => {
    it("should create a user with the given email", async () => {
      const mockUser = new User("user-123", "test@example.com");
      mockUserRepository.createUser.mockResolvedValue(mockUser);

      const result = await userUseCase.createUser("test@example.com");

      expect(result).toEqual(mockUser);
      expect(mockUserRepository.createUser).toHaveBeenCalled();
      const callArg = mockUserRepository.createUser.mock.calls[0][0];
      expect(callArg.email).toBe("test@example.com");
    });
  });

  describe("findByEmail", () => {
    it("should return user when found", async () => {
      const mockUser = new User("user-123", "test@example.com");
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);

      const result = await userUseCase.findByEmail("test@example.com");

      expect(result).toEqual(mockUser);
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith("test@example.com");
    });

    it("should return null when user not found", async () => {
      mockUserRepository.findByEmail.mockResolvedValue(null);

      const result = await userUseCase.findByEmail("notfound@example.com");

      expect(result).toBeNull();
    });
  });
});
