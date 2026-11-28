import { BaseRepository } from "./BaseRepository";
import { Education, IEducation } from "../models/Education.model";

export class EducationRepository extends BaseRepository<IEducation> {
  constructor() {
    super(Education);
  }
}

export const educationRepository = new EducationRepository();
