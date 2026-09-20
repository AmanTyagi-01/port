import { BaseRepository } from "./BaseRepository";
import { Certificate, ICertificate } from "../models/Certificate.model";

export class CertificateRepository extends BaseRepository<ICertificate> {
  constructor() {
    super(Certificate);
  }
}

export const certificateRepository = new CertificateRepository();
