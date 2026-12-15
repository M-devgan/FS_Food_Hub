import type { Request, Response, NextFunction } from "express";
import { getAuth } from "@clerk/express";
import { getOrCreateUser } from "../services/userService.js";

export const requireAuthenticatedUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      res.status(401).json({
        error: "Authentication required",
      });
      return;
    }

    const user = await getOrCreateUser(userId);

    res.locals.user = user;

    next();
  } catch (error) {
    next(error);
  }
};