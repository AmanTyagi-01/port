import { BaseRepository } from "./BaseRepository";
import { Skill, ISkill } from "../models/Skill.model";

export class SkillRepository extends BaseRepository<ISkill> {
  constructor() {
    super(Skill);
  }

  /** Returns skills grouped by category, each sorted by `order` — matches the Skills UI's grouped-card layout. */
  async findGroupedByCategory() {
    const skills = await this.model.find().sort({ category: 1, order: 1 });
    const grouped: Record<string, typeof skills> = {};
    for (const skill of skills) {
      grouped[skill.category] = grouped[skill.category] || [];
      grouped[skill.category].push(skill);
    }
    return grouped;
  }
}

export const skillRepository = new SkillRepository();
