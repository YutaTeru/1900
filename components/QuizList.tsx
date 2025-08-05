
import React from 'react';
import { Word, QuizMode } from '../types';

interface QuizListProps {
  quiz: Word[];
  visibleSet: Set<number>;
  onToggleVisibility: (id: number) => void;
  mode: QuizMode;
}

const QuizList: React.FC<QuizListProps> = ({ quiz, visibleSet, onToggleVisibility, mode }) => {
  if (quiz.length === 0) {
    return (
        <div className="text-center py-12 px-4 rounded-lg bg-slate-100 dark:bg-slate-800">
            <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300">クイズを待っています</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">上のフォームで設定を選択し、「小テストを作成」をクリックしてください。</p>
        </div>
    );
  }

  const getQA = (word: Word) => (mode === QuizMode.EnToJa ? { q: word.en, a: word.ja } : { q: word.ja, a: word.en });

  return (
    <div className="space-y-3">
      {quiz.map((word) => {
        const { q, a } = getQA(word);
        const isVisible = visibleSet.has(word.id);

        return (
          <div key={word.id} className="flex flex-col sm:flex-row rounded-lg overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700">
            <div className="flex-1 p-3 sm:p-4 flex items-center gap-4 bg-slate-100 dark:bg-slate-800/50">
              <span className="flex-shrink-0 flex items-center justify-center h-7 w-7 rounded-full bg-primary-600 text-white text-xs font-bold">
                {word.id}
              </span>
              <span className="text-base font-medium text-slate-800 dark:text-slate-100">{q}</span>
            </div>
            <div
              onClick={() => onToggleVisibility(word.id)}
              title="クリックして答えを表示/非表示"
              className="flex-1 p-3 sm:p-4 flex items-center justify-center min-h-[56px] bg-white dark:bg-slate-800 cursor-pointer select-none hover:bg-primary-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <span className={`text-base transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                {a}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default QuizList;
