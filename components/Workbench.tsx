
import React from 'react';
import { Blueprint } from '../types';

interface WorkbenchProps {
  blueprints: Blueprint[];
}

const Workbench: React.FC<WorkbenchProps> = ({ blueprints }) => {
  const pendingBlueprints = blueprints.filter(b => !b.collected);
  
  // Aggregate materials
  const materialNeeds: { [key: string]: number } = {};
  pendingBlueprints.forEach(b => {
    b.ingredients.forEach(ing => {
      // Basic parsing of "Item xAmount"
      const match = ing.match(/(.+) x(\d+)/);
      if (match) {
        const name = match[1].trim();
        const count = parseInt(match[2], 10);
        materialNeeds[name] = (materialNeeds[name] || 0) + count;
      } else {
        materialNeeds[ing] = (materialNeeds[ing] || 0) + 1;
      }
    });
  });

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-4xl font-black uppercase tracking-tighter italic border-l-8 border-[#FFFF00] pl-6">Fabrication Lab</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-[11px] font-black text-white/40 tracking-[0.4em] mb-4 uppercase border-b border-white/20 pb-2">Resource Acquisition List</h3>
          {Object.keys(materialNeeds).length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(materialNeeds).map(([name, count]) => (
                <div key={name} className="flex justify-between items-center p-5 bg-black border-2 border-white hover:border-[#00FFFF] transition-colors">
                  <span className="text-lg font-black text-white uppercase italic">{name}</span>
                  <span className="text-xl mono text-[#FFFF00] font-black tracking-tighter">x{count}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center border-2 border-dashed border-white/20">
              <p className="text-white/40 text-sm font-black uppercase tracking-[0.2em]">Operational Status: All Hardware Assembled.</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <h3 className="text-[11px] font-black text-white/40 tracking-[0.4em] mb-4 uppercase border-b border-white/20 pb-2">Live Assemblies</h3>
          <div className="space-y-4">
            {pendingBlueprints.map(b => (
              <div key={b.id} className="p-5 border-2 border-white bg-white/5 relative">
                <div className="absolute top-0 right-0 w-1 h-full bg-[#FFFF00]"></div>
                <span className="block font-black text-lg text-white uppercase italic tracking-tighter">{b.name}</span>
                <span className="text-[10px] mono text-[#FFFF00] font-bold uppercase mt-2 block tracking-widest">Awaiting Parts</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Workbench;