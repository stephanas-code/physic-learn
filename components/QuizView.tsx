import React, { useState, useEffect } from 'react';
import { WeekTopic, QuizQuestion } from '../types';
import { generateQuiz } from '../services/geminiService';

interface QuizViewProps {
  topic: WeekTopic;
}

const QuizView: React.FC<QuizViewProps> = ({ topic }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    loadNewQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic]);

  const loadNewQuiz = async () => {
    setLoading(true);
    setQuizFinished(false);
    setCurrentQIndex(0);
    setScore(0);
    setSelectedOption(null);
    setShowResult(false);
    
    const qs = await generateQuiz(topic);
    setQuestions(qs);
    setLoading(false);
  };

  const handleOptionClick = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
  };

  const checkAnswer = () => {
    setShowResult(true);
    if (selectedOption === questions[currentQIndex].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setQuizFinished(true);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-400">Generating intelligent questions...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="text-center p-8">
        <p>Could not load questions. Please try again.</p>
        <button onClick={loadNewQuiz} className="mt-4 px-4 py-2 bg-cyan-600 rounded">Retry</button>
      </div>
    );
  }

  if (quizFinished) {
    return (
      <div className="text-center p-8 bg-slate-800 rounded-xl max-w-lg mx-auto mt-10 shadow-lg border border-slate-700">
        <h3 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h3>
        <p className="text-slate-400 mb-6">You scored</p>
        <div className="text-6xl font-bold text-cyan-400 mb-6">
          {score} <span className="text-2xl text-slate-500">/ {questions.length}</span>
        </div>
        
        <div className="w-full bg-slate-700 h-3 rounded-full overflow-hidden mb-8">
          <div 
            className={`h-full ${score > 3 ? 'bg-green-500' : 'bg-yellow-500'}`} 
            style={{ width: `${(score / questions.length) * 100}%` }}
          />
        </div>

        <button 
          onClick={loadNewQuiz}
          className="px-8 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg font-bold hover:shadow-lg hover:from-cyan-500 hover:to-blue-500 transition-all"
        >
          Take Another Quiz
        </button>
      </div>
    );
  }

  const currentQ = questions[currentQIndex];

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6">
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Question {currentQIndex + 1} of {questions.length}</span>
        <span className="text-sm font-bold text-cyan-400">Score: {score}</span>
      </div>

      <div className="bg-slate-800 p-6 md:p-8 rounded-2xl shadow-xl border border-slate-700 mb-6">
        <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">{currentQ.question}</h3>
        
        <div className="space-y-3">
          {currentQ.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionClick(idx)}
              disabled={showResult}
              className={`
                w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group
                ${
                  showResult 
                    ? idx === currentQ.correctAnswer 
                      ? 'bg-green-500/20 border-green-500 text-green-100' 
                      : idx === selectedOption 
                        ? 'bg-red-500/20 border-red-500 text-red-100'
                        : 'bg-slate-700/50 border-transparent opacity-50'
                    : selectedOption === idx
                      ? 'bg-cyan-600 text-white border-cyan-500'
                      : 'bg-slate-700/50 border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                }
              `}
            >
              <span className="flex items-center gap-3">
                 <span className={`
                    w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold
                    ${showResult && idx === currentQ.correctAnswer ? 'bg-green-500 text-black' : 'bg-slate-600'}
                 `}>
                    {String.fromCharCode(65 + idx)}
                 </span>
                 {opt}
              </span>
              
              {showResult && idx === currentQ.correctAnswer && (
                <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {showResult && (
        <div className="mb-6 p-4 bg-blue-900/30 border border-blue-500/30 rounded-lg">
            <p className="text-blue-200 font-semibold mb-1">Explanation:</p>
            <p className="text-slate-300 text-sm">{currentQ.explanation}</p>
        </div>
      )}

      <div className="flex justify-end">
        {!showResult ? (
          <button
            onClick={checkAnswer}
            disabled={selectedOption === null}
            className={`
              px-8 py-3 rounded-lg font-bold transition-all
              ${selectedOption !== null 
                ? 'bg-cyan-500 hover:bg-cyan-400 text-white shadow-lg shadow-cyan-500/20' 
                : 'bg-slate-700 text-slate-500 cursor-not-allowed'}
            `}
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            className="px-8 py-3 bg-white text-slate-900 rounded-lg font-bold hover:bg-slate-200 transition-colors shadow-lg"
          >
            {currentQIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizView;
