const tabs = [
  ['Computing Devices','0'],
  ['Storage Devices','1016225010'],
  ['Networking Equipment','2145514340'],
  ['Input Devices','702434542'],
  ['Output Devices','1440195529'],
  ['Peripheral Devices','218018862'],
  ['Communication Devices','1124120964'],
  ['Other ICT Hardware','1057208702'],
  ['Specialized Devices','1544307167'],
  ['Wearable Devices','1381636888'],
  ['Embedded Systems','1042856241'],
  ['Security Devices','748502813'],
  ['BYOD / Personal','1674181719'],
];

const sheetId = '1D3-mLBlTAmJVOVgjspEY1w5kbVPrerSZALkyPY_C5UQ';

function parseCSVRecords(csvText) {
  const rows = [];
  let row = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];

    if (ch === '"') {
      if (inQuotes && csvText[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (ch === ',' && !inQuotes) {
      row.push(current.trim());
      current = '';
      continue;
    }

    if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && csvText[i + 1] === '\n') i += 1;
      row.push(current.trim());
      rows.push(row);
      row = [];
      current = '';
      continue;
    }

    current += ch;
  }

  row.push(current.trim());
  rows.push(row);

  return rows.filter((r) => r.some((field) => String(field || '').trim() !== ''));
}

function parseRowStatus(cols, tabName) {
  switch (tabName) {
    case 'Computing Devices': return cols[14] || '';
    case 'Storage Devices': return cols[10] || '';
    case 'Networking Equipment': return cols[13] || '';
    case 'Input Devices': return cols[9] || '';
    case 'Output Devices': return cols[11] || '';
    case 'Communication Devices': return cols[11] || '';
    case 'Other ICT Hardware': return cols[11] || '';
    default: return cols[10] || '';
  }
}

function countRows(csvText, tabName) {
  const rows = parseCSVRecords(csvText);
  if (rows.length < 2) return 0;

  const dataRows = rows.slice(1);
  let count = 0;

  for (const cols of dataRows) {
    const deviceType = cols[0] || '';
    if (!deviceType && !cols[1] && !cols[3]) continue;
    if (deviceType.toLowerCase() === 'device type') continue;

    const status = parseRowStatus(cols, tabName);
    if (!String(status || '').trim()) continue;

    count += 1;
  }

  return count;
}

(async () => {
  let total = 0;

  for (const [tabName, gid] of tabs) {
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const text = res.ok ? await res.text() : '';
    const tabCount = text ? countRows(text, tabName) : 0;
    total += tabCount;
    console.log(`${tabName.padEnd(24)} ${tabCount}`);
  }

  console.log('TOTAL', total);
})();
