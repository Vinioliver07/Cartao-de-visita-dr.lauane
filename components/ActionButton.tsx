import React from 'react';
import { ActionButtonProps } from '../types';

const ActionButton: React.FC<ActionButtonProps> = ({ icon: Icon, label, href, delay }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col items-center justify-center p-4 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl hover:bg-gold-500/20 hover:border-gold-500/50 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="p-3 rounded-full bg-white/5 group-hover:bg-gold-500 group-hover:text-black text-gold-500 transition-colors duration-300 mb-2">
        <Icon size={24} strokeWidth={1.5} />
      </div>
      <span className="text-sm font-medium text-white/90 group-hover:text-white text-center">
        {label}
      </span>
    </a>
  );
};

export default ActionButton;