
import React, { useState, useEffect } from 'react';
import { AppTab, Quest, Blueprint, Project } from './types';
import { INITIAL_QUESTS, INITIAL_BLUEPRINTS, INITIAL_PROJECTS } from './constants';
import QuestTracker from './components/QuestTracker';
import BlueprintVault from './components/BlueprintVault';
import RecycleGuide from './components/RecycleGuide';
import RaidersBar from './components/RaidersBar';
import Workbench from './components/Workbench';
import ImageCarousel from './components/ImageCarousel';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [quests, setQuests] = useState<Quest[]>(() => {
    const saved = localStorage.getItem('arc_quests');
    return saved ? JSON.parse(saved) : INITIAL_QUESTS;
  });
  const [blueprints, setBlueprints] = useState<Blueprint[]>(() => {
    const saved = localStorage.getItem('arc_blueprints');
    return saved ? JSON.parse(saved) : INITIAL_BLUEPRINTS;
  });
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('arc_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  useEffect(() => {
    localStorage.setItem('arc_quests', JSON.stringify(quests));
  }, [quests]);

  useEffect(() => {
    localStorage.setItem('arc_blueprints', JSON.stringify(blueprints));
  }, [blueprints]);

  useEffect(() => {
    localStorage.setItem('arc_projects', JSON.stringify(projects));
  }, [projects]);

  const toggleQuest = (id: string) => {
    setQuests(prev => prev.map(q => q.id === id ? { ...q, status: q.status === 'ACTIVE' ? 'COMPLETED' : 'ACTIVE' } : q));
  };

  const toggleBlueprint = (id: string) => {
    setBlueprints(prev => prev.map(b => b.id === id ? { ...b, collected: !b.collected } : b));
  };

  const toggleProject = (id: string) => {
    setProjects(prev => prev.map(e => e.id === id ? { 
      ...e, 
      status: e.status === 'AVAILABLE' ? 'COMPLETED' : 'AVAILABLE',
      progress: e.status === 'AVAILABLE' ? 100 : 0 
    } : e));
  };

  const NavItem: React.FC<{ tab: AppTab; label: string }> = ({ tab, label }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`px-5 py-4 text-[10px] md:text-xs uppercase tracking-widest font-black transition-all border-b-4 ${
        activeTab === tab 
          ? 'text-white border-white bg-white/10' 
          : 'text-zinc-500 border-transparent hover:text-white'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col max-w-6xl mx-auto border-x border-white/10 bg-black">
      {/* Header */}
      <header className="pt-10 pb-6 px-8 flex flex-col md:flex-row justify-between items-end border-b-2 border-white">
        <div className="mb-4 md:mb-0">
          <h1 className="text-6xl font-black tracking-tighter text-white italic leading-none">ARC COMPANION</h1>
          <p className="text-[10px] mono text-white/50 uppercase tracking-[0.4em] mt-3">
            System Overload // Combat Support Interface // v0.5.3
          </p>
        </div>
        {/* Header Right Content Removed */}
      </header>

      {/* Navigation */}
      <nav className="flex overflow-x-auto whitespace-nowrap scrollbar-hide border-b border-white/20 sticky top-0 bg-black z-30">
        <NavItem tab={AppTab.HOME} label="Home" />
        <NavItem tab={AppTab.QUESTS} label="Quests" />
        <NavItem tab={AppTab.BLUEPRINTS} label="Blueprints" />
        <NavItem tab={AppTab.WORKBENCHES} label="Workbenches" />
        <NavItem tab={AppTab.PROJECTS} label="Projects" />
        <NavItem tab={AppTab.SAFE_ITEMS} label="Safe Items" />
        <NavItem tab={AppTab.RAIDER_SEARCH} label="Raider Search" />
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {activeTab === AppTab.HOME && (
          <div className="space-y-12 animate-in fade-in duration-500">
            {/* Tactical Progress Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Quests Summary */}
              <div className="bg-black border-2 border-white p-5 relative overflow-hidden">
                <p className="text-[11px] font-black text-white/50 uppercase tracking-widest mb-1">Quest Data</p>
                <p className="text-3xl font-black mono text-[#00FF00]">
                  {quests.filter(q => q.status === 'COMPLETED').length}/{quests.length}
                </p>
                <div className="mt-4 h-2 bg-zinc-900 w-full border border-white/20">
                  <div className="h-full bg-[#00FF00]" style={{ width: `${(quests.filter(q => q.status === 'COMPLETED').length / quests.length) * 100}%` }}></div>
                </div>
              </div>

              {/* Blueprints Summary */}
              <div className="bg-black border-2 border-white p-5 relative overflow-hidden">
                <p className="text-[11px] font-black text-white/50 uppercase tracking-widest mb-1">Blueprint Intel</p>
                <p className="text-3xl font-black mono text-[#00FFFF]">
                  {blueprints.filter(b => b.collected).length}/{blueprints.length}
                </p>
                <div className="mt-4 h-2 bg-zinc-900 w-full border border-white/20">
                  <div className="h-full bg-[#00FFFF]" style={{ width: `${(blueprints.filter(b => b.collected).length / blueprints.length) * 100}%` }}></div>
                </div>
              </div>

              {/* Workbenches Summary */}
              <div className="bg-black border-2 border-white p-5 relative overflow-hidden">
                <p className="text-[11px] font-black text-white/50 uppercase tracking-widest mb-1">Tech Readiness</p>
                <p className="text-3xl font-black mono text-[#FFFF00]">
                  {blueprints.filter(b => b.collected).length}/{blueprints.length}
                </p>
                <div className="mt-4 h-2 bg-zinc-900 w-full border border-white/20">
                  <div className="h-full bg-[#FFFF00]" style={{ width: `${(blueprints.filter(b => b.collected).length / blueprints.length) * 100}%` }}></div>
                </div>
              </div>

              {/* Projects Summary */}
              <div className="bg-black border-2 border-white p-5 relative overflow-hidden">
                <p className="text-[11px] font-black text-white/50 uppercase tracking-widest mb-1">Project Status</p>
                <p className="text-3xl font-black mono text-[#FF0000]">
                  {projects.filter(e => e.status === 'COMPLETED').length}/{projects.length}
                </p>
                <div className="mt-4 h-2 bg-zinc-900 w-full border border-white/20">
                  <div className="h-full bg-[#FF0000]" style={{ width: `${(projects.filter(e => e.status === 'COMPLETED').length / projects.length) * 100}%` }}></div>
                </div>
              </div>
            </div>

            {/* Tactical Intel Section (Twitter & Carousel) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
              {/* Twitter Feed */}
              <div className="bg-black border-2 border-white h-[550px] overflow-hidden flex flex-col">
                <div className="px-5 py-3 border-b-2 border-white bg-white text-black flex justify-between items-center">
                  <span className="text-[11px] font-black uppercase tracking-widest">Global Broadcast // Live Feed</span>
                  <div className="w-2 h-2 bg-[#FF0000] rounded-full animate-pulse"></div>
                </div>
                <div className="flex-1 overflow-y-auto scrollbar-hide p-2 bg-[#0c0c0d]">
                  <a 
                    className="twitter-timeline" 
                    data-theme="dark" 
                    data-chrome="noheader nofooter noborders transparent"
                    href="https://twitter.com/ArcRaidersGame?ref_src=twsrc%5Etfw"
                  >
                    SYNCING NETWORK...
                  </a>
                </div>
              </div>

              {/* Image Carousel */}
              <div className="flex flex-col">
                <div className="px-5 py-3 border-t-2 border-x-2 border-white bg-black">
                  <span className="text-[11px] font-black text-white uppercase tracking-[0.3em]">Surface Imagery // Archive</span>
                </div>
                <div className="border-2 border-white overflow-hidden">
                  <ImageCarousel />
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-center pt-12">
               <div className="h-px w-24 bg-white/20 mb-4"></div>
               <div className="text-[10px] mono text-white/40 uppercase tracking-[0.6em] animate-pulse">
                 Listening for ARC transmission...
               </div>
            </div>
          </div>
        )}

        {activeTab === AppTab.QUESTS && (
          <QuestTracker quests={quests} onToggle={toggleQuest} />
        )}

        {activeTab === AppTab.BLUEPRINTS && (
          <BlueprintVault blueprints={blueprints} onToggle={toggleBlueprint} />
        )}

        {activeTab === AppTab.WORKBENCHES && (
          <Workbench blueprints={blueprints} />
        )}

        {activeTab === AppTab.PROJECTS && (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
             <h2 className="text-4xl font-black uppercase tracking-tighter italic border-l-8 border-[#FF0000] pl-6">Operations List</h2>
             <div className="grid gap-6">
                {projects.map(e => (
                  <div 
                    key={e.id} 
                    onClick={() => toggleProject(e.id)}
                    className={`p-6 border-2 transition-all cursor-pointer relative overflow-hidden bg-black ${
                      e.status === 'COMPLETED' ? 'border-[#00FF00]' : 'border-white hover:border-[#FFFF00]'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h4 className={`font-black text-2xl uppercase tracking-tight ${e.status === 'COMPLETED' ? 'text-[#00FF00]' : 'text-white'}`}>{e.name}</h4>
                        <p className="text-[11px] text-white/50 mono uppercase mt-1">{e.location} // THREAT LEVEL: {e.difficulty}</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-[12px] font-black uppercase block mb-1 ${
                          e.status === 'COMPLETED' ? 'text-[#00FF00]' : 'text-[#FFFF00]'
                        }`}>
                          {e.status}
                        </span>
                        <span className="text-2xl font-black mono text-white">{e.progress}%</span>
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-3 bg-zinc-900 border border-white/10 overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 ${e.status === 'COMPLETED' ? 'bg-[#00FF00]' : 'bg-[#FFFF00]'}`}
                        style={{ width: `${e.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        )}

        {activeTab === AppTab.SAFE_ITEMS && (
          <RecycleGuide />
        )}

        {activeTab === AppTab.RAIDER_SEARCH && (
          <RaidersBar />
        )}
      </main>

      {/* Footer */}
      <footer className="p-8 border-t-2 border-white bg-black mt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center opacity-70 hover:opacity-100 transition-opacity gap-6">
          <div className="space-y-2">
            <p className="text-[11px] mono font-black uppercase">
              UNOFFICIAL TACTICAL OVERLAY // NOT AFFILIATED WITH EMBARK STUDIOS
            </p>
            <p className="text-[10px] mono text-white/50 uppercase tracking-widest">
              CREATED BY <span className="text-white font-black">5TOURSTUDIOS</span> // PARTNERED WITH THIS AI MODEL
            </p>
          </div>
          <p className="text-[11px] mono font-black text-[#FFFF00] border border-[#FFFF00]/30 px-4 py-1 italic">
             [ RESIST THE ARC // PROTECT THE SURFACE ]
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
