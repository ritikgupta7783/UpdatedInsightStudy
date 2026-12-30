import transporter from "../lib/emailService.js";
import { generateToken } from "../lib/utils.js";
import OTP from "../model/OTP.model.js";
import User from "../model/User.models.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { scheduleUserDeletion, UNVERIFIED_TTL_MS } from "../queues/userqueues.js";
import { cookieOptions } from "../lib/utils.js";
import dotenv from "dotenv";
dotenv.config();

// Rejects non-string body values, which would otherwise reach Mongo as query operators.
const allStrings = (...values) => values.every((value) => typeof value === "string" && value.trim() !== "");

export const signup = async (req, res) => {
    try {
        const { fullname, email, password } = req.body ?? {};

        if (!allStrings(fullname, email, password)) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be atleast 8 characters long" });
        }

        let user = await User.findOne({ email });

        if (user && user.isVerified) {
            return res.status(400).json({ message: "User already exists" });
        }

        if (user && Date.now() - user.createdAt.getTime() > UNVERIFIED_TTL_MS) {
            await user.deleteOne();
            user = null;
        }

        // Only whoever set the password may resume a pending signup.
        if (user && !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ message: "A signup for this email is pending. Please try again in a few minutes." });
        }

        if (!user) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            user = await User.create({ fullname, email, password: hashedPassword });
            scheduleUserDeletion(user._id);
        }

        generateToken(user._id, res);
        return res.status(200).json({ message: "User registered. Please verify your email." });

    } catch (error) {
        console.log("error in auth.controller.js/signup", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body ?? {};
        if (!allStrings(email, password)) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "invalid credentials" });
        }
        const isPasswordMatched = await bcrypt.compare(password, user.password);
        if (!isPasswordMatched) {
            return res.status(400).json({ message: "invalid credentials" });
        }

        generateToken(user._id,res);

        if (!user.isVerified) {
            return res.status(403).json({ message: "Please verify your email", needsVerification: true });
        }

        return res.status(200).json({
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            role: user.role || 'user'
        })

    } catch (error) {
        console.log("error in auth.controller.js/login", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie("jwt", cookieOptions());
        return res.status(200).json({ message: "logged out successfully" });
    } catch (error) {
        console.log("error in auth.controller.js/logout", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const sendOTP = async (req, res) => {
    try {
        const { _id: userId, email } = req.user;
        const otp = crypto.randomInt(100000, 1000000).toString();

        // createdAt is reset so a resent code gets a full 5 minutes.
        await OTP.findOneAndUpdate(
            { userId },
            { otp, createdAt: new Date() },
            { upsert: true }
        );

        await transporter.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject: "Your OTP Code",
            text: `Your OTP is: ${otp}. It will expire in 5 minutes.`,
        });

        return res.status(200).json({ message: "OTP sent successfully" });
    } catch (error) {
        console.log("error in auth.controller.js/sendOTP", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const verifyOTP = async (req, res) => {
    try {
        const { otp } = req.body ?? {};
        if (!allStrings(otp)) {
            return res.status(400).json({ message: "Invalid OTP" });
        }

        const userId = req.user._id;
        // Deleting on match makes each code single-use.
        const userOtp = await OTP.findOneAndDelete({ userId, otp });
        if (!userOtp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }

        const updatedUser = await User.findByIdAndUpdate(userId, { isVerified: true }, { returnDocument: "after" }).select("-password");
        if (!updatedUser) {
            return res.status(404).json({ message: "Signup expired. Please sign up again." });
        }
        return res.status(200).json(updatedUser);
    } catch (error) {
        console.log("error in auth.controller.js/verifyOTP", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const checkAuth = async (req, res) => {
    try {
        if(req.user.isVerified){
            return res.status(200).json(req.user);
        }
        else return res.status(401).json({ message: "Unauthorized" });
    } catch (error) {
        console.log("error in auth.controller.js/checkAuth", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export const handleContactUs = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body ?? {};

        if (!allStrings(name, email, message) || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const mailOptions = {
            from: process.env.EMAIL, // your SMTP sender email
            to: "insightstudy.in.info@gmail.com",
            subject: `Contact Us: ${typeof subject === "string" && subject ? subject.slice(0, 150) : "No Subject"}`,
            text: `
                Name: ${name}
                Email: ${email}
                Message: ${message}
            `,
            replyTo: email, // this makes "Reply" go to the user
        };

        await transporter.sendMail(mailOptions);
        return res.status(200).json({ message: "Email sent successfully" });

    } catch (error) {
        console.error("error in auth.controller.js/handleContactUs", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
