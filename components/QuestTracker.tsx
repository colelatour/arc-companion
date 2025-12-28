
import React from 'react';
import { Quest } from '../types';

interface QuestTrackerProps {
  quests: Quest[];
  onToggle: (id: string) => void;
}

const QuestTracker: React.FC<QuestTrackerProps> = ({ quests, onToggle }) => {
  const categories = ['MAIN', 'SIDE', 'EVENT'];

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-4xl font-black uppercase tracking-tighter italic border-l-8 border-[#00FF00] pl-6">Mission Log</h2>

      <div className="space-y-8">
        {categories.map(cat => {
          const catQuests = quests.filter(q => q.category === cat);
          if (catQuests.length === 0) return null;

          return (
            <div key={cat} className="space-y-4">
              <h3 className="text-[11px] font-black text-white/40 tracking-[0.4em] uppercase border-b border-white/20 pb-2">{cat} DEPLOYMENTS</h3>
              {catQuests.map(q => (
                <div 
                  key={q.id} 
                  onClick={() => onToggle(q.id)}
                  className={`group relative p-6 border-2 transition-all cursor-pointer bg-black ${
                    q.status === 'COMPLETED' 
                      ? 'border-[#00FF00]/50 opacity-60' 
                      : 'border-white hover:border-[#FFFF00]'
                  }`}
                >
                  <div className="flex items-start">
                    <div className={`mt-1 mr-6 w-6 h-6 border-2 flex items-center justify-center transition-all ${
                      q.status === 'COMPLETED' ? 'bg-[#00FF00] border-[#00FF00]' : 'border-white'
                    }`}>
                      {q.status === 'COMPLETED' && (
                        <svg className="w-4 h-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={5} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <h4 className={`text-xl font-black uppercase transition-all ${q.status === 'COMPLETED' ? 'text-white/30 italic' : 'text-white'}`}>
                          {q.title}
                        </h4>
                        {q.reward && <span className={`text-[11px] mono font-bold uppercase ${q.status === 'COMPLETED' ? 'text-white/20' : 'text-[#FFFF00]'}`}>+ {q.reward}</span>}
                      </div>
                      <p className={`text-sm mt-2 leading-relaxed font-medium ${q.status === 'COMPLETED' ? 'text-white/20' : 'text-white/70'}`}>
                        {q.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuestTracker;