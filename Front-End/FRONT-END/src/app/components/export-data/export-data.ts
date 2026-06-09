import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

interface LedgerRecord {
  date: string;
  description: string;
  type: 'Income' | 'Expense';
  category: string;
  amount: number;
}

@Component({
  selector: 'app-export-data',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './export-data.html'
})
export class ExportDataComponent {
  
  // Dataset to populate the reporting export engines
  reportData: LedgerRecord[] = [
    { date: '2026-05-20', description: 'Monthly Freelance Web Project', type: 'Income', category: 'Development', amount: 350000 },
    { date: '2026-05-21', description: 'Supermarket Grocery Restock', type: 'Expense', category: 'Food', amount: 45000 },
    { date: '2026-05-22', description: 'Internet Fiber Subscription', type: 'Expense', category: 'Utilities', amount: 25000 },
    { date: '2026-05-24', description: 'MTN Mobile Money Cash-In Token', type: 'Income', category: 'Remittance', amount: 60000 }
  ];

  // 📄 1. CSV EXPORT ENGINE
  exportToCSV() {
    const headers = ['Date,Description,Type,Category,Amount(FCFA)\n'];
    const rows = this.reportData.map(r => 
      `"${r.date}","${r.description.replace(/"/g, '""')}","${r.type}","${r.category}",${r.amount}`
    );
    
    const blob = new Blob([headers.concat(rows.join('\n')).join('')], { type: 'text/csv;charset=utf-8;' });
    this.triggerDownload(blob, 'FinTrack_Financial_Report.csv');
  }

  // 📊 2. EXCEL (XLSX) EXPORT ENGINE
  exportToExcel() {
    const flatData = this.reportData.map(r => ({
      'Date': r.date,
      'Description': r.description,
      'Type': r.type,
      'Category': r.category,
      'Amount (FCFA)': r.amount
    }));

    const worksheet = XLSX.utils.json_to_sheet(flatData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Financial Ledger');
    
    // Auto-adjust column widths for a clean look
    const maxProps = [{ wch: 12 }, { wch: 30 }, { wch: 10 }, { wch: 15 }, { wch: 15 }];
    worksheet['!cols'] = maxProps;

    XLSX.writeFile(workbook, 'FinTrack_Full_Ledger.xlsx');
  }

  // 📕 3. PDF EXPORT ENGINE
  exportToPDF() {
    const doc = new jsPDF();
    
    // Document Title Banner Header Styling
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(99, 102, 241); // Primary Indigo Theme Color
    doc.text('FinTrack Pro - Statement Audit Report', 14, 20);
    
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()} | System Scope: Complete Ledger`, 14, 27);

    // Map structural data arrays explicitly for table rendering rows
    const tableBody = this.reportData.map(item => [
      item.date,
      item.description,
      item.type,
      item.category,
      `${item.amount.toLocaleString()} FCFA`
    ]);

    autoTable(doc, {
      startY: 34,
      head: [['Date', 'Description', 'Type', 'Category', 'Amount']],
      body: tableBody,
      headStyles: { fillColor: '#6366f1', fontStyle: 'bold' }, // Corrected property name here
      styles: { fontSize: 9, font: 'Helvetica' },
      columnStyles: { 4: { halign: 'right' } }
    });

    doc.save('FinTrack_Statement_Report.pdf');
  }

  private triggerDownload(blob: Blob, filename: string) {
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}