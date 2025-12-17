import React from 'react';
import { DistinctionType } from '../types';

interface BadgeProps {
  type: string;
}

export const Badge: React.FC<BadgeProps> = ({ type }) => {
  if (!type) return null;

  let color = 'bg-yellow-500';
  let borderColor = 'border-yellow-600';
  let number = '';
  let suffix = '';
  
  switch (type) {
    case DistinctionType.First:
      color = 'bg-[#D4AF37]'; // Gold
      borderColor = 'border-[#B59428]';
      number = '1';
      suffix = 'er';
      break;
    case DistinctionType.Second:
      color = 'bg-gray-300'; // Silver
      borderColor = 'border-gray-400';
      number = '2';
      suffix = 'do';
      break;
    case DistinctionType.Third:
      color = 'bg-[#CD7F32]'; // Bronze
      borderColor = 'border-[#8B4513]';
      number = '3';
      suffix = 'er';
      break;
    default:
      return null;
  }

  // Fishtail clip path for ribbons
  const ribbonStyle = { clipPath: 'polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)' };

  return (
    <div className="relative flex flex-col items-center justify-center w-32 h-32">
      {/* Ribbon Tails */}
      <div 
        className={`absolute -bottom-4 left-2 transform rotate-12 w-8 h-14 ${color} brightness-75 shadow-sm`}
        style={ribbonStyle}
      ></div>
      <div 
        className={`absolute -bottom-4 right-2 transform -rotate-12 w-8 h-14 ${color} brightness-75 shadow-sm`}
        style={ribbonStyle}
      ></div>
      
      {/* Seal Body */}
      <div className={`relative w-28 h-28 rounded-full ${color} flex items-center justify-center border-4 border-dashed ${borderColor} shadow-lg z-10`}>
        <div className={`w-24 h-24 rounded-full border-2 ${borderColor} flex flex-col items-center justify-center text-center`}>
            
            {/* Text Content */}
            <div className="flex flex-col items-center justify-center text-white drop-shadow-md">
                <div className="font-header font-bold leading-none">
                    <span className="text-5xl">{number}</span>
                    <span className="text-3xl">.</span>
                    <sup className="text-2xl uppercase" style={{ top: '-0.4em' }}>{suffix}</sup>
                </div>
                <span className="text-xl font-header font-bold uppercase tracking-widest mt-1">
                    Lugar
                </span>
            </div>

        </div>
      </div>
    </div>
  );
};