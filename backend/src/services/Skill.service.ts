import { skillRepository } from "../repositories/Skill.repository";
import { NotFoundError, ConflictError } from "../utils/AppError";
import { CreateSkillInput, UpdateSkillInput } from "../validators/skill.validator";
import { ParsedListQuery } from "../utils/queryHelpers";
import { ISkill } from "../models/Skill.model";

export class SkillService {
  async list(filter: Record<string, unknown>, query: ParsedListQuery) {
    return skillRepository.list(filter, query);
  }

  async listGrouped() {
    return skillRepository.findGroupedByCategory();
  }

  async getById(id: string): Promise<ISkill> {
    const skill = await skillRepository.findById(id);
    if (!skill) throw new NotFoundError("Skill");
    return skill;
  }

  async create(data: CreateSkillInput, userId: string): Promise<ISkill> {
    const duplicate = await skillRepository.exists({ name: data.name, category: data.category });
    if (duplicate) {
      throw new ConflictError(`Skill "${data.name}" already exists in category "${data.category}"`);
    }
    return skillRepository.create({
      ...data,
      createdBy: userId,
      updatedBy: userId,
    } as unknown as Partial<ISkill>);
  }

  async update(id: string, data: UpdateSkillInput, userId: string): Promise<ISkill> {
    const updated = await skillRepository.updateById(id, {
      ...data,
      updatedBy: userId,
    } as unknown as Partial<ISkill>);
    if (!updated) throw new NotFoundError("Skill");
    return updated;
  }

  async softDelete(id: string): Promise<void> {
    const result = await skillRepository.softDeleteById(id);
    if (!result) throw new NotFoundError("Skill");
  }
}

export const skillService = new SkillService();
