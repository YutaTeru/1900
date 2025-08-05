
import React, { useEffect, useState, useCallback } from 'react';
import { Word, QuizMode } from './types';
import { BUILTIN_WORDS } from './constants';
import QuizForm from './components/QuizForm';
import QuizList from './components/QuizList';
import { BookOpenIcon } from './components/ui/Icons';

// Fisher–Yates shuffle algorithm
const shuffle = <T,>(array: T[]): T[] => {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const App: React.FC = () => {
  const [dictionary, setDictionary] = useState<Word[]>(BUILTIN_WORDS);
  const [fetchMsg, setFetchMsg] = useState<string | null>(null);

  // Form state
  const [startId, setStartId] = useState<number>(1);
  const [endId, setEndId] = useState<number>(100);
  const [amount, setAmount] = useState<number>(10);
  const [mode, setMode] = useState<QuizMode>(QuizMode.EnToJa);

  // Quiz state
  const [quiz, setQuiz] = useState<Word[]>([]);
  const [visibleSet, setVisibleSet] = useState<Set<number>>(new Set());
  const [error, setError] = useState<string | null>(null);

  // Load optional dictionary.json
  useEffect(() => {
    import('./dictionary.json')
      .then((module) => {
        setDictionary(module.default as Word[]);
        setFetchMsg('外部の dictionary.json を正常に読み込みました。');
      })
      .catch(() => {
        console.warn('dictionary.json fetch failed; using built-in list');
        setFetchMsg('dictionary.json を読み込めませんでした。組み込みの100語を使用します。');
      });
  }, []);

  const handleGenerate = useCallback(() => {
    setError(null);
    const from = Math.min(startId, endId);
    const to = Math.max(startId, endId);
    let candidates = dictionary.filter((w) => w.id >= from && w.id <= to);

    if (candidates.length === 0) {
      setError('指定された範囲に単語が見つかりませんでした。');
      setQuiz([]);
      return;
    }

    if (amount > 100) {
        setError('問題数の上限は100問です。');
        setQuiz([]);
        return;
    }

    if (amount > candidates.length) {
        setError(`選択された範囲の単語数(${candidates.length})が出題数(${amount})より少ないです。`);
        setQuiz([]);
        return;
    }
    
    candidates = shuffle(candidates);
    setVisibleSet(new Set());
    setQuiz(candidates.slice(0, amount));
  }, [startId, endId, amount, dictionary]);

  const toggleVisibility = (id: number) => {
    setVisibleSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
        <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8 max-w-4xl">
            <header className="flex items-center gap-3 mb-6">
                <BookOpenIcon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
                小テストジェネレーター
                </h1>
            </header>

            <QuizForm
                startId={startId} setStartId={setStartId}
                endId={endId} setEndId={setEndId}
                amount={amount} setAmount={setAmount}
                mode={mode} setMode={setMode}
                onGenerate={handleGenerate}
                error={error}
                fetchMsg={fetchMsg}
            />
            
            <QuizList
                quiz={quiz}
                visibleSet={visibleSet}
                onToggleVisibility={toggleVisibility}
                mode={mode}
            />
        </main>
        <footer className="text-center p-4 text-xs text-slate-400 dark:text-slate-500">
            <p>Crafted with React, TypeScript, and Tailwind CSS.</p>
        </footer>
    </div>
  );
};

export default App;