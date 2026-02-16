import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import LessonView from './components/LessonView';
import QuizView from './components/QuizView';
import SimulationView from './components/Simulations';
import { SYLLABUS } from './constants';
import { WeekTopic, TabView } from './types';

const App: React.FC = () => {
  const [currentTopic, setCurrentTopic] = useState<WeekTopic>(SYLLABUS[0]);
  const [activeTab, setActiveTab] = useState<TabView>(TabView.LESSON);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-900 text-slate-100">
      <Sidebar 
        currentTopic={currentTopic} 
        onSelectTopic={(topic) => {
            setCurrentTopic(topic);
            setActiveTab(TabView.LESSON); // Reset tab on change
        }}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <div className="flex-1 flex flex-col h-full w-full relative">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center p-4 border-b border-slate-700 bg-slate-800 z-10">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-slate-300 hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className="ml-4 font-bold text-lg">PhysiLearn</span>
        </header>

        {/* Tab Navigation */}
        <div className="bg-slate-800/50 backdrop-blur border-b border-slate-700 px-6 pt-4 sticky top-0 z-10">
          <div className="flex space-x-6 overflow-x-auto no-scrollbar">
            <button 
              onClick={() => setActiveTab(TabView.LESSON)}
              className={`pb-3 px-2 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap
                ${activeTab === TabView.LESSON ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'}
              `}
            >
              Lesson Note
            </button>
            <button 
              onClick={() => setActiveTab(TabView.SIMULATION)}
              className={`pb-3 px-2 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap
                ${activeTab === TabView.SIMULATION ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'}
              `}
            >
              Interactive Simulation
            </button>
            <button 
              onClick={() => setActiveTab(TabView.QUIZ)}
              className={`pb-3 px-2 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap
                ${activeTab === TabView.QUIZ ? 'border-cyan-500 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'}
              `}
            >
              Take Quiz
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-slate-900 scroll-smooth">
          <div className="max-w-6xl mx-auto w-full min-h-full">
            {activeTab === TabView.LESSON && <LessonView topic={currentTopic} />}
            
            {activeTab === TabView.SIMULATION && (
                <div className="p-6">
                    <div className="mb-6">
                         <h2 className="text-2xl font-bold text-white mb-2">Interactive Lab</h2>
                         <p className="text-slate-400">Experiment with the concepts of {currentTopic.category} visually.</p>
                    </div>
                    <SimulationView topic={currentTopic} />
                </div>
            )}
            
            {activeTab === TabView.QUIZ && <QuizView topic={currentTopic} />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;