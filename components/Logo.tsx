
import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "h-16" }) => {
  return (
    <svg 
      viewBox="0 0 500 500" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Background matches #FDFCF0 */}
      <rect width="500" height="500" fill="#FDFCF0" />
      
      {/* Vertical Red Bar */}
      <rect x="50" y="37" width="73" height="321" fill="#F24423" />
      
      {/* Horizontal Red Bar */}
      <rect x="123" y="295" width="354" height="63" fill="#F24423" />
      
      {/* "DJ" Text */}
      <text 
        x="160" 
        y="258" 
        fill="#333333" 
        style={{ font: 'bold 240px sans-serif', letterSpacing: '-15px' }}
      >
        DJ
      </text>
      
      {/* Vertical Text: "International Academic Platform" */}
      <text 
        transform="translate(100, 345) rotate(-90)" 
        fill="#333333" 
        style={{ font: 'bold 24px sans-serif', letterSpacing: '1px' }}
      >
        International Academic Platform
      </text>
      
      {/* Horizontal Text: "Research • IPR • Books • Publications" */}
      <text 
        x="125" 
        y="335" 
        fill="#FDFCF0" 
        style={{ font: 'bold 22px sans-serif' }}
      >
        Research • IPR • Books • Publications
      </text>
      
      {/* "ACADEME" Text */}
      <text 
        x="50" 
        y="475" 
        fill="#333333" 
        style={{ font: 'bold 125px sans-serif', letterSpacing: '-2px' }}
      >
        ACADEME
      </text>
    </svg>
  );
};

export default Logo;
