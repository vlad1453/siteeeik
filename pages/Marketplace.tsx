import React, { useState } from 'react';
import { SUBJECTS } from '../constants';
import { Star, ShoppingCart, MessageCircle, Sparkles, Loader2 } from 'lucide-react';
import { generateSubjectAdvice } from '../services/geminiService';

const Marketplace: React.FC = () => {
  const [loadingAdvice, setLoadingAdvice] = useState<number | null>(null);
  const [adviceData, setAdviceData] = useState<{ [key: number]: string }>({});

  const handleGetAdvice = async (id: number, name: string) => {
    setLoadingAdvice(id);
    const advice = await generateSubjectAdvice(name);
    setAdviceData(prev => ({ ...prev, [id]: advice }));
    setLoadingAdvice(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Торгівельний Майданчик</h1>
        <p className="text-slate-500">Обери свою суперсилу на цей семестр</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {SUBJECTS.map((subject) => (
          <div key={subject.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col border border-slate-100 group">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={subject.image} 
                alt={subject.name} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="font-bold text-sm text-slate-700">{subject.rating}</span>
              </div>
            </div>

            <div className="p-6 flex-grow flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-500 bg-blue-50 px-2 py-1 rounded-full">
                  {subject.category}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-slate-800 mb-2">{subject.name}</h3>
              <p className="text-slate-600 text-sm mb-4 line-clamp-2 flex-grow">
                {subject.description}
              </p>

              {/* Gemini AI Integration */}
              <div className="mb-4">
                 {adviceData[subject.id] ? (
                   <div className="bg-yellow-50 border border-yellow-200 p-3 rounded-lg text-xs text-slate-700 italic relative animate-fade-in">
                     <Sparkles className="w-3 h-3 text-yellow-500 absolute -top-1.5 -right-1.5" />
                     "{adviceData[subject.id]}"
                   </div>
                 ) : (
                   <button 
                    onClick={() => handleGetAdvice(subject.id, subject.name)}
                    disabled={loadingAdvice === subject.id}
                    className="w-full flex items-center justify-center gap-2 text-xs font-medium text-purple-600 bg-purple-50 hover:bg-purple-100 py-2 rounded-lg transition"
                   >
                     {loadingAdvice === subject.id ? (
                       <Loader2 className="w-4 h-4 animate-spin" />
                     ) : (
                       <>
                         <Sparkles className="w-3 h-3" />
                         Чому варто вчити? (AI)
                       </>
                     )}
                   </button>
                 )}
              </div>

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                <div className="text-2xl font-bold text-slate-900">{subject.price} ₴</div>
                <button className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition flex items-center gap-2 px-4 shadow-blue-200 shadow-lg">
                  <ShoppingCart size={18} />
                  Купити
                </button>
              </div>
            </div>

            {/* Reviews Summary Section */}
            <div className="bg-slate-50 px-6 py-3 border-t border-slate-100">
               <div className="flex items-center gap-2 text-xs text-slate-500">
                 <MessageCircle size={14} />
                 <span>{subject.reviews.length > 0 ? `${subject.reviews.length} відгуків` : 'Немає відгуків'}</span>
               </div>
               {subject.reviews.length > 0 && (
                 <div className="mt-2 text-xs text-slate-600 italic truncate">
                   "{subject.reviews[0].comment}" — {subject.reviews[0].user}
                 </div>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;