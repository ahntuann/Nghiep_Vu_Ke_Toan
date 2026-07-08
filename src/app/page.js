"use client";

import React, { useState, useEffect } from 'react';
import { accountDict, questions } from './accountDictionary';

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputDebit, setInputDebit] = useState('');
  const [inputCredit, setInputCredit] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState({});
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem('quizProgress');
    if (saved) {
      setProgress(JSON.parse(saved));
    } else {
      const initial = {};
      questions.forEach(q => initial[q.id] = 'unsolved');
      setProgress(initial);
    }
  }, []);

  useEffect(() => {
    if (isMounted && Object.keys(progress).length > 0) {
      localStorage.setItem('quizProgress', JSON.stringify(progress));
    }
  }, [progress, isMounted]);

  const handleSubmit = () => {
    const userDebit = inputDebit.split(',').map(i => i.trim()).filter(i => i !== '');
    const userCredit = inputCredit.split(',').map(i => i.trim()).filter(i => i !== '');
    const isCorrect = isMatch(userDebit, questions[currentIndex].correctDebit) && 
                      isMatch(userCredit, questions[currentIndex].correctCredit);

    setResult({ isCorrect, userDebit, userCredit });
    setHasSubmitted(true);
    setProgress(prev => ({ ...prev, [questions[currentIndex].id]: isCorrect ? 'correct' : 'wrong' }));
  };

  const isMatch = (arr1, arr2) => [...arr1].sort().join() === [...arr2].sort().join();

  const handleReset = () => {
    if(confirm("Bạn có chắc chắn muốn xóa toàn bộ lịch sử làm bài?")) {
      localStorage.removeItem('quizProgress');
      window.location.reload();
    }
  };

  const AccountList = ({ accounts, title, isExpected }) => (
    <div className="mt-4">
      <p className="font-semibold text-sm text-slate-400 mb-3 tracking-wide uppercase">{title}:</p>
      <ul className="space-y-2 text-sm">
        {accounts.length > 0 ? accounts.map(acc => (
          <li key={acc} className="flex items-start gap-2 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50">
            <span className={`font-mono font-bold px-1.5 py-0.5 rounded bg-slate-900 ${isExpected ? 'text-emerald-400' : 'text-indigo-400'}`}>
              TK {acc}
            </span>
            <span className="text-slate-300 mt-0.5 leading-tight">
              {accountDict[acc] || "Không có trong từ điển / Nhập sai"}
            </span>
          </li>
        )) : <li className="text-slate-500 italic p-2">Không có dữ liệu</li>}
      </ul>
    </div>
  );

  if (!isMounted) return null;

  const correctCount = Object.values(progress).filter(v => v === 'correct').length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30 p-4 md:p-8 flex justify-center items-start">
      
      <div className="max-w-7xl w-full flex flex-col lg:flex-row gap-6 lg:gap-8">
        
        {/* === CỘT TRÁI: FORM LÀM BÀI === */}
        <div className="flex-1 bg-slate-900 p-6 md:p-8 shadow-2xl rounded-3xl border border-slate-800 flex flex-col min-h-[600px]">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-800">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Nghiệp Vụ Kế Toán
              </h1>
              <p className="text-slate-400 text-sm mt-1">Hệ thống luyện tập hạch toán tự động</p>
            </div>
            <div className="bg-slate-950 px-4 py-2 rounded-xl border border-slate-800 shadow-inner flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="font-bold text-slate-300">
                <span className="text-emerald-400 text-lg">{correctCount}</span> / {questions.length}
              </span>
            </div>
          </div>

          {!hasSubmitted || progress[questions[currentIndex].id] === 'wrong' ? (
            <div className="flex-1 flex flex-col animate-fade-in">
              {/* Question Box (Cố định min-height để không bị thòi thụt) */}
              <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 mb-8 min-h-[140px] flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-300 bg-indigo-500/10 rounded-md border border-indigo-500/20">
                    Câu hỏi số {currentIndex + 1}
                  </span>
                  {/* Có thể thêm badge Phân loại (Tiết kiệm/Tín dụng) ở đây nếu file data có thuộc tính category */}
                </div>
                <p className="text-slate-200 text-lg md:text-xl leading-relaxed font-medium">
                  {questions[currentIndex].title}
                </p>
              </div>

              {/* Inputs */}
              <div className="space-y-6 mt-auto">
                <div className="group">
                  <label className="block text-sm font-semibold text-slate-400 mb-2 transition-colors group-focus-within:text-indigo-400">
                    Ghi NỢ <span className="font-normal text-slate-500">(Cách nhau bởi dấu phẩy)</span>
                  </label>
                  <input 
                    type="text" 
                    value={inputDebit} 
                    onChange={e => setInputDebit(e.target.value)} 
                    className="w-full p-4 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono text-lg text-slate-200 transition-all placeholder:text-slate-700 outline-none shadow-inner" 
                    placeholder="VD: 1011, 4211..." 
                    autoComplete="off"
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-semibold text-slate-400 mb-2 transition-colors group-focus-within:text-indigo-400">
                    Ghi CÓ <span className="font-normal text-slate-500">(Cách nhau bởi dấu phẩy)</span>
                  </label>
                  <input 
                    type="text" 
                    value={inputCredit} 
                    onChange={e => setInputCredit(e.target.value)} 
                    className="w-full p-4 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono text-lg text-slate-200 transition-all placeholder:text-slate-700 outline-none shadow-inner" 
                    placeholder="VD: 4232..." 
                    autoComplete="off"
                  />
                </div>
                
                <button 
                  onClick={handleSubmit} 
                  className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] transition-all active:scale-[0.98]"
                >
                  Chốt Đáp Án
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col animate-fade-in">
              {/* Result Banner */}
              <div className={`p-5 rounded-2xl border mb-6 flex items-center gap-4 ${
                result.isCorrect 
                  ? 'bg-emerald-500/10 border-emerald-500/30' 
                  : 'bg-rose-500/10 border-rose-500/30'
              }`}>
                <div className={`p-3 rounded-full ${result.isCorrect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                  {result.isCorrect ? (
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                  )}
                </div>
                <h2 className={`text-xl font-bold ${result.isCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {result.isCorrect ? 'Hạch toán chính xác!' : 'Sai mất rồi, xem lại nhé!'}
                </h2>
              </div>

              {/* Comparison Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950/50 p-6 rounded-2xl border border-slate-800 flex-1">
                <div>
                  <h3 className="text-lg font-bold text-slate-200 border-b border-slate-800 pb-3">Bạn đã nhập:</h3>
                  <AccountList accounts={result.userDebit} title="Bên NỢ" isExpected={false} />
                  <AccountList accounts={result.userCredit} title="Bên CÓ" isExpected={false} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-indigo-300 border-b border-slate-800 pb-3">Đáp án chuẩn:</h3>
                  <AccountList accounts={questions[currentIndex].correctDebit} title="Bên NỢ" isExpected={true} />
                  <AccountList accounts={questions[currentIndex].correctCredit} title="Bên CÓ" isExpected={true} />
                </div>
              </div>

              <button 
                onClick={() => {
                  setInputDebit(''); 
                  setInputCredit(''); 
                  setHasSubmitted(false); 
                  setCurrentIndex((prev) => (prev + 1) % questions.length);
                }} 
                className="w-full mt-6 bg-slate-100 hover:bg-white text-slate-900 py-4 rounded-xl font-bold text-lg shadow-lg transition-all active:scale-[0.98]"
              >
                Tiếp Tục ➔
              </button>
            </div>
          )}
        </div>

        {/* === CỘT PHẢI: NAVIGATION === */}
        <div className="w-full lg:w-80 bg-slate-900 p-6 shadow-2xl rounded-3xl border border-slate-800 flex flex-col lg:max-h-[85vh]">
          
          <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
            <h2 className="font-bold text-lg text-slate-200">Danh sách câu hỏi</h2>
            <button 
              onClick={handleReset} 
              className="text-xs font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 px-3 py-1.5 rounded-lg transition-colors border border-rose-500/20"
            >
              Reset
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <div className="grid grid-cols-5 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 pb-4">
              {questions.map((q, idx) => {
                const status = progress[q.id];
                
                // Mặc định: Chưa làm
                let btnClass = "bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700/50"; 
                
                if (status === 'correct') {
                  btnClass = "bg-emerald-500/20 text-emerald-400 border-emerald-500/50 font-bold shadow-[0_0_10px_rgba(16,185,129,0.1)]";
                } else if (status === 'wrong') {
                  btnClass = "bg-rose-500/20 text-rose-400 border-rose-500/50 font-bold";
                }

                if (idx === currentIndex) {
                  btnClass += " ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-900 scale-105";
                }

                return (
                  <button 
                    key={q.id} 
                    onClick={() => {
                      setCurrentIndex(idx);
                      setHasSubmitted(false);
                      setInputDebit('');
                      setInputCredit('');
                    }} 
                    className={`w-full aspect-square flex items-center justify-center rounded-xl text-sm transition-all duration-200 ${btnClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}