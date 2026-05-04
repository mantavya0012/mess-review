import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import xlsx from 'xlsx';

const app = express();
app.use(cors());
app.use(express.json());

const dataDir = path.resolve('data');
const excelPath = path.join(dataDir, 'mess-reviews.xlsx');
const HEADERS = ['fullName', 'rollNumber', 'branch', 'year', 'date', 'messType', 'rating', 'review', 'hygieneRating', 'foodQualityRating'];

if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(excelPath)) {
  const ws = xlsx.utils.json_to_sheet([]);
  xlsx.utils.sheet_add_aoa(ws, [HEADERS], { origin: 'A1' });
  const wb = xlsx.utils.book_new();
  xlsx.utils.book_append_sheet(wb, ws, 'Reviews');
  xlsx.writeFile(wb, excelPath);
}

const readRows = () => {
  const wb = xlsx.readFile(excelPath);
  return xlsx.utils.sheet_to_json(wb.Sheets.Reviews, { defval: '' });
};

const writeRows = (rows) => {
  const ws = xlsx.utils.json_to_sheet(rows, { header: HEADERS });
  const wb = xlsx.utils.book_new();
  xlsx.utils.book_append_sheet(wb, ws, 'Reviews');
  xlsx.writeFile(wb, excelPath);
};

app.post('/submit-review', (req, res) => {
  const review = req.body;
  const rows = readRows();
  rows.push(review);
  writeRows(rows);
  res.json({ success: true, message: 'Review saved successfully' });
});

app.get('/reviews', (_req, res) => {
  res.json({ reviews: readRows() });
});

app.get('/download-excel', (_req, res) => {
  res.download(excelPath);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on ${PORT}`));
