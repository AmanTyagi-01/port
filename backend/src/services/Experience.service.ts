import { experienceRepository } from "../repositories/Experience.repository";
import { NotFoundError } from "../utils/AppError";
import { CreateExperienceInput, UpdateExperienceInput } from "../validators/experience.validator";
import { ParsedListQuery } from "../utils/queryHelpers";
import { IExperience } from "../models/Experience.model";

export class ExperienceService {
  async list(filter: Record<string, unknown>, query: ParsedListQuery) {
    return experienceRepository.list(filter, query);
  }

  async getById(id: string): Promise<IExperience> {
    const exp = await experienceRepository.findById(id);
    if (!exp) throw new NotFoundError("Experience");
    return exp;
  }

  async create(data: CreateExperienceInput, userId: string): Promise<IExperience> {
    return experienceRepository.create({
      ...data,
      createdBy: userId,
      updatedBy: userId,
    } as Partial<IExperience>);
  }

  async update(id: string, data: UpdateExperienceInput, userId: string): Promise<IExperience> {
    const updated = await experienceRepository.updateById(id, {
      ...data,
      updatedBy: userId,
    } as Partial<IExperience>);
    if (!updated) throw new NotFoundError("Experience");
    return updated;
  }

  async softDelete(id: string): Promise<void> {
    const result = await experienceRepository.softDeleteById(id);
    if (!result) throw new NotFoundError("Experience");
  }
}

export const experienceService = new ExperienceService();
