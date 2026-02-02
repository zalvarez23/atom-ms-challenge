import { Request, Response, NextFunction } from "express";
import { auth } from "../../infrastructure/persistence/firestore";

export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "Unauthorized: missing or invalid token" });
    return;
  }

  const token = authHeader.split("Bearer ")[1];

  try {
    const decodedToken = await auth.verifyIdToken(token);
    (req as Request & { userId: string }).userId = decodedToken.uid;
    next();
  } catch {
    res.status(401).json({ message: "Unauthorized: invalid token" });
  }
}
