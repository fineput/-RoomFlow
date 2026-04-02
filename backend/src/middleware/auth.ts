import { Request, Response, NextFunction } from 'express';
const dotenv = require('dotenv');
dotenv.config();
const jwt = require('jsonwebtoken');

export interface AuthRequest extends Request {
    user?: {
        userId: number; 
        email?: string;
        iat?: number;
        exp?: number;
    }
}

const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if(!token){
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    try {
        const secret = process.env.JWT_SECRET;
        const decoded = jwt.verify(token, secret) as {userId: number; email: string};

        req.user = decoded;
        next();
    } catch (error) {
        res.status(403).json({ message: 'Invalid or expired token.' });
    }
}

export default authenticateToken;