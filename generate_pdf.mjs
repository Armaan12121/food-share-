import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { marked } from 'marked';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const markdownPath = path.join(__dirname, 'CT2_Project_Report.md');
const pdfPath = path.join(__dirname, 'CT2_Project_Report.pdf');

async function generatePDF() {
  const markdown = fs.readFileSync(markdownPath, 'utf8');
  
  // Convert markdown to HTML
  let htmlContent = marked.parse(markdown);

  // Replace relative image paths with absolute paths for Puppeteer
  htmlContent = htmlContent.replace(/src="screenshots\//g, `src="file:///${__dirname.replace(/\\/g, '/')}/screenshots/`);

  const fullHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 900px;
          margin: 0 auto;
          padding: 40px;
        }
        h1 { color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px; text-align: center; font-size: 2.5em; }
        h2 { color: #1e40af; border-left: 5px solid #1e40af; padding-left: 15px; margin-top: 40px; }
        h3 { color: #1d4ed8; margin-top: 30px; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #e5e7eb; padding: 12px; text-align: left; }
        th { background-color: #f8fafc; font-weight: 600; }
        img { max-width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); margin: 20px 0; border: 1px solid #e5e7eb; }
        hr { border: 0; border-top: 1px solid #e5e7eb; margin: 40px 0; }
        .badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 0.875rem; font-weight: 500; }
        .badge-available { background-color: #dcfce7; color: #166534; }
        @media print {
          body { padding: 0; }
          .page-break { page-break-before: always; }
        }
      </style>
    </head>
    <body>
      ${htmlContent}
    </body>
    </html>
  `;

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setContent(fullHtml, { waitUntil: 'networkidle0' });

  await page.pdf({
    path: pdfPath,
    format: 'A4',
    margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' },
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: '<div style="font-size: 10px; text-align: center; width: 100%; color: #94a3b8;">Page <span class="pageNumber"></span> of <span class="totalPages"></span> | Food Share & Team Management System</div>'
  });

  await browser.close();
  console.log('PDF Report generated successfully at:', pdfPath);
}

generatePDF().catch(err => {
  console.error('Error generating PDF:', err);
  process.exit(1);
});
