import { Schema, Document, Query } from "mongoose";

/**
 * Adds createdBy / updatedBy audit fields (createdAt/updatedAt are
 * already provided by Mongoose's built-in `timestamps: true`).
 * Controllers are responsible for setting these from the
 * authenticated user on create/update.
 */
export function auditFieldsPlugin(schema: Schema): void {
  schema.add({
    createdBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
  });
}

export interface SoftDeletable {
  isDeleted: boolean;
  deletedAt: Date | null;
}

/**
 * Adds isDeleted/deletedAt fields and transparently excludes
 * soft-deleted documents from find/count queries unless a query
 * explicitly opts in via `.withDeleted()`.
 */
export function softDeletePlugin(schema: Schema): void {
  schema.add({
    isDeleted: { type: Boolean, default: false, index: true },
    deletedAt: { type: Date, default: null },
  });

  const excludeDeleted = function (this: Query<unknown, unknown>) {
    const filter = this.getFilter();
    if (!("isDeleted" in filter) && !(this as unknown as { _withDeleted?: boolean })._withDeleted) {
      this.where({ isDeleted: { $ne: true } });
    }
  };

  schema.pre(["find", "findOne", "findOneAndUpdate", "countDocuments"], excludeDeleted);

  (schema.query as Record<string, unknown>).withDeleted = function (this: Query<unknown, unknown>) {
    (this as unknown as { _withDeleted?: boolean })._withDeleted = true;
    return this;
  };

  schema.methods.softDelete = function (this: Document & SoftDeletable) {
    this.isDeleted = true;
    this.deletedAt = new Date();
    return this.save();
  };

  schema.methods.restore = function (this: Document & SoftDeletable) {
    this.isDeleted = false;
    this.deletedAt = null;
    return this.save();
  };
}
