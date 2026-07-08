"use client";

import React, { useState } from 'react';
import { accountDict, questions } from './accountDictionary'; // Import data ở trên

export default function AccountingQuizApp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputDebit, setInputDebit] = useState('');
  const [inputCredit, setInputCredit] = useState('');
  const [score, setScore] = useState(0);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  const currentQ = questions[currentIndex];

  // Hàm xử lý chuỗi nhập vào: tách bằng phẩy, xóa khoảng trắng, lọc rỗng
  const parseInput = (str) => {
    return str.split(',')
      .map(item => item.trim())
      .filter(item => item !== '');
  };

  // Hàm so sánh 2 mảng (không phân biệt thứ tự)
  const isMatch = (arr1, arr2) => {
    if (arr1.length !== arr2.length) return false;
    const sorted1 = [...arr1].sort();
    const sorted2 = [...arr2].sort();
    return sorted1.every((val, index) => val === sorted2[index]);
  };

  const handleSubmit = () => {
    const userDebit = parseInput(inputDebit);
    const userCredit = parseInput(inputCredit);

    const isDebitCorrect = isMatch(userDebit, currentQ.correctDebit);
    const isCreditCorrect = isMatch(userCredit, currentQ.correctCredit);
    const isTotallyCorrect = isDebitCorrect && isCreditCorrect;

    if (isTotallyCorrect) {
      setScore(score + 1);
    }

    setResult({
      isCorrect: isTotallyCorrect,
      userDebit,
      userCredit
    });
    setHasSubmitted(true);
  };

  const handleNext = () => {
    setInputDebit('');
    setInputCredit('');
    setHasSubmitted(false);
    setResult(null);
    setCurrentIndex((prev) => (prev + 1) % questions.length);
  };

  // Component phụ để render danh sách tài khoản kèm giải nghĩa
  const AccountList = ({ accounts, title, isExpected }) => (
    <div className="mt-2">
      <p className="font-semibold text-sm">{title}:</p>
      <ul className="list-disc pl-5 text-sm">
        {accounts.length > 0 ? accounts.map(acc => (
          <li key={acc}>
            <span className={`font-mono font-bold ${isExpected ? 'text-green-600' : 'text-blue-600'}`}>
              TK {acc}
            </span>: {accountDict[acc] || "Tài khoản không có trong từ điển/Nhập sai"}
          </li>
        )) : <li className="text-gray-400">Không có dữ liệu</li>}
      </ul>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-800">Luyện Nghiệp Vụ Kế Toán</h1>
        <span className="bg-blue-100 text-blue-800 py-1 px-3 rounded-full font-bold">
          Điểm: {score} / {questions.length}
        </span>
      </div>

      {!hasSubmitted ? (
        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
            <h2 className="text-lg font-semibold mb-2">Nghiệp vụ:</h2>
            <p className="text-gray-700">{currentQ.title}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ghi NỢ (Cách nhau bởi dấu phẩy, VD: 1011, 1012):
              </label>
              <input
                type="text"
                value={inputDebit}
                onChange={(e) => setInputDebit(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 font-mono"
                placeholder="Nhập TK Nợ..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ghi CÓ (Cách nhau bởi dấu phẩy):
              </label>
              <input
                type="text"
                value={inputCredit}
                onChange={(e) => setInputCredit(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 font-mono"
                placeholder="Nhập TK Có..."
              />
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition"
          >
            Chốt Đáp Án
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className={`p-4 rounded-md border ${result.isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <h2 className={`text-xl font-bold ${result.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
              {result.isCorrect ? '🎉 Chính xác!' : '❌ Sai mất rồi!'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Cột hiển thị những gì user đã nhập */}
            <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
              <h3 className="text-md font-bold text-gray-800 border-b pb-2 mb-2">Tài khoản bạn đã nhập:</h3>
              <AccountList accounts={result.userDebit} title="Bên NỢ" isExpected={false} />
              <AccountList accounts={result.userCredit} title="Bên CÓ" isExpected={false} />
            </div>

            {/* Cột hiển thị đáp án chuẩn */}
            <div className="bg-blue-50 p-4 rounded-md border border-blue-200">
              <h3 className="text-md font-bold text-blue-900 border-b border-blue-200 pb-2 mb-2">Đáp án chuẩn:</h3>
              <AccountList accounts={currentQ.correctDebit} title="Bên NỢ" isExpected={true} />
              <AccountList accounts={currentQ.correctCredit} title="Bên CÓ" isExpected={true} />
            </div>
          </div>

          <button
            onClick={handleNext}
            className="w-full bg-gray-800 text-white font-bold py-2 px-4 rounded hover:bg-gray-900 transition"
          >
            Nghiệp Vụ Tiếp Theo ➔
          </button>
        </div>
      )}
    </div>
  );
}