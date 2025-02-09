import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import { Loader2, Sheet, SheetIcon } from 'lucide-react';
import { Button } from '../ui/button';

const ExcelDownload = ({
  sheets = [],
  filename = 'download.xlsx',
  styling = {
    headers: {
      backgroundColor: '#2d3748',
      color: '#ffffff',
      bold: true
    },
    cells: {
      even: { backgroundColor: '#f7fafc' },
      odd: { backgroundColor: '#edf2f7' }
    }
  }
}:any) => {
  const [isDownloading, setIsDownloading] = useState(false);
  // Check if there's any data to download
  const hasData = sheets.some((sheet: { data: string | any[]; }) => sheet.data && sheet.data.length > 0);

  const downloadExcel = async () => {
    if (!hasData) return;
    setIsDownloading(true);
    
    try {
      // Wrap the Excel generation in a Promise and setTimeout
      // to ensure the loading state is visible
      await new Promise((resolve) => setTimeout(resolve, 100));
      
      const workbook = XLSX.utils.book_new();

      sheets.forEach((sheet: { columns: any[]; data: any[]; styles: { headers: any; cells: any; }; name: string | undefined; }) => {
        // Create header row
        const headerRow = sheet.columns.map(col => 
          typeof col === 'string' ? col : col.header || col.field
        );

        // Create data rows
        const dataRows = sheet.data.map(row =>
          sheet.columns.map(col => {
            const field = typeof col === 'string' ? col : col.field;
            return row[field];
          })
        );

        // Combine headers and data
        const sheetData = [headerRow, ...dataRows];

        // Create worksheet
        const worksheet = XLSX.utils.aoa_to_sheet(sheetData);

        // Apply styling
        const defaultStyle = {
          font: { bold: true },
          fill: { 
            fgColor: { rgb: styling.headers.backgroundColor.replace('#', '') }
          },
          alignment: { horizontal: 'center' }
        };
        
        if (!worksheet['!ref']) {
          console.error('Worksheet is empty or invalid. Ensure data is provided.');
          return;
        }
        // Apply header styles
        const headerRange = XLSX.utils.decode_range(worksheet['!ref']);
        for (let C = headerRange.s.c; C <= headerRange.e.c; ++C) {
          const address = XLSX.utils.encode_cell({ r: 0, c: C });
          worksheet[address].s = { ...defaultStyle, ...sheet.styles?.headers };
        }

        // Apply alternating row styles
        for (let R = 1; R <= headerRange.e.r; ++R) {
          const rowStyle = R % 2 === 0 ? styling.cells.even : styling.cells.odd;
          for (let C = headerRange.s.c; C <= headerRange.e.c; ++C) {
            const address = XLSX.utils.encode_cell({ r: R, c: C });
            if (worksheet[address]) {
              worksheet[address].s = { ...rowStyle, ...sheet.styles?.cells };
            }
          }
        }

        // Add worksheet to workbook
        const sheetName = sheet.name || `Sheet`;
        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
      });

      // Generate and download file
      XLSX.writeFile(workbook, filename);
    } catch (error) {
      console.error('Error generating Excel file:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Button
      onClick={downloadExcel}
      disabled={isDownloading || !hasData}
     
    >
      {isDownloading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Download Excel</span>
        </>
      ) : (
        <>
        
        <SheetIcon className="h-4 w-4 mr-2"/>
        <span>Download Excel</span>
        </>
      )}
    </Button>
  );
};

export default ExcelDownload;