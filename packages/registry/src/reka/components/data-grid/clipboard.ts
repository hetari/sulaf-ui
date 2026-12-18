const needsQuotes = (text: string) =>
  text.includes("\t") || text.includes("\n") || text.includes("\r") || text.includes('"');

/** Writes cells the way spreadsheets do: tabs between columns, a new line for each row. */
export const toTsv = (rows: readonly (readonly string[])[]) =>
  rows
    .map((row) =>
      row.map((text) => (needsQuotes(text) ? `"${text.replaceAll('"', '""')}"` : text)).join("\t"),
    )
    .join("\n");

/** Reads text from a spreadsheet. A quoted cell can hold tabs and new lines. */
export function parseTsv(text: string): string[][] {
  const source = text.replaceAll("\r\n", "\n").replaceAll("\r", "\n");
  const rows: string[][] = [[]];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < source.length; i++) {
    const char = source[i]!;
    if (quoted) {
      if (char !== '"') cell += char;
      else if (source[i + 1] === '"') {
        cell += '"';
        i++;
      } else quoted = false;
    } else if (char === '"' && cell === "") quoted = true;
    else if (char === "\t" || char === "\n") {
      rows.at(-1)!.push(cell);
      cell = "";
      if (char === "\n") rows.push([]);
    } else cell += char;
  }
  rows.at(-1)!.push(cell);

  // Spreadsheets end the text with a new line. It is not an empty row.
  const last = rows.at(-1)!;
  if (rows.length > 1 && last.length === 1 && last[0] === "") rows.pop();
  return rows;
}
