import fs from 'fs';

// Extracts plain text from a PDF so Google can index it.
// Note: Urdu PDFs made in InPage are often images or use custom fonts,
// so their text may come out garbled - admin can fix/paste text manually.
export async function extractPdfText(filePath) {
  try {
    const { default: pdfParse } = await import('pdf-parse/lib/pdf-parse.js');
    const data = await pdfParse(fs.readFileSync(filePath));
    return (data.text || '').replace(/\n{3,}/g, '\n\n').trim();
  } catch (e) {
    console.warn('PDF text extract failed:', e.message);
    return '';
  }
}
