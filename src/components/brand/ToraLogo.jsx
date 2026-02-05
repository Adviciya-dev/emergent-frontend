import React from 'react';

const ToraLogo = ({ className = '', size = 'md', showText = false }) => {
  const sizes = {
    sm: { width: 100, height: 'auto' },
    md: { width: 150, height: 'auto' },
    lg: { width: 200, height: 'auto' },
    xl: { width: 280, height: 'auto' },
  };

  const { width } = sizes[size] || sizes.md;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <img
        src="https://customer-assets.emergentagent.com/job_f6756db6-2fbb-4238-a503-7b522adca0b7/artifacts/pddnulci_Tora%20logo%20png.png"
        alt="TORA BULLION"
        style={{ width: `${width}px`, height: 'auto' }}
        className="animate-logo-glow"
      />
    </div>
  );
};

export default ToraLogo;
