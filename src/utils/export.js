export function exportProgressCSV(history, profile, weightLog) {
  let csv = 'FatBurn OS — Progress Report\n';
  csv += `Generated: ${new Date().toLocaleDateString()}\n\n`;

  if (profile.name) csv += `Name: ${profile.name}\n`;
  if (profile.currentWeight) csv += `Current Weight: ${profile.currentWeight} kg\n`;
  if (profile.goalWeight) csv += `Goal Weight: ${profile.goalWeight} kg\n`;
  csv += '\n';

  // Daily history
  csv += 'Date,Rules Completed,Water Glasses\n';
  const sorted = Object.entries(history).sort((a, b) => b[0].localeCompare(a[0]));
  for (const [date, data] of sorted) {
    csv += `${date},${data.rules || 0},${data.water || 0}\n`;
  }

  // Weight log
  if (weightLog && weightLog.length > 0) {
    csv += '\nWeight Log\nDate,Weight (kg)\n';
    for (const entry of weightLog) {
      csv += `${entry.date},${entry.weight}\n`;
    }
  }

  // Download
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `fatburn-report-${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export function exportProgressPDF(history, profile, weightLog) {
  // Using print-friendly HTML approach
  const sorted = Object.entries(history).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 30);

  let html = `
    <html><head><title>FatBurn OS Report</title>
    <style>
      body{font-family:sans-serif;padding:40px;color:#0A0A0A}
      h1{color:#E8380D;font-size:28px;margin-bottom:5px}
      h2{font-size:18px;color:#2C2C2C;margin:20px 0 10px;border-bottom:2px solid #E8380D;padding-bottom:5px}
      table{width:100%;border-collapse:collapse;margin:10px 0}
      th,td{padding:8px 12px;border:1px solid #ddd;text-align:left;font-size:13px}
      th{background:#0A0A0A;color:white}
      .info{font-size:14px;color:#6B6B6B;margin:3px 0}
      .highlight{color:#E8380D;font-weight:bold}
    </style></head><body>
    <h1>🔥 FatBurn OS — Progress Report</h1>
    <p class="info">Generated: ${new Date().toLocaleDateString()}</p>
  `;

  if (profile.name) html += `<p class="info">Name: <span class="highlight">${profile.name}</span></p>`;
  if (profile.currentWeight) html += `<p class="info">Weight: ${profile.currentWeight} kg → Goal: ${profile.goalWeight || '—'} kg</p>`;

  html += `<h2>📊 Daily Progress (Last 30 days)</h2><table><tr><th>Date</th><th>Rules (of 14)</th><th>Water (glasses)</th></tr>`;
  for (const [date, data] of sorted) {
    html += `<tr><td>${date}</td><td>${data.rules || 0}</td><td>${data.water || 0}</td></tr>`;
  }
  html += `</table>`;

  if (weightLog && weightLog.length > 0) {
    html += `<h2>⚖️ Weight Log</h2><table><tr><th>Date</th><th>Weight (kg)</th></tr>`;
    for (const e of weightLog.slice(-30)) {
      html += `<tr><td>${e.date}</td><td>${e.weight}</td></tr>`;
    }
    html += `</table>`;
  }

  html += `</body></html>`;

  const win = window.open('', '_blank');
  win.document.write(html);
  win.document.close();
  setTimeout(() => win.print(), 500);
}
