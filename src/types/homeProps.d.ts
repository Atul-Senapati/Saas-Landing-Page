interface SessionProps {
  createdDate: string;
  description: string;
  fileHeader: string[];
  fileName: string;
  filePath: string;
  id: string;
  lastModified: string;
  name: string;
  status: string;
  reportFilePath: string;
}

interface ProjectProps {
  [key: string]: {
    projects: {
      createdDate: string;
      description: string;
      id: string;
      imageName: string;
      lastModified: string;
      name: string;
      owner: string;
      status: string;
      thumbnailPath: string;
    };
    sessions: SessionProps[];
  };
}

type SortedProjectProps = {
  projects: {
    createdDate: string;
    description: string;
    id: string;
    imageName: string;
    lastModified: string;
    name: string;
    owner: string;
    status: string;
    thumbnailPath: string;
  };
  sessions: SessionProps[];
};

type SortedSessionProps = {
  sessions: SessionProps[];
  projects: {
    createdDate: string;
    description: string;
    id: string;
    imageName: string;
    lastModified: string;
    name: string;
    owner: string;
    status: string;
    thumbnailPath: string;
  };
};

type ProjectDataProps = {
  name: string;
  owner: string;
  description: string;
  imageName: string;
};

type SessionDataProps = {
  name: string;
  description: string;
  fileName: string;
};

type SortedProjectSessionProps = {
  projects: ProjectProps;
};


interface AllProjectsCardsListProps {
  sortedProjects: SortedProjectProps[];
}