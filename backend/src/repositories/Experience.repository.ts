import { BaseRepository } from "./BaseRepository";
import { Experience, IExperience } from "../models/Experience.model";

export class ExperienceRepository extends BaseRepository<IExperience> {
  constructor() {
    super(Experience);
  }
}

export const experienceRepository = new ExperienceRepository();
