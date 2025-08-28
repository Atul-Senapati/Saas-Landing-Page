export const createProjectFormData = (
  email: string,
  projectData: any,
  sessionData: any,
  projectImage: File | null,
  sessionFile: File | null
): FormData => {
  const formData = new FormData();
  formData.append("email", email);
  formData.append("projectDetails", JSON.stringify(projectData));
  formData.append("sessionDetails", JSON.stringify(sessionData));

  if (projectImage) formData.append("projectImage", projectImage);
  if (sessionFile) formData.append("sessionFile", sessionFile);

  return formData;
};
