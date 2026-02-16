import React from 'react';
import { SYLLABUS } from '../constants';
import { WeekTopic } from '../types';

interface SidebarProps {
  currentTopic: WeekTopic;
  onSelectTopic: (topic: WeekTopic) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentTopic, onSelectTopic, isOpen, onToggle }) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar Content */}
      <aside className={`
        fixed top-0 left-0 z-30 h-full w-64 bg-slate-800 border-r border-slate-700 transition-transform duration-300 ease-in-out overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0
      `}>
        <div className="p-6">
          <h1 className="text-2xl font-bold text-cyan-400 mb-2">PhysiLearn</h1>
          <p className="text-xs text-slate-400 uppercase tracking-widest">SSS2 Second Term</p>
        </div>
        
        <nav className="px-4 pb-6 space-y-2">
          {SYLLABUS.map((topic) => (
            <button
              key={topic.week}
              onClick={() => {
                onSelectTopic(topic);
                if (window.innerWidth < 1024) onToggle();
              }}
              className={`
                w-full text-left p-3 rounded-lg text-sm transition-all duration-200
                flex flex-col gap-1
                ${currentTopic.week === topic.week 
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/10' 
                  : 'text-slate-400 hover:bg-slate-700 hover:text-slate-200'}
              `}
            >
              <div className="flex justify-between items-center w-full">
                <span className="font-semibold">Week {topic.week}</span>
                <span className={`
                  text-[10px] px-2 py-0.5 rounded-full
                  ${topic.category === 'Momentum' ? 'bg-blue-500/20 text-blue-300' : ''}
                  ${topic.category === 'Energy' ? 'bg-yellow-500/20 text-yellow-300' : ''}
                  ${topic.category === 'Heat' ? 'bg-red-500/20 text-red-300' : ''}
                  ${topic.category === 'Gas' ? 'bg-green-500/20 text-green-300' : ''}
                  ${topic.category === 'Revision' ? 'bg-purple-500/20 text-purple-300' : ''}
                `}>
                  {topic.category}
                </span>
              </div>
              <span className="truncate opacity-80">{topic.title}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
