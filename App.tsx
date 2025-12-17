import React, { useState, useRef, useEffect } from 'react';
import { Certificate } from './components/Certificate';
import { Controls } from './components/Controls';
import { PreviewList } from './components/PreviewList';
import { GlobalSettings, Student } from './types';
import { parseCSV, generateZip } from './utils/fileHelpers';
import { Layout, Loader2 } from 'lucide-react';

const INITIAL_SETTINGS: GlobalSettings = {
  courseName: 'AWS Academy Cloud Foundations',
  dateOfIssue: 'Diciembre 2025',
  signatory1Name: 'Naul Carreño',
  signatory1Title: 'Director de High School',
  signatory2Name: 'Hugo Salazar',
  signatory2Title: 'AWS Academy Program Director',
  logoTop: '',
  logoBottom: ''
};

export default function App() {
  const [settings, setSettings] = useState<GlobalSettings>(INITIAL_SETTINGS);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudentIndex, setSelectedStudentIndex] = useState<number>(-1);
  
  // Manual Override State
  const [manualName, setManualName] = useState<string>('QUEZADA LIZÁRRAGA MARCO CÉSAR');
  const [manualDistinction, setManualDistinction] = useState<string>('1');

  const [isProcessing, setIsProcessing] = useState(false);
  const [scale, setScale] = useState(0.5); // Preview scale

  const previewContainerRef = useRef<HTMLDivElement>(null);

  // Resize observer to auto-scale preview
  useEffect(() => {
    const handleResize = () => {
        if (previewContainerRef.current) {
            const containerWidth = previewContainerRef.current.offsetWidth;
            const certWidth = 1123; // from Certificate.tsx
            const padding = 40;
            // Calculate scale to fit width, max 1.0
            const newScale = Math.min((containerWidth - padding) / certWidth, 1.0);
            setScale(newScale > 0.1 ? newScale : 0.5);
        }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'logoTop' | 'logoBottom') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSettings(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const parsedStudents = await parseCSV(file);
        setStudents(parsedStudents);
        if (parsedStudents.length > 0) {
            setSelectedStudentIndex(0);
        }
      } catch (error) {
        console.error("CSV Parse Error", error);
        alert("Failed to parse CSV. Please ensure headers are 'Student Name' and 'Distinction'.");
      }
    }
  };

  const handleDownloadAll = async () => {
    if (students.length === 0) return;
    setIsProcessing(true);
    
    // Use requestAnimationFrame to ensure the hidden print container is rendered
    requestAnimationFrame(async () => {
        // Double frame wait to be safe
        requestAnimationFrame(async () => {
            const printContainer = document.getElementById('print-container');
            if (printContainer) {
                const nodes = printContainer.querySelectorAll('.certificate-node');
                await generateZip(students, nodes);
            }
            setIsProcessing(false);
        });
    });
  };

  // Determine currently displayed data
  const currentData = selectedStudentIndex >= 0 && students.length > 0
    ? {
        ...settings,
        studentName: students[selectedStudentIndex].name,
        distinction: students[selectedStudentIndex].distinction
      }
    : {
        ...settings,
        studentName: manualName,
        distinction: manualDistinction
      };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-100 font-sans">
      
      {/* Processing Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex flex-col items-center justify-center text-white">
            <Loader2 className="w-12 h-12 animate-spin mb-4" />
            <h3 className="text-xl font-bold">Generating Certificates...</h3>
            <p className="mt-2 text-gray-200">Processing {students.length} files. Please wait.</p>
        </div>
      )}

      {/* Left Column: Controls */}
      <div className="w-[400px] flex flex-col h-full bg-white z-20 shadow-xl">
        <div className="flex-1 overflow-hidden flex flex-col">
            <Controls
                settings={settings}
                onSettingsChange={handleSettingsChange}
                onLogoChange={handleLogoChange}
                onFileChange={handleFileChange}
                manualName={manualName}
                onManualNameChange={setManualName}
                manualDistinction={manualDistinction}
                onManualDistinctionChange={setManualDistinction}
                isProcessing={isProcessing}
                onDownloadAll={handleDownloadAll}
                hasStudents={students.length > 0}
                totalStudents={students.length}
            />
            {/* Student List Preview */}
            <PreviewList
                students={students}
                selectedIndex={selectedStudentIndex}
                onSelect={(idx) => {
                    setSelectedStudentIndex(idx);
                }}
            />
        </div>
      </div>

      {/* Right Column: Live Preview */}
      <div className="flex-1 bg-gray-200 relative flex flex-col">
        <div className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow text-sm font-medium text-gray-600 flex items-center gap-2">
            <Layout className="w-4 h-4" /> Live Preview
        </div>

        <div 
            ref={previewContainerRef}
            className="flex-1 flex items-center justify-center p-10 overflow-hidden relative"
        >
            <div className="certificate-shadow transition-transform duration-300 ease-out will-change-transform">
                <Certificate data={currentData} scale={scale} />
            </div>
        </div>
        
        <div className="bg-white border-t p-2 text-center text-xs text-gray-400">
            Preview scaled to {Math.round(scale * 100)}%
        </div>
      </div>

      {/* Hidden Render Container for Batch Processing */}
      <div id="print-container">
        {students.map((student, idx) => (
            <div key={student.id} className="certificate-node">
                <Certificate 
                    data={{
                        ...settings,
                        studentName: student.name,
                        distinction: student.distinction
                    }} 
                />
            </div>
        ))}
      </div>
    </div>
  );
}