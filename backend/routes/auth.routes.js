import express from "express";
import { register, login , verifyEmail, logout} from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/verify/:token", verifyEmail);
router.post("/logout", logout);

router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    name: req.user.name,
    email: req.user.email
  });
});

export default router;
