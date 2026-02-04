export function normalizeText(fancyText) {
  if (!fancyText) return "";
  return fancyText
    .normalize("NFKD")
    .replace(/[\u{1D400}-\u{1D7FF}]/gu, (char) => {
      const plain = char.normalize("NFKD").replace(/[^\x00-\x7F]/g, "");
      return plain || "?";
    });
}
