
import api from "./api";

export async function uploadNote(
  { file, title, subject, description },
  onProgress
) {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("title", title);
  formData.append("subject", subject);
  formData.append("description", description || "");

  const response = await api.post(
    "/api/notes/upload",
    formData,
    {
      timeout: 120000,

      onUploadProgress: (event) => {
        if (event.total) {
          const progress = Math.round(
            (event.loaded * 100) / event.total
          );

          onProgress?.(progress);
        }
      },
    }
  );

  return response.data;
}

export async function getNotes() {
  const response = await api.get("/api/notes");

  return response.data.notes;
}

export async function getNoteViewUrl(noteId) {
  const response = await api.get(
    `/api/notes/${noteId}/view`
  );

  return response.data.url;
}

export async function deleteNote(noteId) {
  const response = await api.delete(
    `/api/notes/${noteId}`
  );

  return response.data;
}



export async function processNote(noteId) {
  const response = await api.post(
    `/api/notes/${noteId}/process`,
    null,
    {
      timeout: 300000,
    }
  );

  return response.data;
}
