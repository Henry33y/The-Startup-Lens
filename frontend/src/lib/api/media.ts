import { apiFetch } from "./client";

export interface UploadedMedia {
  id: string;
  url: string;
  contentType: string;
  byteSize: number;
}

export async function uploadAvatarApi(contentType: string, dataBase64: string): Promise<UploadedMedia> {
  const data = await apiFetch<{ media: UploadedMedia }>("/media/avatar", {
    method: "POST",
    body: JSON.stringify({ contentType, dataBase64 }),
  });
  return data.media;
}
