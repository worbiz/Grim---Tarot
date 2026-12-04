import jsPDF from 'jspdf';
import { DrawnCard } from '../types/tarot';

export interface PDFExportData {
  spreadName: string;
  question?: string;
  timestamp?: number;
  drawnCards: DrawnCard[];
  summaryText: string;
  userNotes?: string;
  dominantElement?: string;
  harmonyScore?: number;
  aiAnalysis?: string | null;
}

/**
 * Normalizes Unicode glyphs that are unsupported by jsPDF's built-in WinAnsi fonts
 * while preserving German umlauts and standard Latin-1 characters.
 */
function sanitizeForPdf(input: string): string {
  return input
    .replace(/↷/g, '(Umgekehrt)')
    .replace(/✦/g, '*')
    .replace(/•/g, '-')
    .replace(/⇄/g, '<->')
    .replace(/→/g, '->')
    .replace(/←/g, '<-')
    .replace(/⚡/g, '!')
    .replace(/✕/g, 'x')
    .replace(/[▲▼△▽]/g, '*')
    .replace(/[„“”]/g, '"')
    .replace(/[‚‘’]/g, "'")
    .replace(/—/g, '-')
    .replace(/–/g, '-');
}

export function exportTarotReadingToPDF(data: PDFExportData): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  const bottomLimit = pageHeight - 16;
  let y = margin;

  const drawHeaderFooter = () => {
    doc.setDrawColor(197, 160, 89);
    doc.setLineWidth(0.5);
    doc.line(margin, 10, pageWidth - margin, 10);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(140, 140, 140);
    doc.text('GrimTarot - Aleister Crowley Thoth Orakel (100% Offline Export)', margin, pageHeight - 8);

    const pageStr = `Seite ${doc.getNumberOfPages()}`;
    doc.text(pageStr, pageWidth - margin - doc.getTextWidth(pageStr), pageHeight - 8);
  };

  const checkAddPage = (requiredHeight: number) => {
    if (y + requiredHeight > bottomLimit) {
      doc.addPage();
      y = margin;
      drawHeaderFooter();
    }
  };

  // Header Background
  doc.setFillColor(18, 18, 20);
  doc.rect(margin, y, contentWidth, 28, 'F');
  doc.setDrawColor(197, 160, 89);
  doc.setLineWidth(0.8);
  doc.rect(margin, y, contentWidth, 28, 'D');

  // Title inside box ('times' is jsPDF's valid built-in serif font)
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(244, 244, 245);
  doc.text('GrimTarot', margin + 6, y + 11);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(197, 160, 89);
  doc.text('ALEISTER CROWLEY THOTH ORAKEL', margin + 6, y + 18);

  const dateObj = new Date(data.timestamp || Date.now());
  const dateStr = dateObj.toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(180, 180, 180);
  const dateLabel = `Datum: ${dateStr}`;
  doc.text(dateLabel, pageWidth - margin - 6 - doc.getTextWidth(dateLabel), y + 11);

  if (data.dominantElement || data.harmonyScore !== undefined) {
    const metaParts: string[] = [];
    if (data.dominantElement) metaParts.push(`Dominanz: ${sanitizeForPdf(data.dominantElement)}`);
    if (data.harmonyScore !== undefined) metaParts.push(`Harmonie: ${data.harmonyScore}%`);
    const metaStr = metaParts.join(' | ');
    doc.text(metaStr, pageWidth - margin - 6 - doc.getTextWidth(metaStr), y + 18);
  }

  y += 34;

  // Reading Title & Question
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(10, 10, 11);
  const spreadTitleLines = doc.splitTextToSize(`Legung: ${sanitizeForPdf(data.spreadName)}`, contentWidth);
  doc.text(spreadTitleLines, margin, y);
  y += spreadTitleLines.length * 6;

  if (data.question) {
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    const qLines = doc.splitTextToSize(`Frage: "${sanitizeForPdf(data.question)}"`, contentWidth);
    doc.text(qLines, margin, y);
    y += qLines.length * 5 + 2;
  } else {
    y += 2;
  }

  // Divider
  doc.setDrawColor(220, 220, 220);
  doc.setLineWidth(0.3);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  // Cards Table Header
  checkAddPage(20);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(197, 160, 89);
  doc.text('GEZOGENE KARTEN UND POSITIONEN', margin, y);
  y += 6;

  // Column x offsets & widths
  const colPosX = margin + 3;
  const colTitleX = margin + 15;
  const colTitleW = 52;
  const colCardX = margin + 70;
  const colCardW = 58;
  const colElemX = margin + 131;
  const colElemW = contentWidth - 133;

  doc.setFillColor(240, 240, 242);
  doc.rect(margin, y, contentWidth, 7, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(60, 60, 60);
  doc.text('Pos.', colPosX, y + 5);
  doc.text('Position & Bedeutung', colTitleX, y + 5);
  doc.text('Karte & Thoth-Titel', colCardX, y + 5);
  doc.text('Element / Astrologie', colElemX, y + 5);
  y += 8;

  // Table Rows with dynamic wrapping & height calculation
  data.drawnCards.forEach((drawn, index) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    const posLines = doc.splitTextToSize(sanitizeForPdf(drawn.positionTitle), colTitleW);

    const revLabel = drawn.isReversed ? ' (Umgekehrt)' : '';
    const cardNameText = sanitizeForPdf(`${drawn.card.nameGerman}${revLabel}`);
    const cardLines = doc.splitTextToSize(cardNameText, colCardW);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.5);
    const thothLines = drawn.card.thothTitle
      ? doc.splitTextToSize(sanitizeForPdf(drawn.card.thothTitle), colCardW)
      : [];

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const elemLines = doc.splitTextToSize(
      sanitizeForPdf(`${drawn.card.element} | ${drawn.card.astrology}`),
      colElemW
    );

    const cardBlockHeight = cardLines.length * 4 + thothLines.length * 3.5;
    const rowHeight = Math.max(10, posLines.length * 4 + 2, cardBlockHeight + 2, elemLines.length * 4 + 2);

    checkAddPage(rowHeight + 2);

    if (index % 2 === 1) {
      doc.setFillColor(248, 248, 250);
      doc.rect(margin, y - 1, contentWidth, rowHeight, 'F');
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(197, 160, 89);
    doc.text(`#${drawn.positionIndex + 1}`, colPosX, y + 4);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(30, 30, 30);
    doc.text(posLines, colTitleX, y + 4);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(10, 10, 11);
    doc.text(cardLines, colCardX, y + 4);

    if (thothLines.length > 0) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 100, 100);
      doc.text(thothLines, colCardX, y + 4 + cardLines.length * 4);
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(50, 50, 50);
    doc.text(elemLines, colElemX, y + 4);

    y += rowHeight;
  });

  y += 4;

  // Divider
  checkAddPage(10);
  doc.setDrawColor(220, 220, 220);
  doc.setLineWidth(0.3);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  // Synthesis Section
  checkAddPage(20);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(197, 160, 89);
  doc.text('SYNTHESE & ORAKEL-DEUTUNG', margin, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(40, 40, 40);

  const summaryLines = doc.splitTextToSize(sanitizeForPdf(data.summaryText), contentWidth - 4);
  summaryLines.forEach((line: string) => {
    checkAddPage(6);
    doc.text(line, margin + 2, y);
    y += 5;
  });

  y += 4;

  // AI Reflection if present
  if (data.aiAnalysis) {
    checkAddPage(20);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(197, 160, 89);
    doc.text('KI-TIEFENREFLEXION', margin, y);
    y += 5;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(50, 50, 50);

    const aiLines = doc.splitTextToSize(sanitizeForPdf(data.aiAnalysis), contentWidth - 4);
    aiLines.forEach((line: string) => {
      checkAddPage(5);
      doc.text(line, margin + 2, y);
      y += 4.5;
    });

    y += 4;
  }

  // Personal Notes if present (check full box height before rendering)
  if (data.userNotes && data.userNotes.trim().length > 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    const notesLines = doc.splitTextToSize(`Notizen:\n${sanitizeForPdf(data.userNotes)}`, contentWidth - 8);
    const lineH = 4.5;
    const maxSingleBoxLines = Math.floor((bottomLimit - margin - 10) / lineH);

    if (notesLines.length <= maxSingleBoxLines) {
      const boxHeight = notesLines.length * lineH + 8;
      checkAddPage(boxHeight + 4);

      doc.setFillColor(245, 245, 248);
      doc.rect(margin, y, contentWidth, boxHeight, 'F');
      doc.setDrawColor(197, 160, 89);
      doc.setLineWidth(0.4);
      doc.rect(margin, y, contentWidth, boxHeight, 'D');

      doc.setTextColor(30, 30, 30);
      let noteY = y + 5;
      notesLines.forEach((line: string) => {
        doc.text(line, margin + 4, noteY);
        noteY += lineH;
      });
    } else {
      checkAddPage(14);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(197, 160, 89);
      doc.text('PERSÖNLICHE NOTIZEN', margin, y);
      y += 5;
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(30, 30, 30);
      notesLines.forEach((line: string) => {
        checkAddPage(lineH + 2);
        doc.text(line, margin + 2, y);
        y += lineH;
      });
    }
  }

  // Draw header/footer on page 1
  doc.setPage(1);
  drawHeaderFooter();

  // Save PDF file locally
  const sanitizedSpread = data.spreadName.replace(/[^a-zA-Z0-9]/g, '_');
  const dateStamp = `${dateObj.getFullYear()}${String(dateObj.getMonth() + 1).padStart(2, '0')}${String(dateObj.getDate()).padStart(2, '0')}_${String(dateObj.getHours()).padStart(2, '0')}${String(dateObj.getMinutes()).padStart(2, '0')}`;
  const filename = `GrimTarot_${sanitizedSpread}_${dateStamp}.pdf`;
  doc.save(filename);
}
