import React from 'react';
import { Upload, FileText, Settings, User, Image as ImageIcon } from 'lucide-react';
import { GlobalSettings, DistinctionType } from '../types';

interface ControlsProps {
  settings: GlobalSettings;
  onSettingsChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onLogoChange: (e: React.ChangeEvent<HTMLInputElement>, field: 'logoTop' | 'logoBottom') => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  manualName: string;
  onManualNameChange: (val: string) => void;
  manualDistinction: string;
  onManualDistinctionChange: (val: string) => void;
  isProcessing: boolean;
  onDownloadAll: () => void;
  hasStudents: boolean;
  totalStudents: number;
}

export const Controls: React.FC<ControlsProps> = ({
  settings,
  onSettingsChange,
  onLogoChange,
  onFileChange,
  manualName,
  onManualNameChange,
  manualDistinction,
  onManualDistinctionChange,
  isProcessing,
  onDownloadAll,
  hasStudents,
  totalStudents
}) => {
  return (
    <div className="h-full overflow-y-auto p-6 bg-white shadow-xl border-r border-gray-200">
      <h2 className="text-2xl font-bold text-navy mb-6 flex items-center gap-2">
        <Settings className="w-6 h-6" /> Configuration
      </h2>

      {/* Graphics Settings */}
      <section className="mb-8 space-y-4">
        <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 flex items-center gap-2">
            <ImageIcon className="w-5 h-5" /> Graphics
        </h3>
        
        <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Institute Logo (Top)</label>
            <input
                type="file"
                accept="image/*"
                onChange={(e) => onLogoChange(e, 'logoTop')}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-navy/10 file:text-navy hover:file:bg-navy/20"
            />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Member Logo (Bottom Left)</label>
            <input
                type="file"
                accept="image/*"
                onChange={(e) => onLogoChange(e, 'logoBottom')}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-navy/10 file:text-navy hover:file:bg-navy/20"
            />
        </div>
      </section>

      {/* Global Settings */}
      <section className="mb-8 space-y-4">
        <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Global Details</h3>
        
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">Course Name</label>
          <input
            type="text"
            name="courseName"
            value={settings.courseName}
            onChange={onSettingsChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-navy focus:border-transparent outline-none transition"
            placeholder="e.g. AWS Academy Cloud Foundations"
          />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Date of Issue</label>
            <input
                type="text"
                name="dateOfIssue"
                value={settings.dateOfIssue}
                onChange={onSettingsChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-navy focus:border-transparent outline-none transition"
                placeholder="e.g. Diciembre 2025"
            />
        </div>

        <div className="grid grid-cols-1 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Signatory 1 Name</label>
                <input
                    type="text"
                    name="signatory1Name"
                    value={settings.signatory1Name}
                    onChange={onSettingsChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-navy focus:border-transparent outline-none transition"
                />
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Signatory 1 Title</label>
                <input
                    type="text"
                    name="signatory1Title"
                    value={settings.signatory1Title}
                    onChange={onSettingsChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-navy focus:border-transparent outline-none transition"
                />
            </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Signatory 2 Name</label>
                <input
                    type="text"
                    name="signatory2Name"
                    value={settings.signatory2Name}
                    onChange={onSettingsChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-navy focus:border-transparent outline-none transition"
                />
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Signatory 2 Title</label>
                <input
                    type="text"
                    name="signatory2Title"
                    value={settings.signatory2Title}
                    onChange={onSettingsChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-navy focus:border-transparent outline-none transition"
                />
            </div>
        </div>
      </section>

      {/* CSV Upload */}
      <section className="mb-8">
        <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">Student Data</h3>
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors relative">
            <input
                type="file"
                accept=".csv"
                onChange={onFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600 font-medium">Click or Drag CSV here</p>
            <p className="text-xs text-gray-400 mt-1">Columns: "Student Name", "Distinction" (1, 2, 3)</p>
        </div>
        
        {hasStudents && (
             <div className="mt-2 text-sm text-green-600 font-medium flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Loaded {totalStudents} students
             </div>
        )}
      </section>

      {/* Manual Override */}
      <section className="mb-8 space-y-4">
        <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 flex items-center gap-2">
            <User className="w-5 h-5" /> Manual Override
        </h3>
        <p className="text-xs text-gray-500">Use this to test styling or if you don't have a CSV.</p>
        
        <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Student Name</label>
            <input
                type="text"
                value={manualName}
                onChange={(e) => onManualNameChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-navy focus:border-transparent outline-none transition"
                placeholder="John Doe"
            />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Distinction</label>
            <select
                value={manualDistinction}
                onChange={(e) => onManualDistinctionChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-navy focus:border-transparent outline-none transition"
            >
                <option value={DistinctionType.None}>None</option>
                <option value={DistinctionType.First}>1st Place (Gold)</option>
                <option value={DistinctionType.Second}>2nd Place (Silver)</option>
                <option value={DistinctionType.Third}>3rd Place (Bronze)</option>
            </select>
        </div>
      </section>

      {/* Actions */}
      <section className="pt-4 border-t">
        <button
            onClick={onDownloadAll}
            disabled={!hasStudents || isProcessing}
            className={`w-full py-4 rounded-lg font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] ${
                !hasStudents || isProcessing 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-navy text-white hover:bg-[#003366]'
            }`}
        >
            {isProcessing ? (
                <>Processing...</>
            ) : (
                <>Download All Certificates ({totalStudents})</>
            )}
        </button>
      </section>
    </div>
  );
};