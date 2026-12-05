const sheetId = "1D3-mLBlTAmJVOVgjspEY1w5kbVPrerSZALkyPY_C5UQ";
const gid = "2145514340";

function parseCSVRow(row) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < row.length; i++) {
    const ch = row[i];
    if (ch === '"') {
      if (inQuotes && row[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
const res = await fetch(url);
const text = await res.text();
const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");

let count = 0;
const suspects = [];
for (let i = 1; i < lines.length; i++) {
  const cols = parseCSVRow(lines[i]);
  const deviceType = (cols[0] || "");
  const campus = (cols[1] || "");
  const dept = (cols[3] || "");

  if (!deviceType && !campus && !dept) continue;
  if (deviceType.toLowerCase() === "device type") continue;

  count++;

  const normalized = deviceType.toLowerCase().replace(/\s+/g, " ").trim();
  if (
    /total|subtotal|grand/.test(normalized) ||
    normalized === "" ||
    normalized.includes("device type") ||
    normalized.includes("campus") ||
    normalized.includes("department") ||
    (campus === "" && dept === "")
  ) {
    suspects.push({ row: i + 1, deviceType, campus, dept, raw: lines[i] });
  }
}

console.log("COUNT", count);
console.log("SUSPECTS", suspects.length);
for (const s of suspects.slice(0, 40)) {
  console.log(`row ${s.row}: deviceType='${s.deviceType}' campus='${s.campus}' dept='${s.dept}'`);
}
