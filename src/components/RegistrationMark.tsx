import React from 'react';

interface RegistrationMarkProps {
  size?: number;
  className?: string;
  showColorRings?: boolean;
}

export const RegistrationMark: React.FC<RegistrationMarkProps> = ({
  size = 28,
  className = '',
  showColorRings = false
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block select-none ${className}`}
      aria-hidden="true"
    >
      {/* Outer crosshairs */}
      <line x1="16" y1="0" x2="16" y2="32" stroke="#1A1A1A" strokeWidth="1" />
      <line x1="0" y1="16" x2="32" y2="16" stroke="#1A1A1A" strokeWidth="1" />

      {/* Target concentric circles */}
      <circle cx="16" cy="16" r="10" stroke="#1A1A1A" strokeWidth="1" fill="none" />
      <circle cx="16" cy="16" r="6" stroke="#1A1A1A" strokeWidth="1" fill="none" />
      
      {/* Precision quadrants */}
      <path d="M16 6 A10 10 0 0 1 26 16 L16 16 Z" fill="#1A1A1A" />
      <path d="M16 26 A10 10 0 0 1 6 16 L16 16 Z" fill="#1A1A1A" />

      {showColorRings && (
        <>
          <circle cx="16" cy="16" r="12" stroke="#00AEEF" strokeWidth="0.75" strokeDasharray="2 2" fill="none" />
          <circle cx="16" cy="16" r="14" stroke="#EC008C" strokeWidth="0.75" strokeDasharray="2 2" fill="none" />
        </>
      )}
    </svg>
  );
};
