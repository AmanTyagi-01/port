import { Model, Document, FilterQuery, UpdateQuery, QueryOptions } from "mongoose";
import { ParsedListQuery } from "../utils/queryHelpers";

export interface ListResult<T> {
  items: T[];
  total: number;
}

/**
 * Generic repository wrapping a Mongoose model. Each domain
 * repository extends this for model-specific query methods, while
 * inheriting the common CRUD + paginated-list behavior so it isn't
 * reimplemented per module.
 */
export class BaseRepository<T extends Document> {
  constructor(protected readonly model: Model<T>) {}

  async create(data: Partial<T>): Promise<T> {
    return this.model.create(data);
  }

  async findById(id: string, options?: QueryOptions): Promise<T | null> {
    return this.model.findById(id, null, options);
  }

  async findOne(filter: FilterQuery<T>): Promise<T | null> {
    return this.model.findOne(filter);
  }

  async findMany(filter: FilterQuery<T>): Promise<T[]> {
    return this.model.find(filter);
  }

  async list(filter: FilterQuery<T>, query: ParsedListQuery): Promise<ListResult<T>> {
    const [items, total] = await Promise.all([
      this.model.find(filter).sort(query.sort).skip(query.skip).limit(query.limit),
      this.model.countDocuments(filter),
    ]);
    return { items, total };
  }

  async updateById(id: string, update: UpdateQuery<T>): Promise<T | null> {
    return this.model.findByIdAndUpdate(id, update, { new: true, runValidators: true });
  }

  async deleteById(id: string): Promise<T | null> {
    return this.model.findByIdAndDelete(id);
  }

  async softDeleteById(id: string): Promise<T | null> {
    const doc = await this.model.findById(id);
    if (!doc) return null;
    type SoftDeleteDoc = T & { softDelete: () => Promise<T> };
    await (doc as unknown as SoftDeleteDoc).softDelete();
    return doc;
  }

  async count(filter: FilterQuery<T> = {}): Promise<number> {
    return this.model.countDocuments(filter);
  }

  async exists(filter: FilterQuery<T>): Promise<boolean> {
    return Boolean(await this.model.exists(filter));
  }
}
