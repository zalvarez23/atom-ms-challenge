import { Request, Response } from "express";
import { UserUseCase } from "../../appliation/users/user.usecase";
import { auth } from "../../infrastructure/persistence/firestore";

export class UserController {
  constructor(private userUseCase: UserUseCase) {}

  private async addCustomToken(user: { id: string; email: string }) {
    const customToken = await auth.createCustomToken(user.id);
    return { ...user, customToken };
  }

  async saveUser(req: Request, res: Response) {
    const { email } = req.body;
    try {
      let user = await this.userUseCase.createUser(email);
      if (!user) {
        user = await this.userUseCase.findByEmail(email);
      }
      if (user) {
        const response = await this.addCustomToken(user);
        res.status(201).json(response);
      } else {
        res.status(500).json({ message: "Failed to create user" });
      }
    } catch (error: unknown) {
      const err = error as { code?: string; errorInfo?: { code?: string } };
      const code = err?.code ?? err?.errorInfo?.code;
      if (code === "auth/email-already-exists") {
        const user = await this.userUseCase.findByEmail(email);
        if (user) {
          const response = await this.addCustomToken(user);
          res.status(200).json(response);
          return;
        }
      }
      console.error("Error creating user:", code, error);
      res.status(500).json({
        message: "Internal Server Error",
        error: code || (error as Error)?.message,
      });
    }
  }

  async findByEmail(req: Request, res: Response) {
    const email = decodeURIComponent(req.params.email || "");
    try {
      const user = await this.userUseCase.findByEmail(email);
      if (user) {
        const response = await this.addCustomToken(user);
        res.status(200).json(response);
      } else {
        res.status(404).json({ message: "User not found" });
      }
    } catch (error: unknown) {
      const err = error as { code?: string; message?: string };
      console.error("Error fetching user:", err?.code, err?.message, error);
      if (err?.code === "auth/user-not-found") {
        res.status(404).json({ message: "User not found" });
        return;
      }
      res.status(500).json({ message: "Internal Server Error" });
    }
  }
}
