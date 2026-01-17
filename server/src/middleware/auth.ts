import jwt, { SignOptions } from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

const JWT_SECRET: string = (process.env.JWT_SECRET || 'your-secret-key');
const JWT_EXPIRE: string | number = process.env.JWT_EXPIRE || '7d';

export const generateToken = (userId: string, email: string): string => {
  const options: SignOptions = { expiresIn: JWT_EXPIRE as SignOptions['expiresIn'] };
  return jwt.sign(
    { id: userId, email },
    JWT_SECRET,
    options
  );
};

export const verifyToken = (token: string): { id: string; email: string } => {
  try {
    return jwt.verify(token, JWT_SECRET) as { id: string; email: string };
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
};

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction): void => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      res.status(401).json({ message: 'No token provided' });
      return;
    }

    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

export default {
  generateToken,
  verifyToken,
  authMiddleware
};
