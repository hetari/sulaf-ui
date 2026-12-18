/** A name for a file that stays the same after it is saved and read back. */
export const getFileKey = (file: File) => `${file.name}:${file.size}:${file.lastModified}`;

/** Checks a file against an `accept` list, the way the file dialog reads it. */
export function isAccepted(file: File, accept?: string) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  return accept.split(",").some((entry) => {
    const rule = entry.trim().toLowerCase();
    if (rule.startsWith(".")) return name.endsWith(rule);
    if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
}

const UNITS = ["byte", "kilobyte", "megabyte", "gigabyte"];

export function formatBytes(bytes: number) {
  const unit = bytes ? Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), 3) : 0;
  return new Intl.NumberFormat("en", {
    style: "unit",
    unit: UNITS[unit],
    unitDisplay: "short",
    maximumFractionDigits: 1,
  }).format(bytes / 1024 ** unit);
}
