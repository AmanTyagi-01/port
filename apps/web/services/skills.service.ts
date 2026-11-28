import { api } from "@/lib/api";
import { SkillsGrouped } from "@/types/api";

export const skillsService = {
  async getGrouped(): Promise<SkillsGrouped> {
    return api.get<SkillsGrouped>("/skills/grouped", { next: { revalidate: 300 } });
  },
};
