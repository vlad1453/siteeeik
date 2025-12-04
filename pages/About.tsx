import React from 'react';
import { Target, Users, Sparkles } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Ласкаво просимо до МозкоМаркету!</h1>
          <p className="text-xl md:text-2xl font-light text-blue-100 max-w-2xl mx-auto">
            Єдиний магазин, де можна купити розум, але не можна купити совість.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
        
        {/* Story */}
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <img 
              src="https://picsum.photos/600/400?random=10" 
              alt="Учні навчаються" 
              className="rounded-2xl shadow-xl w-full object-cover h-80"
            />
          </div>
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold text-slate-800">Наша історія</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Ідея створення "МозкоМаркету" виникла під час звичайної перерви, коли ми зрозуміли: 
              знання — це найцінніший товар у XXI столітті. Ми вирішили створити простір, де навчання 
              стає захопливим шопінгом, а не нудним обов'язком.
            </p>
            <div className="flex items-center gap-4 text-blue-600 font-semibold">
              <Users size={24} />
              <span>Створено учнями для учнів</span>
            </div>
          </div>
        </div>

        {/* Goal */}
        <div className="bg-yellow-50 rounded-3xl p-8 md:p-12 border border-yellow-100">
          <div className="text-center max-w-3xl mx-auto">
            <div className="bg-yellow-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target size={32} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Наша мета</h2>
            <p className="text-xl text-slate-700">
              Ми не просто продаємо підручники чи курси. Наша місія — <span className="font-bold text-blue-600">надихати на навчання</span> та показати, 
              що кожен шкільний предмет може бути суперсилою у реальному житті.
            </p>
          </div>
        </div>

        {/* AI/Creativity Section */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-12">
           <div className="w-full md:w-1/2">
            <img 
              src="https://picsum.photos/600/400?random=11" 
              alt="Технології майбутнього" 
              className="rounded-2xl shadow-xl w-full object-cover h-80"
            />
          </div>
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
              Інновації <Sparkles className="text-yellow-500" />
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Ми використовуємо новітні технології. Наш контент допомагає створювати штучний інтелект (Gemini), 
              щоб кожне слово було влучним, а кожна картинка — яскравою.
            </p>
          </div>
        </div>

        {/* Slogan */}
        <div className="text-center py-12 border-t border-slate-200">
          <blockquote className="text-2xl md:text-3xl font-serif italic text-slate-500">
            "Освіта — це зброя, ефект якої залежить від того, хто її тримає в руках — кого ви хочете нею вдарити."
          </blockquote>
          <p className="mt-4 font-bold text-slate-400">— Йосип Сталін (Жарт, насправді: "Знання — це сила")</p>
          <p className="mt-8 text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-yellow-500">
            ІНВЕСТУЙ У ЗНАННЯ — ОТРИМУЙ МАЙБУТНЄ!
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;