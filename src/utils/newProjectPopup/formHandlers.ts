import { fetchExcelDetails } from "@/utils/newProjectPopup/newProjectapi";

export const handleProjectDataChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  setProjectImage: React.Dispatch<React.SetStateAction<File | null>>,
  setProjectData: React.Dispatch<React.SetStateAction<ProjectDataProps>>,
  projectData: ProjectDataProps
) => {
  const { name, value } = e.target;
  let files: FileList | null = null;

  if (e.target.type === "file") {
    files = (e.target as HTMLInputElement).files;
    if (files) setProjectImage(files[0]);
  }

  setProjectData({ ...projectData, [name]: files ? files[0].name : value });
};

export const handleSessionDataChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  setSessionFile: React.Dispatch<React.SetStateAction<File | null>>,
  setFileInfo: React.Dispatch<
    React.SetStateAction<
      { [key: string]: { [key: string]: string } } | undefined
    >
  >,
  setSessionData: React.Dispatch<React.SetStateAction<SessionDataProps>>,
  sessionData: SessionDataProps,
  email: string
) => {
  const { name, value } = e.target;
  let files: FileList | null = null;

  if (e.target.type === "file") {
    files = (e.target as HTMLInputElement).files;
    if (files) {
      setSessionFile(files[0]);
      fetchExcelDetails(email, files[0], setFileInfo);
    }
  }

  setSessionData({ ...sessionData, [name]: files ? files[0].name : value });
};
