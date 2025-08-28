export const formatStrings = (str: string) => {
  if (str) return str.replace(/_/g, " ").toUpperCase();
};

// const formatLabel = (label: any) => {
//   return label.replace(/_/g, " ").toUpperCase();
// };

export const shortenString = (str: string, maxLength = 16) => {
  if (str) {
    const formattedStr = formatStrings(str);
    if (formattedStr && formattedStr.length > maxLength) {
      return formattedStr.substring(0, maxLength) + "...";
    }
    return formattedStr;
  }
};
