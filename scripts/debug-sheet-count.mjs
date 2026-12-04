const SHEET_TABS = [
  { name: "Computing Devices", gid: "0" },
  { name: "Storage Devices", gid: "1016225010" },
  { name: "Networking Equipment", gid: "2145514340" },
  { name: "Input Devices", gid: "702434542" },
  { name: "Output Devices", gid: "1440195529" },
  { name: "Peripheral Devices", gid: "218018862" },
  { name: "Communication Devices", gid: "1124120964" },
  { name: "Other ICT Hardware", gid: "1057208702" },
  { name: "Specialized Devices", gid: "1544307167" },
  { name: "Wearable Devices", gid: "1381636888" },
  { name: "Embedded Systems", gid: "1042856241" },
  { name: "Security Devices", gid: "748502813" },
  { name: "BYOD / Personal", gid: "1674181719" },
];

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

function countRows(csvText) {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim() !== "");
  if (lines.length < 2) return { count: 0, suspects: [] };

  const dataRows = lines.slice(1);
  let count = 0;
  const suspects = [];

  for (let i = 0; i < dataRows.length; i++) {
    const cols = parseCSVRow(dataRows[i]);
    const deviceType = (cols[0] || "").trim();
    const campus = (cols[1] || "").trim();
    const dept = (cols[3] || "").trim();

    if (!deviceType && !campus && !dept) continue;
    if (deviceType.toLowerCase() === "device type") continue;

    count += 1;

    if (/^total$/i.test(deviceType) || /^grand\s*total$/i.test(deviceType) || /^subtotal$/i.test(deviceType)) {
      suspects.push({ row: i + 2, deviceType, campus, dept, raw: dataRows[i] });
    }
  }

  return { count, suspects };
}

const sheetId = "1D3-mLBlTAmJVOVgjspEY1w5kbVPrerSZALkyPY_C5UQ";
let total = 0;

for (const tab of SHEET_TABS) {
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${tab.gid}`;
  const res = await fetch(url);
  if (!res.ok) {
    console.log(`${tab.name}: ERROR ${res.status}`);
    continue;
  }

  const text = await res.text();
  const { count, suspects } = countRows(text);
  total += count;
  console.log(`${tab.name}: ${count}`);
  if (suspects.length) {
    for (const s of suspects.slice(0, 3)) {
      console.log(`  suspect row ${s.row}: ${s.deviceType}`);
    }
  }
}

console.log(`TOTAL: ${total}`);