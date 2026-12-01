export const SECTION_NAMING_HELP =
  "Include _s + 1–4 digits in each filename (e.g. brain_s01.tif). Section numbers should be unique.";

export function getSectionNumber(name) {
  const filename = name.split(/[\\/]/).pop();
  const matches = [...filename.matchAll(/_s([0-9]+)/g)];
  // Require a single _s + 1–4 digits token so downstream matching stays unambiguous.
  if (matches.length !== 1 || matches[0][1].length > 4) return null;
  return Number(matches[0][1]);
}

// Return a warning for every affected row, including both sides of a duplicate.
export function validateSectionNames(names, existingNames = []) {
  const counts = new Map();
  for (const name of [...existingNames, ...names]) {
    const number = getSectionNumber(name);
    if (number !== null) counts.set(number, (counts.get(number) || 0) + 1);
  }
  return names.map((name) => {
    const number = getSectionNumber(name);
    if (number === null) return "Needs _s + 1–4 digits in the name.";
    if (counts.get(number) > 1) return `Duplicate section ${number}.`;
    return null;
  });
}
