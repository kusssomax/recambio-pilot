import { Request, Response, NextFunction } from "express";
import { analyzeText } from "../services/analysis.service";

export async function analyzeController(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { text } = req.body;

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      res.status(400).json({ error: "Field 'text' is required and must be a non-empty string" });
      return;
    }

    const result = await analyzeText(text.trim());
    res.json(result);
  } catch (error) {
    next(error);
  }
}
