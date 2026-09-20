import { educationRepository } from "../repositories/Education.repository";
import { NotFoundError } from "../utils/AppError";
import { CreateEducationInput, UpdateEducationInput } from "../validators/education.validator";
import { ParsedListQuery } from "../utils/queryHelpers";
import { IEducation } from "../models/Education.model";

export class EducationService {
  async list(filter: Record<string, unknown>, query: ParsedListQuery) {
    return educationRepository.list(filter, query);
  }

  async getById(id: string): Promise<IEducation> {
    const edu = await educationRepository.findById(id);
    if (!edu) throw new NotFoundError("Education");
    return edu;
  }

  async create(data: CreateEducationInput, userId: string): Promise<IEducation> {
    return educationRepository.create({
      ...data,
      createdBy: userId,
      updatedBy: userId,
    } as Partial<IEducation>);
  }

  async update(id: string, data: UpdateEducationInput, userId: string): Promise<IEducation> {
    const updated = await educationRepository.updateById(id, {
      ...data,
      updatedBy: userId,
    } as Partial<IEducation>);
    if (!updated) throw new NotFoundError("Education");
    return updated;
  }

  async softDelete(id: string): Promise<void> {
    const result = await educationRepository.softDeleteById(id);
    if (!result) throw new NotFoundError("Education");
  }
}

export const educationService = new EducationService();
