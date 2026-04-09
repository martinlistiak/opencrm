import Papa from 'papaparse';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Candidate } from '../types/candidate';

// Available fields for export
export const candidateExportFields = [
  { key: 'first_name', label: 'First Name' },
  { key: 'last_name', label: 'Last Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'linkedin_url', label: 'LinkedIn URL' },
  { key: 'current_title', label: 'Current Title' },
  { key: 'skills', label: 'Skills' },
  { key: 'seniority', label: 'Seniority' },
  { key: 'availability', label: 'Availability' },
  { key: 'salary_expectation', label: 'Salary Expectation' },
  { key: 'salary_currency', label: 'Currency' },
  { key: 'source', label: 'Source' },
  { key: 'notes', label: 'Notes' },
  { key: 'created_at', label: 'Created At' },
] as const;

export type ExportFieldKey = typeof candidateExportFields[number]['key'];

// Format a candidate field value for export
function formatCandidateValue(candidate: Candidate, key: ExportFieldKey): string {
  const value = candidate[key as keyof Candidate];
  
  if (value === null || value === undefined) {
    return '';
  }
  
  if (key === 'skills' && Array.isArray(value)) {
    return value.join(', ');
  }
  
  if (key === 'salary_expectation' && typeof value === 'number') {
    return value.toString();
  }
  
  if (key === 'created_at' && typeof value === 'string') {
    return new Date(value).toLocaleDateString();
  }
  
  if (key === 'availability' && typeof value === 'string') {
    return value.replace(/_/g, ' ');
  }
  
  return String(value);
}

// Export candidates to CSV
export function exportCandidatesToCsv(
  candidates: Candidate[],
  selectedFields: ExportFieldKey[],
  filename: string = 'candidates.csv'
): void {
  const headers = selectedFields.map(
    (key) => candidateExportFields.find((f) => f.key === key)?.label || key
  );
  
  const rows = candidates.map((candidate) =>
    selectedFields.map((key) => formatCandidateValue(candidate, key))
  );
  
  const csv = Papa.unparse({
    fields: headers,
    data: rows,
  });
  
  downloadFile(csv, filename, 'text/csv;charset=utf-8;');
}

// Export single candidate to PDF
export function exportCandidateToPdf(
  candidate: Candidate,
  selectedFields: ExportFieldKey[],
  filename?: string
): void {
  const doc = new jsPDF();
  
  // Title
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(`${candidate.first_name} ${candidate.last_name}`, 14, 22);
  
  // Subtitle
  if (candidate.current_title) {
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100);
    doc.text(candidate.current_title, 14, 30);
  }
  
  // Reset color
  doc.setTextColor(0);
  
  // Candidate details table
  const tableData = selectedFields
    .filter((key) => key !== 'first_name' && key !== 'last_name')
    .map((key) => {
      const label = candidateExportFields.find((f) => f.key === key)?.label || key;
      const value = formatCandidateValue(candidate, key);
      return [label, value || '-'];
    });
  
  autoTable(doc, {
    startY: candidate.current_title ? 38 : 30,
    head: [['Field', 'Value']],
    body: tableData,
    theme: 'striped',
    headStyles: {
      fillColor: [59, 130, 246],
      textColor: 255,
      fontStyle: 'bold',
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 50 },
      1: { cellWidth: 'auto' },
    },
    margin: { left: 14, right: 14 },
  });
  
  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(10);
    doc.setTextColor(150);
    doc.text(
      `Generated on ${new Date().toLocaleDateString()} - Page ${i} of ${pageCount}`,
      doc.internal.pageSize.getWidth() / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }
  
  const pdfFilename = filename || `candidate-${candidate.first_name}-${candidate.last_name}.pdf`;
  doc.save(pdfFilename);
}

// Export multiple candidates to PDF
export function exportCandidatesToPdf(
  candidates: Candidate[],
  selectedFields: ExportFieldKey[],
  filename: string = 'candidates.pdf'
): void {
  const doc = new jsPDF('landscape');
  
  // Title
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Candidates Export', 14, 22);
  
  // Date
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100);
  doc.text(`Generated on ${new Date().toLocaleDateString()}`, 14, 30);
  doc.setTextColor(0);
  
  // Table headers and data
  const headers = selectedFields.map(
    (key) => candidateExportFields.find((f) => f.key === key)?.label || key
  );
  
  const rows = candidates.map((candidate) =>
    selectedFields.map((key) => formatCandidateValue(candidate, key))
  );
  
  autoTable(doc, {
    startY: 38,
    head: [headers],
    body: rows,
    theme: 'striped',
    headStyles: {
      fillColor: [59, 130, 246],
      textColor: 255,
      fontStyle: 'bold',
      fontSize: 8,
    },
    bodyStyles: {
      fontSize: 7,
    },
    margin: { left: 14, right: 14 },
  });
  
  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      `Page ${i} of ${pageCount}`,
      doc.internal.pageSize.getWidth() / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }
  
  doc.save(filename);
}

// Helper function to trigger file download
function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
