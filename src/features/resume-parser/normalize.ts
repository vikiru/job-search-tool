const bulletPattern = /^[•●▪◦‣·]\s*/;
const sectionDatePattern = /(?<=[A-Za-z)])(?=\d{2}\/\d{4}\b)/g;
const locationPattern = /(?<=[a-z])(?=[A-Z][a-z]+,\s*[A-Z]{2}\b)/g;

function splitAttachedTokens(line: string): string {
  return line.replaceAll(locationPattern, ' ').replaceAll(sectionDatePattern, ' ');
}

function normalizeLine(line: string): string {
  return splitAttachedTokens(
    line
      .replaceAll('\u00a0', ' ')
      .replaceAll(/[ \t]+/g, ' ')
      .trim(),
  );
}

export function normalizeResumeLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map(normalizeLine)
    .map((line) => line.replace(bulletPattern, '• '))
    .filter(Boolean);
}

export function stripBullet(line: string): { isBullet: boolean; text: string } {
  const match = line.match(/^[•●▪◦‣·*-]/u);
  return match ? { isBullet: true, text: line.slice(match[0].length).trim() } : { isBullet: false, text: line };
}
