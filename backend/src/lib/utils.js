import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

// COOKIE_SAMESITE=none is needed when the API is on a different site from the frontend.
export const cookieOptions = () => {
    const sameSite = process.env.COOKIE_SAMESITE || 'strict';
    return {
        httpOnly: true,
        secure: sameSite === 'none' || process.env.NODE_ENV !== 'development',
        sameSite,
    };
};

export const generateToken = (userId, res) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.cookie("jwt", token, { ...cookieOptions(), maxAge: 1000 * 60 * 60 * 24 * 7 });
    return token;
};
