import React from 'react';
import { Search, Radio, Bell } from 'lucide-react';

interface TopBarProps {
  title: string;
  badge?: string;
}

export const TopBar: React.FC<TopBarProps> = ({ title, badge }) => {
  return (
    <header className="flex justify-between items-center w-full mb-10 pb-4 border-b border-neutral-200/50">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-headline font-bold text-[#1a1c1c] tracking-tight uppercase">{title}</h2>
        {badge && (
          <span className="px-2 py-0.5 bg-[#ffdad6] text-[#93000a] text-[10px] font-bold rounded-full uppercase">
            {badge}
          </span>
        )}
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
          <input 
            className="pl-10 pr-4 py-2 bg-[#f3f3f3] border-none rounded-md text-sm w-64 focus:ring-1 focus:ring-[#0d631b]" 
            placeholder="Search parameters..." 
            type="text"
          />
        </div>
        
        <div className="flex items-center gap-4">
          <button className="p-2 text-neutral-500 hover:bg-neutral-200/50 rounded-full transition-colors relative">
            <Radio className="w-5 h-5" />
          </button>
          <button className="p-2 text-neutral-500 hover:bg-neutral-200/50 rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#ba1a1a] rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
};
