import { login, logout, me, register } from "#controllers";
import { authenticate, refresh, validateByZod } from "#middlewares";
import { Router } from "express";
import { loginSchema, registerSchema } from "#schemas";

const authRouter = Router();

authRouter.post("/register", validateByZod(registerSchema), register);
authRouter.post("/login", validateByZod(loginSchema), login);
authRouter.delete("/logout", logout);
authRouter.post("/refresh", refresh);
authRouter.get("/me", authenticate, me);

export default authRouter;
