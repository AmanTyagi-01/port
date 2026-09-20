import { contactMessageRepository } from "../repositories/ContactMessage.repository";
import { NotFoundError } from "../utils/AppError";
import { SubmitContactMessageInput } from "../validators/contact.validator";
import { ParsedListQuery } from "../utils/queryHelpers";
import { IContactMessage } from "../models/ContactMessage.model";
import { logger } from "../config/logger";

export class ContactService {
  async submit(
    data: SubmitContactMessageInput,
    meta: { ipAddress?: string; userAgent?: string }
  ): Promise<IContactMessage> {
    const messageDoc = await contactMessageRepository.create({
      ...data,
      ipAddress: meta.ipAddress ?? "",
      userAgent: meta.userAgent ?? "",
    } as Partial<IContactMessage>);

    // Notification step (spec: Contact Form -> Validation -> DB -> Email
    // -> Admin Dashboard -> Notification). Email delivery via Nodemailer
    // plugs in here; logged for now so the pipeline is observable
    // without requiring real SMTP credentials in every environment.
    logger.info({ from: data.email, subject: data.subject }, "New contact message received (would notify admin)");

    return messageDoc;
  }

  async list(filter: Record<string, unknown>, query: ParsedListQuery) {
    return contactMessageRepository.list(filter, query);
  }

  async getById(id: string): Promise<IContactMessage> {
    const message = await contactMessageRepository.findById(id);
    if (!message) throw new NotFoundError("Message");
    if (message.status === "new") {
      message.status = "read";
      await message.save();
    }
    return message;
  }

  async reply(id: string, reply: string): Promise<IContactMessage> {
    const updated = await contactMessageRepository.updateById(id, {
      reply,
      status: "replied",
      repliedAt: new Date(),
    } as Partial<IContactMessage>);
    if (!updated) throw new NotFoundError("Message");

    // Outbound reply email via Nodemailer plugs in here.
    logger.info({ to: updated.email }, "Reply sent to contact message (would email)");

    return updated;
  }

  async updateStatus(id: string, status: IContactMessage["status"]): Promise<IContactMessage> {
    const updated = await contactMessageRepository.updateById(id, { status } as Partial<IContactMessage>);
    if (!updated) throw new NotFoundError("Message");
    return updated;
  }

  async delete(id: string): Promise<void> {
    const result = await contactMessageRepository.deleteById(id);
    if (!result) throw new NotFoundError("Message");
  }
}

export const contactService = new ContactService();
