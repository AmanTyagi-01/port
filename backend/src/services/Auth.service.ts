import { userRepository } from "../repositories/User.repository";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt";
import { ConflictError, UnauthorizedError, NotFoundError, BadRequestError, TooManyRequestsError, ForbiddenError } from "../utils/AppError";
import { IUser } from "../models/User.model";
import crypto from "crypto";
import bcrypt from "bcryptjs";

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes

// A precomputed bcrypt hash of a value nobody will ever type, used to
// burn roughly the same CPU time as a real comparePassword() call
// when the account doesn't exist — closes a minor timing side-channel
// that would otherwise let a nonexistent-email request return faster
// than a wrong-password request.
const DUMMY_HASH = "$2a$12$CwTycUXWue0Thq9StjUM0uJ8gQuKrWmzKfM/n8/dCsIVHz5jXjqe6";

export class AuthService {
  async register(name: string, email: string, password: string): Promise<{ user: IUser; tokens: AuthTokens }> {
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw new ConflictError("An account with this email already exists");
    }

    // Public registration only ever creates the very first (bootstrap
    // admin) account. Every account after that must be created by an
    // authenticated admin via POST /admin/users — this is a personal
    // portfolio + admin CMS, not a multi-tenant product, so there's no
    // legitimate use for public visitor self-registration, and closing
    // it removes real attack surface.
    const userCount = await userRepository.count();
    if (userCount > 0) {
      throw new ForbiddenError("Public registration is closed. Additional accounts must be created by an existing admin.");
    }

    const user = await userRepository.create({ name, email, password, role: "admin" } as Partial<IUser>);
    const tokens = this.issueTokens(user.id, user.role, user.refreshTokenVersion);
    return { user, tokens };
  }

  async login(email: string, password: string): Promise<{ user: IUser; tokens: AuthTokens }> {
    const user = await userRepository.findByEmail(email, true);

    if (!user) {
      await bcrypt.compare(password, DUMMY_HASH);
      throw new UnauthorizedError("Invalid email or password");
    }

    if (user.lockedUntil && user.lockedUntil.getTime() > Date.now()) {
      const minutesLeft = Math.ceil((user.lockedUntil.getTime() - Date.now()) / 60000);
      throw new TooManyRequestsError(`Too many failed login attempts. Try again in ${minutesLeft} minute${minutesLeft === 1 ? "" : "s"}.`);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      const updated = await userRepository.incrementFailedLoginAttempts(user.id);
      if (updated && updated.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
        await userRepository.lockAccount(user.id, new Date(Date.now() + LOCKOUT_DURATION_MS));
        throw new TooManyRequestsError(`Too many failed login attempts. Account locked for ${LOCKOUT_DURATION_MS / 60000} minutes.`);
      }
      throw new UnauthorizedError("Invalid email or password");
    }

    await userRepository.resetFailedLoginAttempts(user.id);

    const tokens = this.issueTokens(user.id, user.role, user.refreshTokenVersion);
    return { user, tokens };
  }

  async refresh(refreshToken: string): Promise<AuthTokens> {
    let payload;
    try {
      payload = verifyRefreshToken(refreshToken);
    } catch {
      throw new UnauthorizedError("Invalid or expired refresh token");
    }
    if (payload.type !== "refresh") {
      throw new UnauthorizedError("Invalid token type");
    }

    const user = await userRepository.findByIdWithRefreshVersion(payload.sub);
    if (!user) {
      throw new UnauthorizedError("User no longer exists");
    }
    if (user.refreshTokenVersion !== payload.version) {
      // Token was issued before a logout-all / password change invalidated it.
      throw new UnauthorizedError("Refresh token has been revoked");
    }

    return this.issueTokens(user.id, user.role, user.refreshTokenVersion);
  }

  /** Invalidates all outstanding refresh tokens for this user (logout-all / password change). */
  async revokeAllSessions(userId: string): Promise<void> {
    await userRepository.incrementRefreshTokenVersion(userId);
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void> {
    const user = await userRepository.findById(userId);
    if (!user) throw new NotFoundError("User");

    const userWithPassword = await userRepository.findByEmail(user.email, true);
    if (!userWithPassword) throw new NotFoundError("User");

    const isMatch = await userWithPassword.comparePassword(currentPassword);
    if (!isMatch) throw new BadRequestError("Current password is incorrect");

    userWithPassword.password = newPassword;
    await userWithPassword.save();
    await this.revokeAllSessions(userId);
  }

  async requestPasswordReset(email: string): Promise<string | null> {
    const user = await userRepository.findByEmail(email);
    if (!user) return null; // Caller always responds generically — don't leak account existence.

    const resetToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex");

    user.passwordResetToken = hashedToken;
    user.passwordResetExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await user.save();

    return resetToken; // Caller (controller) is responsible for emailing this.
  }

  async resetPassword(rawToken: string, newPassword: string): Promise<void> {
    const hashedToken = crypto.createHash("sha256").update(rawToken).digest("hex");
    const user = await userRepository.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: new Date() },
    });
    if (!user) {
      throw new BadRequestError("Password reset token is invalid or has expired");
    }
    user.password = newPassword;
    user.passwordResetToken = null;
    user.passwordResetExpires = null;
    await user.save();
    await this.revokeAllSessions(user.id);
  }

  private issueTokens(userId: string, role: IUser["role"], refreshTokenVersion: number): AuthTokens {
    return {
      accessToken: signAccessToken(userId, role),
      refreshToken: signRefreshToken(userId, refreshTokenVersion),
    };
  }
}

export const authService = new AuthService();
