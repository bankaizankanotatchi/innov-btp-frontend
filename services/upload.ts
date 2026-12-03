import { apiFetch } from './api';

export type UploadFolder = 'products' | 'projects' | 'gallery';

export const uploadService = {
  async uploadImage(file: File, folder: UploadFolder): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);
    const res: { image_url: string } = await apiFetch(`/api/uploads/image?folder=${folder}`, {
      method: 'POST',
      body: formData,
    });
    return res.image_url;
  },
};
