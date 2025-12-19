export const hexToRgb = (hex) => {
  if (!hex) return "";
  const r = parseInt(hex.substr(1, 2), 16);
  const g = parseInt(hex.substr(3, 2), 16);
  const b = parseInt(hex.substr(5, 2), 16);
  return `(${r},${g},${b})`;
};
