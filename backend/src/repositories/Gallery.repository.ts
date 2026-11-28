import { BaseRepository } from "./BaseRepository";
import { Gallery, IGallery } from "../models/Gallery.model";

export class GalleryRepository extends BaseRepository<IGallery> {
  constructor() {
    super(Gallery);
  }
}

export const galleryRepository = new GalleryRepository();
