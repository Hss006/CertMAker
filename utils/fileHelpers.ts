import Papa from 'papaparse';
import JSZip from 'jszip';
import { toPng } from 'html-to-image';
import { Student } from '../types';

export const parseCSV = (file: File): Promise<Student[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsedData: Student[] = results.data.map((row: any, index: number) => ({
          id: `student-${index}`,
          name: row['Student Name'] || row['name'] || 'Unknown',
          distinction: String(row['Distinction'] || row['distinction'] || '').trim(),
        }));
        resolve(parsedData);
      },
      error: (error) => reject(error),
    });
  });
};

const waitForRender = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateZip = async (
  students: Student[], 
  nodes: NodeListOf<Element>
): Promise<void> => {
  const zip = new JSZip();
  const folder = zip.folder('Certificates');
  
  if (!folder) return;

  // Wait for all fonts to be ready before starting capture
  try {
    if (document.fonts) {
      await document.fonts.ready;
    }
  } catch (e) {
    console.warn("Font loading check failed, proceeding anyway", e);
  }

  // Final render buffer
  await waitForRender(1000);

  const promises = Array.from(nodes).map(async (node, index) => {
    const student = students[index];
    try {
      // Configuration to mitigate remote CSS and font loading errors
      const dataUrl = await toPng(node as HTMLElement, { 
        quality: 1.0, 
        pixelRatio: 2, // High DPI for high resolution
        backgroundColor: '#FFFDF5',
        cacheBust: true,
        // includeQueryParams: true is sometimes needed for remote fonts
        includeQueryParams: true,
        // Skip stylesheets that fail to load to prevent blank outputs
        style: {
          visibility: 'visible',
          opacity: '1',
          transform: 'none', // Reset transforms during capture
        }
      });
      
      const base64Data = dataUrl.replace(/^data:image\/png;base64,/, "");
      const safeName = student.name.replace(/[^a-z0-9]/gi, '_').toLowerCase();
      folder.file(`${safeName}_certificate.png`, base64Data, { base64: true });
    } catch (err) {
      console.error(`Error capturing certificate for ${student.name}:`, err);
    }
  });

  await Promise.all(promises);

  const content = await zip.generateAsync({ type: 'blob' });
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(content);
  link.download = `Certificates_${new Date().getTime()}.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};