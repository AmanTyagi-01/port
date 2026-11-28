import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess, buildPaginationMeta } from "../utils/apiResponse";
import { contactService } from "../services/Contact.service";
import { parseListQuery, buildEqualityFilters, buildSearchFilter } from "../utils/queryHelpers";

export const submitMessage = asyncHandler(async (req: Request, res: Response) => {
  const message = await contactService.submit(req.body, {
    ipAddress: req.ip,
    userAgent: req.headers["user-agent"],
  });
  sendSuccess(res, { id: message.id }, 201, "Message sent successfully. I'll get back to you soon.");
});

export const listMessages = asyncHandler(async (req: Request, res: Response) => {
  const query = parseListQuery(req, "-createdAt");
  const filters = {
    ...buildEqualityFilters(req, ["status"]),
    ...buildSearchFilter(query.search, ["name", "email", "message"]),
  };
  const { items, total } = await contactService.list(filters, query);
  sendSuccess(res, items, 200, undefined, buildPaginationMeta(query.page, query.limit, total));
});

export const getMessageById = asyncHandler(async (req: Request, res: Response) => {
  const message = await contactService.getById(req.params.id);
  sendSuccess(res, message);
});

export const replyToMessage = asyncHandler(async (req: Request, res: Response) => {
  const message = await contactService.reply(req.params.id, req.body.reply);
  sendSuccess(res, message, 200, "Reply sent");
});

export const updateMessageStatus = asyncHandler(async (req: Request, res: Response) => {
  const message = await contactService.updateStatus(req.params.id, req.body.status);
  sendSuccess(res, message, 200, "Status updated");
});

export const deleteMessage = asyncHandler(async (req: Request, res: Response) => {
  await contactService.delete(req.params.id);
  sendSuccess(res, null, 200, "Message deleted");
});
