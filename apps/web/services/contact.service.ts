import { api } from "@/lib/api";

export interface ContactFormInput {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export const contactService = {
  async submit(data: ContactFormInput): Promise<{ id: string }> {
    return api.post<{ id: string }>("/contact", data);
  },
};
