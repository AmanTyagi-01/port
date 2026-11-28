import { Request, Response, NextFunction } from "express";
import crypto from "crypto";
import { env, isProd } from "../config/env";
import { ForbiddenError } from "../utils/AppError";
import { durationToMs } from "../utils/jwt";

export const CSRF_COOKIE_NAME = "portfolio_os_csrf";
const CSRF_HEADER_NAME = "x-csrf-token";

/**
 * Double-submit-cookie CSRF protection, scoped to the two endpoints
 * authenticated purely by an automatically-sent cookie (/auth/refresh,
 * /auth/logout) — everywhere else in the API is authenticated by a
 * Bearer access token, which a cross-site request can't attach, so
 * those routes are already CSRF-resistant by construction.
 *
 * issueCsrfCookie sets a random token in a cookie readable by
 * JavaScript (NOT httpOnly — the frontend must read and echo it back).
 * requireCsrfToken checks the same value arrives in the X-CSRF-Token
 * header. A cross-site attacker can trigger the cookie to be sent
 * automatically but can't read its value to also set the header, so a
 * forged request fails the comparison.
 */
export function issueCsrfCookie(res: Response): string {
  const token = crypto.randomBytes(32).toString("hex");
  res.cookie(CSRF_COOKIE_NAME, token, {
    httpOnly: false,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    // Matches the refresh cookie's lifetime so the two stay in sync —
    // otherwise a silent refresh after the browser was closed and
    // reopened (refresh cookie still valid, CSRF cookie expired
    // sooner) would fail for no security benefit.
    maxAge: durationToMs(env.JWT_REFRESH_EXPIRES_IN),
    path: "/api/v1/auth",
  });
  return token;
}

export function requireCsrfToken() {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const cookieToken = req.cookies?.[CSRF_COOKIE_NAME] as string | undefined;
    const headerToken = req.headers[CSRF_HEADER_NAME] as string | undefined;

    if (!cookieToken || !headerToken || cookieToken !== headerToken) {
      return next(new ForbiddenError("Invalid or missing CSRF token"));
    }
    next();
  };
}
