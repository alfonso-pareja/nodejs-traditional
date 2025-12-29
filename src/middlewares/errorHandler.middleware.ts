import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";

export function ErrorHandlerMiddleware(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    return res.status(401).json({ error: err.message });
  }

  if ((err as any).name === "ValidationError") {
    return res.status(400).json({
      errors: (err as any).errors,
    });
  }

  return res.status(500).json({ error: "Internal server error" });
}
