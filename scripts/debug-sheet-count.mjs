import { SHEET_TABS, parseSheetCSV } from "../src/hooks/useSheetInventory.js";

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
  const rows = parseSheetCSV(text, tab.name, 1);
  total += rows.length;
  console.log(`${tab.name}: ${rows.length}`);
}

console.log(`TOTAL: ${total}`);