import { useEffect, useState } from 'react';

interface JanamLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function JanamLogo({ size = 'md', className = '' }: JanamLogoProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const sizeClasses = {
    sm: 'text-4xl',
    md: 'text-6xl',
    lg: 'text-8xl',
    xl: 'text-9xl',
  };

  const bindiSizes = {
    sm: 'w-2 h-2 top-0 right-2',
    md: 'w-3 h-3 top-1 right-3',
    lg: 'w-4 h-4 top-2 right-4',
    xl: 'w-5 h-5 top-3 right-5',
  };

  return (
    <div className={`relative inline-block ${isVisible ? 'fade-in' : 'opacity-0'} ${className}`}>
      <div className="float-animation">
        <div className="relative inline-block">
          {/* Main Hindi Text */}
          <div
            className={`font-bold text-white ${sizeClasses[size]}`}
            style={{
              fontFamily: "'Noto Sans Devanagari', 'Hind', sans-serif",
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
              letterSpacing: '0.05em',
            }}
          >
            जनम
          </div>
          
          {/* Red Bindi */}
          <div
            className={`absolute rounded-full bindi-pulse ${bindiSizes[size]}`}
            style={{
              backgroundColor: 'oklch(var(--bindi-red))',
            }}
          />
        </div>
      </div>
    </div>
  );
}

