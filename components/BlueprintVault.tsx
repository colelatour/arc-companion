
import React from 'react';
import { Blueprint } from '../types';

interface BlueprintVaultProps {
  blueprints: Blueprint[];
  onToggle: (id: string) => void;
}

const BlueprintVault: React.FC<BlueprintVaultProps> = ({ blueprints, onToggle }) => {
  const getRarityColor = (rarity: Blueprint['rarity']) => {
    switch (rarity) {
      case 'COMMON': return 'text-white';
      case 'RARE': return 'text-[#00FFFF]';
      case 'ELITE': return 'text-[#FF0000]';
      case 'LEGENDARY': return 'text-[#FFFF00]';
      default: return 'text-white';
    }
  };

  const getRarityBorder = (rarity: Blueprint['rarity']) => {
    switch (rarity) {
      case 'COMMON': return 'border-white';
      case 'RARE': return 'border-[#00FFFF]';
      case 'ELITE': return 'border-[#FF0000]';
      case 'LEGENDARY': return 'border-[#FFFF00]';
      default: return 'border-white';
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-4xl font-black uppercase tracking-tighter italic border-l-8 border-[#00FFFF] pl-6">Technical Vault</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {blueprints.map(b => (
          <div 
            key={b.id}
            onClick={() => onToggle(b.id)}
            className={`p-6 border-2 transition-all cursor-pointer relative overflow-hidden bg-black ${
              b.collected ? 'border-zinc-800 opacity-70' : getRarityBorder(b.rarity)
            } hover:bg-white/5`}
          >
            {/* Status Indicator */}
            <div className={`absolute top-0 right-0 px-3 py-1 text-[10px] mono font-black ${
              b.collected ? 'bg-zinc-800 text-zinc-500' : 'bg-white text-black'
            }`}>
              {b.collected ? 'SECURED' : 'DATA LOST'}
            </div>

            <div className="mb-6">
              <span className={`text-[11px] font-black uppercase tracking-[0.2em] ${getRarityColor(b.rarity)}`}>
                {b.rarity} CLASS
              </span>
              <h3 className={`text-2xl font-black mt-2 uppercase italic ${b.collected ? 'text-white/30' : 'text-white'}`}>
                {b.name}
              </h3>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] text-white/50 uppercase font-black tracking-widest">Required Modules:</p>
              <div className="flex flex-wrap gap-2">
                {b.ingredients.map((ing, idx) => (
                  <span key={idx} className="text-[11px] mono bg-white/5 border border-white/10 px-3 py-1 text-white">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual aesthetic lines */}
            <div className="mt-6 border-t border-white/10 pt-4">
              <div className="h-1 bg-zinc-900 w-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${b.collected ? 'bg-[#00FF00] w-full' : 'bg-white/20 w-1/4 animate-pulse'}`}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlueprintVault;