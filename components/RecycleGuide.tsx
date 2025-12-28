
import React, { useState } from 'react';
import { RECYCLE_GUIDE } from '../constants';

const RecycleGuide: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = RECYCLE_GUIDE.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-l-8 border-[#00FF00] pl-6">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter italic">Recycling Protocol</h2>
          <p className="text-[11px] text-white/40 mono uppercase mt-2 tracking-widest">Speranza Safe-Items Classification Intel</p>
        </div>
        <div className="relative w-full md:w-80">
          <input 
            type="text"
            placeholder="FILTER BY ITEM..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-black border-2 border-white px-5 py-3 text-sm focus:outline-none focus:border-[#00FF00] transition-colors uppercase font-black"
          />
        </div>
      </div>

      <div className="overflow-hidden border-2 border-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-white text-[11px] text-black uppercase tracking-[0.2em] font-black">
            <tr>
              <th className="px-6 py-4">SCAV-TAG</th>
              <th className="px-6 py-4">PROTOCOL</th>
              <th className="px-6 py-4 hidden md:table-cell">APPLICATION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/20 bg-black">
            {filteredItems.map(item => (
              <tr key={item.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-5 font-black text-lg text-white uppercase italic">{item.name}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center space-x-4">
                    <span className={`px-4 py-1 text-[11px] font-black uppercase ${
                      item.safeToRecycle ? 'bg-[#00FF00] text-black' : 'bg-[#FF0000] text-black'
                    }`}>
                      {item.safeToRecycle ? 'PROCEED' : 'HALT'}
                    </span>
                    <span className="text-xs font-bold text-white/60 uppercase">{item.reason}</span>
                  </div>
                </td>
                <td className="px-6 py-5 hidden md:table-cell">
                   <span className="text-xs font-black mono text-white/40 uppercase">{item.craftingUse || 'NONE'}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-8 bg-black border-4 border-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-16 h-16 opacity-10">
          <svg fill="white" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
        </div>
        <h4 className="text-xl font-black text-white uppercase italic mb-3">Surface Standard Operating Procedure</h4>
        <p className="text-sm text-white/70 leading-relaxed font-medium uppercase tracking-tight">
          Warning: ARC frequency detectors are high-value. If found, do not recycle. Secure immediately. High-tier circuitry found in old world remnants is non-negotiable for endgame rig assembly. Waste nothing, but keep what matters.
        </p>
      </div>
    </div>
  );
};

export default RecycleGuide;