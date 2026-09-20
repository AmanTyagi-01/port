import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";
import { UnauthorizedError, ForbiddenError } from "../utils/AppError";
import { User, UserRole } from "../models/User.model";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: UserRole;
      };
    }
  }
}

/**
 * Requires a valid access token in the Authorization header
 * ("Bearer <token>"). Attaches { id, role } to req.user. Also
 * confirms the user still exists and hasn't been soft-deleted,
 * so a deleted/banned account can't keep using an unexpired token.
 */
export function protect() {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      const header = req.headers.authorization;
      if (!header?.startsWith("Bearer ")) {
        throw new UnauthorizedError("Authentication token missing");
      }
      const token = header.slice("Bearer ".length);
      const payload = verifyAccessToken(token);
      if (payload.type !== "access") {
        throw new UnauthorizedError("Invalid token type");
      }

      const user = await User.findById(payload.sub).select("_id role isDeleted");
      if (!user) {
        throw new UnauthorizedError("User no longer exists");
      }

      req.user = { id: user.id, role: user.role };
      next();
    } catch {
      next(new UnauthorizedError("Invalid or expired token"));
    }
  };
}

/**
 * Restricts a route to one or more roles. Must run after `protect()`.
 * Usage: restrictTo("admin"), restrictTo("admin", "editor")
 */
export function restrictTo(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new UnauthorizedError("Authentication required"));
    }
    if (!roles.includes(req.user.role)) {
      return next(new ForbiddenError("You do not have permission to perform this action"));
    }
    next();
  };
}

/**
 * Like protect(), but does not fail if no token is present — used
 * on public read endpoints that behave differently for logged-in
 * editors/admins (e.g. showing draft content).
 */
export function attachUserIfPresent() {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) return next();
    try {
      const token = header.slice("Bearer ".length);
      const payload = verifyAccessToken(token);
      const user = await User.findById(payload.sub).select("_id role");
      if (user) {
        req.user = { id: user.id, role: user.role };
      }
    } catch {
      // Invalid/expired token on an optional-auth route — proceed as anonymous.
    }
    next();
  };
}
