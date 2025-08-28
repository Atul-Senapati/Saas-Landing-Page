interface FilterDropdownProps {
  keyName: string;
  title: string;
  values: string[];
  isOpen: boolean;
  toggleDropdown: () => void;
  checkboxData: CheckboxData | undefined;
  dash_data: CheckboxData | undefined;
  formatString: (str: string) => string;
  handleCheckboxClick: (key: string, value: string) => void;
}

interface FilterSidebarProps {
  filterOptions: CheckboxData| undefined;
  dropdownStates: { [key: string]: boolean };
  toggleDropdown: (key: string) => void;
  handleCheckboxClick: (key: string, value: string) => void;
  handleClearAll: () => void;
  checkboxData: CheckboxData | undefined;
  dash_data: CheckboxData | undefined;
  formatString: (str: string) => string;
}

interface FilterOptionProps {
  checkboxId: string;
  label: string;
  isChecked: boolean;
  isDisabled: boolean;
  onChange: () => void;
}
