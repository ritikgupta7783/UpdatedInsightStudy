import express from 'express';
import { rateLimit } from '../middleware/rateLimit.middleware.js';
import { checkAuth, handleContactUs, login, logout, sendOTP, signup, verifyOTP } from '../controller/auth.controller.js';
// import { protectSignup } from '../middleware/otp.middleware.js';
import { protectroute } from '../middleware/auth.middleware.js';

const router = express.Router();

const limit = (max) => rateLimit({ windowMs: 15 * 60 * 1000, max });

router.post("/signup",limit(20),signup);

router.post("/signup/request-otp",limit(5),protectroute,sendOTP);

router.post("/login",limit(20),login);

router.post("/logout",logout);

router.post("/signup/verify-otp",limit(10),protectroute,verifyOTP);

router.get("/check",protectroute,checkAuth)

router.post("/contact",limit(5),handleContactUs);

export default router;