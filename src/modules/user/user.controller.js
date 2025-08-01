import * as userService from "./user.service.js";
import { Router } from "express";
import authMiddleware from "../../middleware/auth.middleware.js";

const router = Router();

router.post("/signup", userService.signup);
router.post("/login", userService.login);

router.patch("/", authMiddleware, userService.updateUser);
router.delete("/", authMiddleware, userService.deleteUser);
router.get("/", authMiddleware, userService.getUserData);

export default router;
