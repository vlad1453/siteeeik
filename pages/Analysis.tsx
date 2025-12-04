import React from 'react';
import { ANALYSIS_DATA } from '../constants';
import { CheckCircle, AlertTriangle } from 'lucide-react';

const Analysis: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Аналіз інструменту розробки</h1>
        <p className="text-lg text-slate-600">
          Ми обрали написання власного коду (React + Tailwind) замість конструктора. Чому?
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200 mb-12">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Критерій
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Оцінка
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Коментар команди
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {ANALYSIS_DATA.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                    {item.criteria}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      item.score.startsWith('5') ? 'bg-green-100 text-green-800' : 
                      item.score.startsWith('4') ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {item.score}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {item.comment}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-green-50 p-8 rounded-2xl border border-green-100">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="text-green-600" />
            <h3 className="text-xl font-bold text-green-900">Що вдалося найкраще</h3>
          </div>
          <ul className="list-disc list-inside space-y-2 text-green-800">
            <li>Створити унікальний дизайн без шаблонів.</li>
            <li>Інтегрувати реальний Штучний Інтелект (Gemini).</li>
            <li>Зробити сайт дуже швидким.</li>
          </ul>
        </div>

        <div className="bg-yellow-50 p-8 rounded-2xl border border-yellow-100">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="text-yellow-600" />
            <h3 className="text-xl font-bold text-yellow-900">Виклики</h3>
          </div>
          <ul className="list-disc list-inside space-y-2 text-yellow-800">
            <li>Потрібно знати англійську для написання коду.</li>
            <li>Адаптація під мобільні зайняла більше часу.</li>
            <li>Налаштування навігації складніше, ніж у Wix.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Analysis;