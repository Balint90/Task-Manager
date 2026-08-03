import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// TypeScript trükk: Kibővítjük a beépített Request típust, hogy rá tudjuk tenni a userId-t
export interface AuthRequest extends Request {
    userId?: string;
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
    // A kliensek a tokent így küldik: "Bearer eyJhbG..."
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: req.t('errors.unauthorized') });
    }

    // Levágjuk a "Bearer " részt, hogy csak a token maradjon
    const token = authHeader.split(' ')[1];

    try {
        // Token visszafejtése a titkos kulcsunkkal
        const decoded = jwt.verify(token as string, process.env.JWT_SECRET as string) as any;

        // A visszafejtett felhasználói azonosítót rátesszük a Request objektumra!
        // Így a végpontjaink mindig tudni fogják, hogy "ki" hívta meg őket.
        req.userId = decoded.userId;

        // Zöld lámpa, mehet tovább a kérés a végpont felé
        next();
    } catch (error) {
        return res.status(401).json({ error: req.t('errors.invalidToken') });
    }
};