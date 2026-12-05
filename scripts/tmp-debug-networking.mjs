const sheetId = "1D3-mLBlTAmJVOVgjspEY1w5kbVPrerSZALkyPY_C5UQ";
const gid = "2145514340";

function parseCSVRow(row) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < row.length; i++) {
    const ch = row[i];
    if (ch === '"') {
      if (inQuotes && row[i + 1] === '"') { current += '"'; i++; }
      else { inQuotes = !inQuotes; }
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
const text = await (await fetch(url)).text();
const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");

const rows = [];
for (let i = 1; i < lines.length; i++) {
  const cols = parseCSVRow(lines[i]);
  const deviceType = cols[0] || "";
  const campus = cols[1] || "";
  const dept = cols[3] || "";
  if (!deviceType && !campus && !dept) continue;
  if (deviceType.toLowerCase() === "device type") continue;
  rows.push({ row: i + 1, deviceType, campus, dept, brand: cols[7] || "", model: cols[8] || "", assetTag: cols[11] || "", status: cols[13] || "" });
}

console.log("rows", rows.length);
const byAsset = new Map();
for (const r of rows) {
  const k = (r.assetTag || "").trim();
  if (!k) continue;
  if (!byAsset.has(k)) byAsset.set(k, []);
  byAsset.get(k).push(r);
}
const dups = [...byAsset.entries()].filter(([,arr]) => arr.length > 1);
console.log("non-empty asset tags", byAsset.size);
console.log("duplicate asset tags", dups.length);
for (const [k, arr] of dups.slice(0, 20)) {
  console.log(`dup ${k}: ${arr.map(a=>a.row).join(",")}`);
}
const emptyAsset = rows.filter(r => !(r.assetTag || "").trim());
console.log("empty asset rows", emptyAsset.length);
for (const r of emptyAsset.slice(0, 20)) {
  console.log(`empty asset row ${r.row}: ${r.deviceType} | ${r.campus} | ${r.dept} | ${r.brand} ${r.model} | ${r.status}`);
}
