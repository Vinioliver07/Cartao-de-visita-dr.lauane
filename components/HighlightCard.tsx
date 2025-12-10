import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HighlightCardProps } from '../types';

const HighlightCard: React.FC<HighlightCardProps> = ({ title, subtitle, imageUrl, actionText, actionHref }) => {
  return (
    <div className="w-full mt-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:shadow-gold-500/10 transition-all duration-500 group">
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute bottom-4 left-4 z-20">
          <span className="px-2 py-1 text-xs font-bold bg-gold-500 text-black rounded mb-2 inline-block">
            DESTAQUE
          </span>
          <h3 className="text-white font-bold text-lg leading-tight">{title}</h3>
        </div>
      </div>
      
      <div className="p-4 flex items-center justify-between">
        <p className="text-gray-300 text-sm">{subtitle}</p>
        <a 
          href={actionHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-gold-500 text-sm font-semibold group-hover:text-white transition-colors"
        >
          {actionText} <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
};

export default HighlightCard;