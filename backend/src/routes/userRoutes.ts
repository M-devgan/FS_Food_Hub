import { Router } from "express";
import { requireAuthenticatedUser } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/me", requireAuthenticatedUser, (_req, res) => {
  const user = res.locals.user;

  res.status(200).json({
    id: user.id,
    clerkId: user.clerkId,
    createdAt: user.createdAt,
  });
});

export default router;