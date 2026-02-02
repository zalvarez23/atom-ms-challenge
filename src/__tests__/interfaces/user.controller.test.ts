import { Request, Response } from "express";
import { UserController } from "../../interfaces/http/user.controller";
import { UserUseCase } from "../../appliation/users/user.usecase";
import { User } from "../../domain/users/user.entity";

jest.mock("../../infrastructure/persistence/firestore", () => ({
  auth: {
    createCustomToken: jest.fn().mockResolvedValue("mock-custom-token"),
  },
  firestore: {},
}));

describe("UserController", () => {
  let userController: UserController;
  let mockUserUseCase: jest.Mocked<UserUseCase>;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    mockUserUseCase = {
      createUser: jest.fn(),
      findByEmail: jest.fn(),
    } as unknown as jest.Mocked<UserUseCase>;

    userController = new UserController(mockUserUseCase);

    mockResponse = {
      json: jest.fn(),
      status: jest.fn().mockReturnThis(),
    };
  });

  describe("saveUser", () => {
    it("should create user and return 201 with user data", async () => {
      const mockUser = new User("user-123", "test@example.com");
      mockUserUseCase.createUser.mockResolvedValue(mockUser);
      mockRequest = {
        body: { email: "test@example.com" },
      };

      await userController.saveUser(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockUserUseCase.createUser).toHaveBeenCalledWith("test@example.com");
      expect(mockResponse.status).toHaveBeenCalledWith(201);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "user-123",
          email: "test@example.com",
          customToken: "mock-custom-token",
        })
      );
    });
  });

  describe("findByEmail", () => {
    it("should return 200 with user when found", async () => {
      const mockUser = new User("user-123", "test@example.com");
      mockUserUseCase.findByEmail.mockResolvedValue(mockUser);
      mockRequest = {
        params: { email: "test@example.com" },
      };

      await userController.findByEmail(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockUserUseCase.findByEmail).toHaveBeenCalledWith("test@example.com");
      expect(mockResponse.status).toHaveBeenCalledWith(200);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "user-123",
          email: "test@example.com",
          customToken: "mock-custom-token",
        })
      );
    });

    it("should return 404 when user not found", async () => {
      mockUserUseCase.findByEmail.mockResolvedValue(null);
      mockRequest = {
        params: { email: "notfound@example.com" },
      };

      await userController.findByEmail(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith({
        message: "User not found",
      });
    });
  });
});
