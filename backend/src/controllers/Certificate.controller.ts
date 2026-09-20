import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, buildPaginationMeta } from "../utils/apiResponse";
import { certificateService } from "../services/Certificate.service";
import { parseListQuery, buildSearchFilter, buildEqualityFilters } from "../utils/queryHelpers";

export const listCertificates = asyncHandler(async (req: Request, res: Response) => {
  const query = parseListQuery(req, "-order,-issueDate");
  const filters = {
    ...buildEqualityFilters(req, ["category"]),
    ...buildSearchFilter(query.search, ["title", "organization", "skills"]),
  };
  const { items, total } = await certificateService.list(filters, query);
  sendSuccess(res, items, 200, undefined, buildPaginationMeta(query.page, query.limit, total));
});

export const getCertificateById = asyncHandler(async (req: Request, res: Response) => {
  const cert = await certificateService.getById(req.params.id);
  sendSuccess(res, cert);
});

export const createCertificate = asyncHandler(async (req: Request, res: Response) => {
  const cert = await certificateService.create(req.body, req.user!.id);
  sendSuccess(res, cert, 201, "Certificate added");
});

export const updateCertificate = asyncHandler(async (req: Request, res: Response) => {
  const cert = await certificateService.update(req.params.id, req.body, req.user!.id);
  sendSuccess(res, cert, 200, "Certificate updated");
});

export const deleteCertificate = asyncHandler(async (req: Request, res: Response) => {
  await certificateService.softDelete(req.params.id);
  sendSuccess(res, null, 200, "Certificate deleted");
});
