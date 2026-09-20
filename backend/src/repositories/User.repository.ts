import { BaseRepository } from "./BaseRepository";
import { User, IUser } from "../models/User.model";

export class UserRepository extends BaseRepository<IUser> {
  constructor() {
    super(User);
  }

  async findByEmail(email: string, withPassword = false) {
    const query = this.model.findOne({ email: email.toLowerCase() });
    if (withPassword) {
      query.select("+password +refreshTokenVersion +failedLoginAttempts +lockedUntil");
    }
    return query;
  }

  async findByIdWithRefreshVersion(id: string) {
    return this.model.findById(id).select("+refreshTokenVersion");
  }

  async incrementRefreshTokenVersion(id: string) {
    return this.model.findByIdAndUpdate(id, { $inc: { refreshTokenVersion: 1 } }, { new: true });
  }

  async incrementFailedLoginAttempts(id: string) {
    return this.model.findByIdAndUpdate(id, { $inc: { failedLoginAttempts: 1 } }, { new: true }).select("+failedLoginAttempts +lockedUntil");
  }

  async lockAccount(id: string, until: Date) {
    return this.model.findByIdAndUpdate(id, { lockedUntil: until });
  }

  async resetFailedLoginAttempts(id: string) {
    return this.model.findByIdAndUpdate(id, { failedLoginAttempts: 0, lockedUntil: null });
  }
}

export const userRepository = new UserRepository();
