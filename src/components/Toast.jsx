import React from 'react';
import Icon from './Icon';

const Toast = ({ message, type = 'info', onClose }) => {
  if (!message) return null;
  const bg = type === 'error' ? 'bg-red-600' : type === 'success' ? 'bg-green-600' : 'bg-slate-800';
  return (
    <div className={`absolute top-4 left-4 right-4 z-50 p-4 rounded-xl shadow-lg text-white font-medium text-sm flex items-center justify-between ${bg} animate-[bounce_1s_infinite] md:animate-none`}>
      <span>{message}</span>
      <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
        <Icon name="x" size={18} />
      </button>
    </div>
  );
};

export default Toast;
