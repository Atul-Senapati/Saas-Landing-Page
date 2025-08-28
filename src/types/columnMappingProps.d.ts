interface FileHeaderProps {
  id: string;
  title: string;
  column: string;
}

interface BoardProps {
  fileHeader: FileHeaderProps[];
  projectName: string;
  sessionName: string;
  fileName: string;
}

type CardType = {
  title: string;
  id: string;
  column: string;
};

type ColumnProps = {
  title: string;
  headingColor: string;
  cards: FileHeaderProps[];
  column: string;
  setCards: React.Dispatch<React.SetStateAction<FileHeaderProps[]>>;
  moveCardToAvailableColumns: (cardId: string) => void;
};

interface CategorySelectionProps {
  cards: FileHeaderProps[];
  setCards: React.Dispatch<React.SetStateAction<FileHeaderProps[]>>;
  moveCardToAvailableColumns: (cardId: string) => void;
}

interface ColumnSectionProps {
  btnCategory: string;
  cards: FileHeaderProps[];
  setCards: React.Dispatch<React.SetStateAction<FileHeaderProps[]>>;
  moveCardToAvailableColumns: (card: string) => void;
}

interface ColumnConfig {
  title: string;
  column: string;
}

interface CategoryConfig {
  [key: string]: ColumnConfig[] | KPICategoryConfig;
}

interface KPICategoryConfig {
  kpiColumns: ColumnConfig[];
  regularColumns: ColumnConfig[];
  unitCostColumn: ColumnConfig[];
}

interface CreateDashboardProps {
  isButtonDisabled: boolean;
  handleSaveItems: () => void;
  loading: boolean;
}

interface HandleItemsParams {
  cards: FileHeaderProps[];
  columns: { [key: string]: string[] };
  singleEntryKeys: string[];
  setShowElementRestriction: (show: boolean) => void;
  setRedirectToDashboard: (ok: boolean) => void;
  setLoading: (loading: boolean) => void;
  session: Session | null;
  projectName: string;
  sessionName: string;
  fileName: string;
}

interface SaveColumnMappingParams {
  session: Session | null;
  projectName: string;
  sessionName: string;
  fileName: string;
  result: { [key: string]: string[] };
}

interface MappingValidatorModalsProps {
  showElementRestriction: boolean;
  handleShowElementRestriction: () => void;
}

interface CategoryButtonProps {
  btnCategory: string;
  setBtnCategory: (category: string) => void;
}

interface CategorySelectionProps {
  cards: FileHeaderProps[];
  setCards: React.Dispatch<React.SetStateAction<FileHeaderProps[]>>;
  moveCardToAvailableColumns: (cardId: string) => void;
}

interface ColumnGroupProps {
  columns: ColumnConfig[];
  cards: FileHeaderProps[];
  setCards: React.Dispatch<React.SetStateAction<FileHeaderProps[]>>;
  moveCardToAvailableColumns: (cardId: string) => void;
  optionalStyle?: string;
}

interface CompetitorRowProps {
  cards: FileHeaderProps[];
  setCards: React.Dispatch<React.SetStateAction<FileHeaderProps[]>>;
  moveCardToAvailableColumns: (cardId: string) => void;
}

interface DropBoxProps {
  title: string;
  toggleSearch?: () => void;
  isSearchVisible: boolean;
  handleDragEnd: () => void;
  handleDragOver: () => void;
  handleDragLeave: () => void;
  active: boolean;
  filteredCards: CardType[];
  setSearchOutput: React.Dispatch<React.SetStateAction<CardType[]>>;
  searchOutput: CardType[];
  handleDragStart: () => void;
  moveCardToAvailableColumns: (cardId: string) => void;
  column: string;
}

interface CompetetorDropBoxProps {
  isSearchVisible: boolean;
  handleDragEnd: () => void;
  handleDragOver: () => void;
  handleDragLeave: () => void;
  active: boolean;
  filteredCards: CardType[];
  setSearchOutput: React.Dispatch<React.SetStateAction<CardType[]>>;
  searchOutput: CardType[];
  handleDragStart: () => void;
  moveCardToAvailableColumns: (cardId: string) => void;
  column: string;
}
interface ColumnMappingData {
  [key: string]: string[];
}

interface ColumnMappingProps {
  [key: string]: string[] | string[][]; // Each key is either an array of strings or a nested array of strings
}

interface ColumnMapping {
  title: string;
  id: string;
  column: string;
}
