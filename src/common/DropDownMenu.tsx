import { formatStrings, shortenString } from "@/utils/utilFuntions/formatters";
import { useEffect, useRef, useState } from "react";
import { RiArrowDownSLine } from "react-icons/ri";
interface DropdownProps {
  options: string[];
  onSelect: (option: string) => void;
  width: string;
  height: string;
  optional?: boolean;
  py?: string;
  contextOption?: string;
}

const DropDownMenu: React.FC<DropdownProps> = ({
  options,
  onSelect,
  width,
  height,
  optional,
  py,
  contextOption,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(
    contextOption || null
  );
  const closeDropDownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        closeDropDownRef.current &&
        !closeDropDownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (option: string) => {
    setSelectedOption(option);
    onSelect(option);
    setIsOpen(false);
  };

  return (
    <div
      className={`relative inline-block text-left w-[${width}] text-xs font-semibold`}
      ref={closeDropDownRef}
    >
      <button
        type="button"
        className={`inline-flex justify-between items-center w-full px-2 py-${py ? py : 1} bg-white   text-slate-700 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedOption
          ? optional
            ? shortenString(selectedOption)
            : formatStrings(selectedOption)
          : optional
            ? shortenString(options[0])
            : formatStrings(options[0])}
        <RiArrowDownSLine
          className={`ml-2 h-5 w-5 text-gray-500 transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
        />
      </button>

      {isOpen && (
        <div className="absolute mt-2 w-full rounded-md bg-white shadow-lg z-10 text-xs font-semibold">
          <ul
            className="overflow-y-auto rounded-md py-1  text-slate-700 items-center"
            style={{ height: height, scrollbarWidth: "thin" }}
          >
            {options.map((option, index) => (
              <li
                key={index}
                className="block px-4 py-2 cursor-pointer hover:bg-slate-700 hover:text-white "
                onClick={() => handleSelect(option)}
              >
                {formatStrings(option)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DropDownMenu;
