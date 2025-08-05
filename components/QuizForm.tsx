
import React from 'react';
import { QuizMode } from '../types';
import Card from './ui/Card';
import { SparklesIcon } from './ui/Icons';

interface QuizFormProps {
  startId: number;
  setStartId: (value: number) => void;
  endId: number;
  setEndId: (value: number) => void;
  amount: number;
  setAmount: (value: number) => void;
  mode: QuizMode;
  setMode: (value: QuizMode) => void;
  onGenerate: () => void;
  error: string | null;
  fetchMsg: string | null;
}

const QuizForm: React.FC<QuizFormProps> = ({
  startId, setStartId, endId, setEndId, amount, setAmount, mode, setMode, onGenerate, error, fetchMsg
}) => {
  return (
    <Card className="mb-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <label htmlFor="startId" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">開始番号</label>
          <input
            id="startId"
            type="number"
            value={startId}
            min={1}
            onChange={(e) => setStartId(Number(e.target.value))}
            className="block w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          />
        </div>
        <div>
          <label htmlFor="endId" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">終了番号</label>
          <input
            id="endId"
            type="number"
            value={endId}
            min={1}
            onChange={(e) => setEndId(Number(e.target.value))}
            className="block w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          />
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">出題数</label>
          <input
            id="amount"
            type="number"
            value={amount}
            min={1}
            max={100}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="block w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          />
        </div>
        <div>
          <label htmlFor="mode" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">出題形式</label>
          <select
            id="mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as QuizMode)}
            className="block w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          >
            <option value={QuizMode.EnToJa}>英語 → 日本語</option>
            <option value={QuizMode.JaToEn}>日本語 → 英語</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col items-start">
        <button
          onClick={onGenerate}
          className="inline-flex items-center gap-2 justify-center px-5 py-2.5 text-sm font-semibold text-white bg-primary-600 rounded-lg shadow-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-900 transition-colors"
        >
          <SparklesIcon className="w-5 h-5" />
          小テストを作成
        </button>
        {error && <p className="mt-3 text-sm font-semibold text-red-600 dark:text-red-400">{error}</p>}
        {fetchMsg && <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{fetchMsg}</p>}
      </div>
    </Card>
  );
};

export default QuizForm;