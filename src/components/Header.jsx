import React from 'react';
import Icon from './Icon';

const Header = ({ title, role, onLogout, onBack }) => {
  const colors = {
    driver: 'bg-blue-600',
    inspector: 'bg-emerald-600',
    mechanic: 'bg-orange-600'
  };
  return (
    <div className={`${colors[role]} text-white safe-top px-4 pb-4 pt-4 rounded-b-2xl shadow-md z-10 sticky top-0 flex items-center justify-between`}>
      <div className="flex items-center gap-3">
        {onBack && (
          <button onClick={onBack} className="p-1 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
            <Icon name="chevron-left" size={20} />
          </button>
        )}
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-white/80">{role} App</p>
          <h1 className="text-lg font-bold">{title}</h1>
        </div>
      </div>
      <button onClick={onLogout} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
        <Icon name="log-out" size={18} />
      </button>
    </div>
  );
};

export default Header;
