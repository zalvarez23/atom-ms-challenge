import { body, param, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";

export const createTaskValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").optional().isString(),
];

export const updateTaskValidation = [
  param("id").notEmpty().withMessage("Task ID is required"),
  body("title").optional().trim().notEmpty(),
  body("description").optional().isString(),
  body("completed").optional().isBoolean(),
];

export const createUserValidation = [
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
];

export const emailParamValidation = [
  param("email").isEmail().withMessage("Valid email is required"),
];

export function validate(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }
  next();
}
