import { certificateRepository } from "../repositories/Certificate.repository";
import { NotFoundError } from "../utils/AppError";
import { CreateCertificateInput, UpdateCertificateInput } from "../validators/certificate.validator";
import { ParsedListQuery } from "../utils/queryHelpers";
import { ICertificate } from "../models/Certificate.model";

export class CertificateService {
  async list(filter: Record<string, unknown>, query: ParsedListQuery) {
    return certificateRepository.list(filter, query);
  }

  async getById(id: string): Promise<ICertificate> {
    const cert = await certificateRepository.findById(id);
    if (!cert) throw new NotFoundError("Certificate");
    return cert;
  }

  async create(data: CreateCertificateInput, userId: string): Promise<ICertificate> {
    return certificateRepository.create({
      ...data,
      createdBy: userId,
      updatedBy: userId,
    } as Partial<ICertificate>);
  }

  async update(id: string, data: UpdateCertificateInput, userId: string): Promise<ICertificate> {
    const updated = await certificateRepository.updateById(id, {
      ...data,
      updatedBy: userId,
    } as Partial<ICertificate>);
    if (!updated) throw new NotFoundError("Certificate");
    return updated;
  }

  async softDelete(id: string): Promise<void> {
    const result = await certificateRepository.softDeleteById(id);
    if (!result) throw new NotFoundError("Certificate");
  }
}

export const certificateService = new CertificateService();
