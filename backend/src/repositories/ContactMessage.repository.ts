import { BaseRepository } from "./BaseRepository";
import { ContactMessage, IContactMessage } from "../models/ContactMessage.model";

export class ContactMessageRepository extends BaseRepository<IContactMessage> {
  constructor() {
    super(ContactMessage);
  }

  async countByStatus(status: string) {
    return this.model.countDocuments({ status });
  }
}

export const contactMessageRepository = new ContactMessageRepository();
