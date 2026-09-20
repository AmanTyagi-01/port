import { Request } from "express";

export interface ParsedListQuery {
  page: number;
  limit: number;
  skip: number;
  sort: Record<string, 1 | -1>;
  search?: string;
}

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

/**
 * Parses common list-endpoint query params:
 *   ?page=2&limit=10&sort=-createdAt,title&search=nexus
 *
 * Prefixing a sort field with "-" means descending. This is shared
 * by every module's "list" controller so behavior stays consistent.
 */
export function parseListQuery(req: Request, defaultSort = "-createdAt"): ParsedListQuery {
  const page = Math.max(1, parseInt(String(req.query.page ?? DEFAULT_PAGE), 10) || DEFAULT_PAGE);
  const limitRaw = parseInt(String(req.query.limit ?? DEFAULT_LIMIT), 10) || DEFAULT_LIMIT;
  const limit = Math.min(Math.max(1, limitRaw), MAX_LIMIT);
  const skip = (page - 1) * limit;

  const sortParam = String(req.query.sort ?? defaultSort);
  const sort: Record<string, 1 | -1> = {};
  sortParam
    .split(",")
    .filter(Boolean)
    .forEach((field) => {
      if (field.startsWith("-")) {
        sort[field.slice(1)] = -1;
      } else {
        sort[field] = 1;
      }
    });

  const search = typeof req.query.search === "string" && req.query.search.trim() !== ""
    ? req.query.search.trim()
    : undefined;

  return { page, limit, skip, sort, search };
}

/**
 * Builds a case-insensitive $or regex filter across the given fields
 * for lightweight text search (sufficient until Atlas Search / full
 * text indexes are introduced).
 */
export function buildSearchFilter(search: string | undefined, fields: string[]): Record<string, unknown> {
  if (!search) return {};
  const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return {
    $or: fields.map((field) => ({ [field]: { $regex: escaped, $options: "i" } })),
  };
}

/**
 * Extracts simple equality filters from the query string for an
 * allow-listed set of fields (e.g. ?status=published&category=ai).
 * Prevents arbitrary/unsafe filter injection from query params.
 */
export function buildEqualityFilters(req: Request, allowedFields: string[]): Record<string, unknown> {
  const filters: Record<string, unknown> = {};
  for (const field of allowedFields) {
    const value = req.query[field];
    if (typeof value === "string" && value.trim() !== "") {
      filters[field] = value.trim();
    }
  }
  return filters;
}
