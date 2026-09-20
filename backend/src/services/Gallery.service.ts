import { galleryRepository } from "../repositories/Gallery.repository";
import { NotFoundError } from "../utils/AppError";
import { CreateGalleryInput, UpdateGalleryInput } from "../validators/gallery.validator";
import { ParsedListQuery } from "../utils/queryHelpers";
import { IGallery } from "../models/Gallery.model";

export class GalleryService {
  async list(filter: Record<string, unknown>, query: ParsedListQuery) {
    return galleryRepository.list(filter, query);
  }

  async getById(id: string): Promise<IGallery> {
    const item = await galleryRepository.findById(id);
    if (!item) throw new NotFoundError("Gallery item");
    return item;
  }

  async create(data: CreateGalleryInput, userId: string): Promise<IGallery> {
    return galleryRepository.create({
      ...data,
      createdBy: userId,
      updatedBy: userId,
    } as Partial<IGallery>);
  }

  async update(id: string, data: UpdateGalleryInput, userId: string): Promise<IGallery> {
    const updated = await galleryRepository.updateById(id, {
      ...data,
      updatedBy: userId,
    } as Partial<IGallery>);
    if (!updated) throw new NotFoundError("Gallery item");
    return updated;
  }

  async softDelete(id: string): Promise<void> {
    const result = await galleryRepository.softDeleteById(id);
    if (!result) throw new NotFoundError("Gallery item");
  }
}

export const galleryService = new GalleryService();
