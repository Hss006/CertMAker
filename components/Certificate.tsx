import React, { forwardRef } from 'react';
import { CertificateData } from '../types';
import { Badge } from './Badge';

interface CertificateProps {
  data: CertificateData;
  scale?: number;
}

export const Certificate = forwardRef<HTMLDivElement, CertificateProps>(({ data, scale = 1 }, ref) => {
  // Logic to shrink name if it's too long
  const getNameFontSize = (name: string) => {
    if (name.length > 40) return 'text-2xl';
    if (name.length > 30) return 'text-3xl';
    if (name.length > 20) return 'text-4xl';
    return 'text-5xl';
  };

  const nameFontSize = getNameFontSize(data.studentName || "");

  return (
    <div 
      ref={ref}
      className="bg-cream relative overflow-hidden flex flex-col items-center text-center shadow-lg"
      style={{
        width: '1123px', 
        height: '794px',
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        flexShrink: 0
      }}
    >
      {/* Complex Border System - Absolute Overlay */}
      <div className="absolute inset-0 p-6 pointer-events-none z-10">
        {/* Outer Navy Border */}
        <div className="w-full h-full border-[10px] border-navy relative">
          
          {/* Inner Content Area Wrapper for Green Border */}
          <div className="absolute inset-2 border-[3px] border-forest flex flex-col">
            
            {/* Corner Decorations */}
            <div className="absolute -top-1 -left-1 w-16 h-16 pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path d="M0,0 L100,0 L80,20 L20,20 L20,80 L0,100 Z" fill="#001F3F" />
                    <path d="M10,10 L90,10 L75,25 L25,25 L25,75 L10,90 Z" fill="#2E7D32" className="opacity-80"/>
                </svg>
            </div>
             <div className="absolute -top-1 -right-1 w-16 h-16 pointer-events-none rotate-90">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path d="M0,0 L100,0 L80,20 L20,20 L20,80 L0,100 Z" fill="#001F3F" />
                    <path d="M10,10 L90,10 L75,25 L25,25 L25,75 L10,90 Z" fill="#2E7D32" className="opacity-80"/>
                </svg>
            </div>
             <div className="absolute -bottom-1 -right-1 w-16 h-16 pointer-events-none rotate-180">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path d="M0,0 L100,0 L80,20 L20,20 L20,80 L0,100 Z" fill="#001F3F" />
                    <path d="M10,10 L90,10 L75,25 L25,25 L25,75 L10,90 Z" fill="#2E7D32" className="opacity-80"/>
                </svg>
            </div>
             <div className="absolute -bottom-1 -left-1 w-16 h-16 pointer-events-none -rotate-90">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path d="M0,0 L100,0 L80,20 L20,20 L20,80 L0,100 Z" fill="#001F3F" />
                    <path d="M10,10 L90,10 L75,25 L25,25 L25,75 L10,90 Z" fill="#2E7D32" className="opacity-80"/>
                </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="w-full h-full pt-12 pb-20 px-24 flex flex-col z-0 relative">
        
        {/* Top Logo - Fixed Height */}
        <div className="h-44 flex items-center justify-center shrink-0">
            {data.logoTop ? (
                <img 
                    src={data.logoTop} 
                    alt="Institute Logo" 
                    className="h-full object-contain mix-blend-multiply"
                />
            ) : (
                <div className="h-full w-48"></div>
            )}
        </div>

        {/* Central Text Section - Flex grow to fill remaining space */}
        <div className="flex flex-col items-center justify-center flex-1">
            <h1 className="text-gold font-header text-5xl font-bold mb-6 tracking-wide drop-shadow-sm">
                CERTIFICADO DE FINALIZACIÓN
            </h1>
            
            <p className="font-serif text-xl text-gray-800 italic mb-4">
                Este certificado se otorga a
            </p>
            
            <div className="w-full flex justify-center mb-6">
              <h2 className={`${nameFontSize} text-navy font-serif font-bold uppercase tracking-wide border-b-2 border-gray-200 pb-2 px-12 inline-block max-w-[90%] leading-tight`}>
                  {data.studentName || "NOMBRE DEL ESTUDIANTE"}
              </h2>
            </div>
            
            <p className="font-serif text-xl text-gray-700 max-w-4xl leading-relaxed px-10 mb-6">
                por haber completado satisfactoriamente el curso <span className="font-bold text-navy">{data.courseName}</span> impartido a través de AWS Academy en Instituto Chapultepec Norte.
            </p>

            <div className="max-w-3xl text-center">
                <p className="font-serif text-lg text-gray-600 italic">
                    Este logro refleja compromiso, dedicación; así como el desarrollo de habilidades fundamentales en computación en la nube.
                </p>
            </div>
        </div>

        {/* Footer Section - Contains Logos, Signatures and Date */}
        <div className="shrink-0 flex flex-col justify-end relative">
            
            <div className="grid grid-cols-12 items-end w-full">
                {/* Bottom Left: AWS Logo */}
                <div className="col-span-3 flex items-end h-24">
                     {data.logoBottom ? (
                        <img 
                            src={data.logoBottom} 
                            alt="Member Logo" 
                            className="h-20 object-contain mix-blend-multiply" 
                        />
                    ) : (
                        <div className="h-20 w-32"></div>
                    )}
                </div>

                {/* Center: Signatures */}
                <div className="col-span-6 flex justify-center space-x-12">
                    <div className="flex flex-col items-center">
                        <div className="w-48 border-b border-gray-400 mb-2"></div>
                        <p className="font-serif font-bold text-navy text-lg">{data.signatory1Name}</p>
                        <p className="font-sans text-xs text-gray-500 uppercase tracking-wider">{data.signatory1Title}</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="w-48 border-b border-gray-400 mb-2"></div>
                        <p className="font-serif font-bold text-navy text-lg">{data.signatory2Name}</p>
                        <p className="font-sans text-xs text-gray-500 uppercase tracking-wider">{data.signatory2Title}</p>
                    </div>
                </div>

                {/* Empty Col */}
                <div className="col-span-3"></div>
            </div>

            {/* Date Footer - Placed with enough margin to stay clear of border */}
            <div className="text-center mt-8">
                <p className="font-serif text-sm text-gray-500">Fecha de emisión: {data.dateOfIssue}</p>
            </div>
        </div>

        {/* Absolute Overlay Badge - Positioned significantly more left and up to fill empty space */}
        {data.distinction && (
          <div className="absolute bottom-32 right-24 z-20 pointer-events-none">
            <Badge type={data.distinction} />
          </div>
        )}
      </div>
    </div>
  );
});

Certificate.displayName = 'Certificate';