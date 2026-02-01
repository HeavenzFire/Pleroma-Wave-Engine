
import React from 'react';

interface Props {
  isActive: boolean;
}

export const DimensionalGate: React.FC<Props> = ({ isActive }) => {
  return (
    <div className={`fixed inset-0 z-0 flex items-center justify-center pointer-events-none dimensional-gate-container ${isActive ? 'active' : ''}`}>
      <div className="gate-core"></div>
      <div className="gate-ring ring-1"></div>
      <div className="gate-ring ring-2"></div>
      <div className="gate-ring ring-3"></div>
      <div className="gate-particles">
        {[...Array(50)].map((_, i) => (
          <div key={i} className="particle" style={{ '--i': i } as React.CSSProperties}></div>
        ))}
      </div>
    </div>
  );
};
