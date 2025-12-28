
import React, { useState } from 'react';
import { getRaiderProfile } from '../services/geminiService';
import { RaiderProfile } from '../types';

const RaidersBar: React.FC = () => {
  const [search, setSearch] = useState('');
  const [raider, setRaider] = useState<RaiderProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;

    setLoading(true);
    setError('');
    try {
      const profile = await getRaiderProfile(search);
      setRaider(profile);
    } catch (err) {
      setError('Signal Terminal Error: Triangulation Failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
      <div className="border-l-8 border-white pl-6">
        <h2 className="text-4xl font-black uppercase tracking-tighter italic">Network Sweep</h2>
        <p className="text-[11px] text-white/40 mono uppercase mt-2 tracking-widest">Scanning local surface frequency for identified Raiders</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-4">
        <input 
          type="text"
          placeholder="Identification Code / Callsign..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-black border-4 border-white px-6 py-4 text-lg focus:outline-none focus:border-[#FFFF00] transition-colors uppercase font-black placeholder:text-white/20 text-white"
        />
        <button 
          type="submit"
          disabled={loading}
          className="bg-white text-black px-10 py-4 font-black uppercase text-sm hover:bg-[#FFFF00] transition-all disabled:opacity-30 border-2 border-white"
        >
          {loading ? 'PULSING...' : 'TRANSMIT'}
        </button>
      </form>

      {loading && (
        <div className="py-24 flex flex-col items-center justify-center space-y-6">
          <div className="w-16 h-16 border-4 border-white/10 border-t-white animate-spin"></div>
          <p className="text-[11px] mono text-white animate-pulse tracking-[0.4em]">SYNCING BIOMETRICS...</p>
        </div>
      )}

      {error && (
        <div className="p-6 bg-[#FF0000] text-black text-lg font-black uppercase text-center border-4 border-white italic">
          {error}
        </div>
      )}

      {raider && !loading && (
        <div className="bg-black border-4 border-white p-8 relative overflow-hidden animate-in zoom-in-95 duration-300">
          <div className="absolute top-0 left-0 w-full h-1 bg-white/20 animate-[scan_3s_linear_infinite]"></div>
          
          <div className="flex flex-col md:flex-row gap-10">
            <div className="w-full md:w-1/3 aspect-square bg-zinc-900 border-2 border-white flex items-center justify-center relative group">
               <img 
                 src={`https://picsum.photos/seed/${raider.name}/400/400`} 
                 alt="Raider Portrait" 
                 className="grayscale contrast-150 brightness-75 object-cover w-full h-full group-hover:brightness-100 transition-all"
               />
               <div className="absolute inset-0 bg-white/5 pointer-events-none"></div>
            </div>
            
            <div className="flex-1 space-y-6">
              <div>
                <span className="text-[12px] mono text-[#FFFF00] font-black tracking-[0.3em] uppercase">{raider.rank}</span>
                <h3 className="text-5xl font-black italic tracking-tighter uppercase text-white mt-1">{raider.name}</h3>
              </div>
              
              <div className="p-4 bg-white/5 border-l-4 border-[#00FFFF]">
                <p className="text-white text-md leading-relaxed font-bold italic">
                  "{raider.bio}"
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                <div>
                  <h4 className="text-[11px] font-black text-white/50 uppercase tracking-widest mb-3 border-b border-white/20 pb-1">Rig Specifications</h4>
                  <ul className="space-y-2">
                    {raider.equipment.map((item, idx) => (
                      <li key={idx} className="text-xs text-white font-bold flex items-center">
                        <span className="w-2 h-2 bg-white mr-3"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-[11px] font-black text-white/50 uppercase tracking-widest mb-3 border-b border-white/20 pb-1">Telemetry Origin</h4>
                  <p className="text-sm font-black text-[#00FF00] mono uppercase tracking-tighter">{raider.lastSeen}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(600px); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default RaidersBar;