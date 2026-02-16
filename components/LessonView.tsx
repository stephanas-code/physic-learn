import React, { useEffect, useState } from 'react';
import { WeekTopic } from '../types';
import { generateLesson } from '../services/geminiService';

interface LessonViewProps {
  topic: WeekTopic;
}

const LessonView: React.FC<LessonViewProps> = ({ topic }) => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      const generated = await generateLesson(topic);
      setContent(generated);
      setLoading(false);
    };

    fetchContent();
  }, [topic]);

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse p-6 max-w-3xl mx-auto">
        <div className="h-8 bg-slate-700 rounded w-3/4"></div>
        <div className="h-4 bg-slate-700 rounded w-full"></div>
        <div className="h-4 bg-slate-700 rounded w-5/6"></div>
        <div className="h-40 bg-slate-800 rounded w-full mt-6"></div>
        <div className="h-4 bg-slate-700 rounded w-full mt-4"></div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8 border-b border-slate-700 pb-4">
        <div className="flex justify-between items-start">
            <div>
                <span className="text-cyan-400 text-sm font-bold tracking-wider uppercase">Week {topic.week}</span>
                <h2 className="text-3xl font-bold text-white mt-1">{topic.title}</h2>
                <p className="text-slate-400 mt-2">{topic.description}</p>
            </div>
        </div>
      </div>
      
      <div 
        className="prose prose-invert prose-lg max-w-none 
          prose-headings:text-cyan-300 prose-a:text-blue-400 prose-strong:text-white
          prose-li:marker:text-cyan-500"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
};

export default LessonView;