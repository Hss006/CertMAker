import React from 'react';
import { Student } from '../types';
import { User, Award } from 'lucide-react';

interface PreviewListProps {
  students: Student[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export const PreviewList: React.FC<PreviewListProps> = ({ students, selectedIndex, onSelect }) => {
  if (students.length === 0) return null;

  return (
    <div className="h-64 border-t border-gray-200 bg-gray-50 flex flex-col">
      <div className="p-3 bg-white border-b border-gray-200 font-semibold text-gray-700 text-sm sticky top-0">
        Loaded Students
      </div>
      <div className="overflow-y-auto flex-1 p-2 space-y-1">
        {students.map((student, index) => (
          <button
            key={index}
            onClick={() => onSelect(index)}
            className={`w-full text-left px-4 py-2 rounded-md text-sm flex items-center justify-between transition-colors ${
              index === selectedIndex
                ? 'bg-navy text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-100'
            }`}
          >
            <div className="flex items-center gap-2">
                <User className="w-4 h-4 opacity-70" />
                <span className="truncate max-w-[150px] font-medium">{student.name}</span>
            </div>
            {student.distinction && (
                <div className="flex items-center gap-1 text-xs opacity-90" title={`Place: ${student.distinction}`}>
                    <Award className="w-3 h-3" />
                    <span>{student.distinction === '1' ? '1st' : student.distinction === '2' ? '2nd' : '3rd'}</span>
                </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
