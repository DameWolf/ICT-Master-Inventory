import { SHEET_TABS, parseSheetCSV } from "../src/hooks/useSheetInventory.js";

const sid = "1D3-mLBlTAmJVOVgjspEY1w5kbVPrerSZALkyPY_C5UQ";
let all = [];
let id = 1;

for (const t of SHEET_TABS) {
  const url = `https://docs.google.com/spreadsheets/d/${sid}/export?format=csv&gid=${t.gid}`;
  const res = await fetch(url);
  if (!res.ok) {
    console.log("TAB_FAIL", t.name, t.gid, res.status);
    continue;
  }
  const txt = await res.text();
  const items = parseSheetCSV(txt, t.name, id);
  id += items.length;
  all = all.concat(items);
}

const by = (arr, keyFn) => arr.reduce((acc, x) => {
  const k = keyFn(x) || "Unknown";
  acc[k] = (acc[k] || 0) + 1;
  return acc;
}, {});

const status = Object.entries(by(all, (x) => x.status)).sort((a, b) => b[1] - a[1]);
const campus = Object.entries(by(all, (x) => x.campus)).sort((a, b) => b[1] - a[1]);
const category = Object.entries(by(all, (x) => x.category || x.tabCategory)).sort((a, b) => b[1] - a[1]);

console.log(JSON.stringify({ total: all.length, status, campus, category }, null, 2));
