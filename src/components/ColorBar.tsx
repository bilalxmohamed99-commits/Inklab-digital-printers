import React from 'react';

interface ColorBarProps {
  className?: string;
  variant?: 'blocks' | 'rule' | 'densitometer';
}

export const ColorBar: React.FC<ColorBarProps> = ({
  className = '',
  variant = 'rule'
}) => {
  if (variant === 'rule') {
    return (
      <div className={`flex h-[3px] w-full overflow-hidden ${className}`} aria-hidden="true">
        <div className="flex-1 bg-[#00AEEF]" /> {/* Process Cyan */}
        <div className="flex-1 bg-[#EC008C]" /> {/* Process Magenta */}
        <div className="flex-1 bg-[#FFF200]" /> {/* Process Yellow */}
        <div className="flex-1 bg-[#1A1A1A]" /> {/* Rich Black */}
      </div>
    );
  }

  if (variant === 'blocks') {
    return (
      <div className={`flex items-center gap-1 font-mono text-[10px] ${className}`} aria-hidden="true">
        <div className="flex items-center gap-0.5">
          <span className="inline-block w-3.5 h-3.5 bg-[#00AEEF] border border-[#1A1A1A]/20"></span>
          <span className="text-[#1A1A1A]/70 text-[9px]">C</span>
        </div>
        <div className="flex items-center gap-0.5">
          <span className="inline-block w-3.5 h-3.5 bg-[#EC008C] border border-[#1A1A1A]/20"></span>
          <span className="text-[#1A1A1A]/70 text-[9px]">M</span>
        </div>
        <div className="flex items-center gap-0.5">
          <span className="inline-block w-3.5 h-3.5 bg-[#FFF200] border border-[#1A1A1A]/20"></span>
          <span className="text-[#1A1A1A]/70 text-[9px]">Y</span>
        </div>
        <div className="flex items-center gap-0.5">
          <span className="inline-block w-3.5 h-3.5 bg-[#1A1A1A] border border-[#1A1A1A]/20"></span>
          <span className="text-[#1A1A1A]/70 text-[9px]">K</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-1 border border-[#B8B2A7] p-1 bg-[#F7F4EE] ${className}`} aria-hidden="true">
      <div className="w-4 h-4 bg-[#00AEEF]" title="Cyan 100%" />
      <div className="w-4 h-4 bg-[#00AEEF]/50 border border-dashed border-[#B8B2A7]" title="Cyan 50%" />
      <div className="w-4 h-4 bg-[#EC008C]" title="Magenta 100%" />
      <div className="w-4 h-4 bg-[#EC008C]/50 border border-dashed border-[#B8B2A7]" title="Magenta 50%" />
      <div className="w-4 h-4 bg-[#FFF200]" title="Yellow 100%" />
      <div className="w-4 h-4 bg-[#FFF200]/50 border border-dashed border-[#B8B2A7]" title="Yellow 50%" />
      <div className="w-4 h-4 bg-[#1A1A1A]" title="Rich Black 100%" />
      <div className="w-4 h-4 bg-[#1A1A1A]/40 border border-dashed border-[#B8B2A7]" title="Black 40%" />
    </div>
  );
};
