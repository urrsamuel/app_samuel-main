import { Router } from "express";
import { saveUser } from "../controllers/userController.js";

const router = Router();
router.post("/user",saveUser);
export default router;