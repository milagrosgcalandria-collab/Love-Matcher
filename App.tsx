
import React, { useState, useCallback, useEffect } from 'react';
import { Heart, Sparkles, RefreshCcw, Share2, HeartCrack } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Componentes auxiliares definidos fuera para evitar re-renderizados innecesarios
// Fixed TypeScript error: Added key to the type definition although React handles it, 
// for strict component prop mapping it's cleaner to handle style correctly.
const FloatingHeart = ({ style }: { style: React.CSSProperties }) => (
  <div className="absolute text-pink-400 opacity-20 animate-float pointer-events-none" style={style}>
    <Heart fill="currentColor" size={Math.random() * 20 + 20} />
  </div>
);

const App: React.FC = () => {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [score, setScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [hearts, setHearts] = useState<any[]>([]);

  // Inicializar corazones decorativos
  useEffect(() => {
    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      style: {
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 5}s`,
        animationDuration: `${3 + Math.random() * 4}s`
      }
    }));
    setHearts(newHearts);
  }, []);

  const calculateCompatibility = async () => {
    if (!name1 || !name2) return;

    setLoading(true);
    setScore(null);
    setMessage('');

    // Simulamos un retraso para aumentar el suspenso
    setTimeout(async () => {
      const randomScore = Math.floor(Math.random() * 100) + 1;
      setScore(randomScore);
      
      // Usamos Gemini para obtener un mensaje divertido y personalizado
      try {
        // Correctly initializing GoogleGenAI according to guidelines
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `Dime una frase muy corta (máximo 15 palabras) y divertida sobre la compatibilidad amorosa del ${randomScore}% entre ${name1} y ${name2}. Si es bajo, que sea gracioso. Si es alto, que sea romántico.`,
        });
        // Accessing response.text directly as a property
        setMessage(response.text || '¡El destino ha hablado!');
      } catch (error) {
        console.error("AI Error:", error);
        setMessage(randomScore > 50 ? "¡Parece que hay chispas!" : "Tal vez mejor como amigos...");
      }
      
      setLoading(false);
    }, 2000);
  };

  const reset = () => {
    setName1('');
    setName2('');
    setScore(null);
    setMessage('');
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Background Decor */}
      {hearts.map(h => <FloatingHeart key={h.id} style={h.style} />)}

      <main className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-pink-100 p-8 z-10">
        <header className="text-center mb-8">
          <div className="inline-block p-3 bg-pink-100 rounded-full mb-4">
            <Heart className="text-pink-500 heart-beat" fill="currentColor" size={32} />
          </div>
          <h1 className="text-4xl font-cursive text-pink-600 mb-2">Love Matcher</h1>
          <p className="text-gray-500 text-sm">Descubre si vuestras almas están conectadas</p>
        </header>

        {!score && !loading ? (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Nombre de él/ella"
                  value={name1}
                  onChange={(e) => setName1(e.target.value)}
                  className="w-full px-5 py-4 bg-pink-50/50 border-2 border-transparent focus:border-pink-300 focus:bg-white rounded-2xl outline-none transition-all text-gray-700 placeholder-pink-300"
                />
                <Sparkles className="absolute right-4 top-4 text-pink-200" size={20} />
              </div>
              <div className="flex justify-center">
                <Heart className="text-pink-200" size={24} />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Tu nombre"
                  value={name2}
                  onChange={(e) => setName2(e.target.value)}
                  className="w-full px-5 py-4 bg-pink-50/50 border-2 border-transparent focus:border-pink-300 focus:bg-white rounded-2xl outline-none transition-all text-gray-700 placeholder-pink-300"
                />
                <Sparkles className="absolute right-4 top-4 text-pink-200" size={20} />
              </div>
            </div>

            <button
              onClick={calculateCompatibility}
              disabled={!name1 || !name2}
              className={`w-full py-4 rounded-2xl font-semibold text-white transition-all shadow-lg active:scale-95 ${
                name1 && name2 
                  ? 'bg-gradient-to-r from-pink-500 to-rose-400 hover:shadow-pink-200' 
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              Calcular Compatibilidad
            </button>
          </div>
        ) : loading ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-6">
            <div className="relative">
               <div className="w-24 h-24 border-4 border-pink-100 border-t-pink-500 rounded-full animate-spin"></div>
               <Heart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-pink-500" fill="currentColor" size={24} />
            </div>
            <p className="text-pink-600 font-medium animate-pulse">Consultando a los astros...</p>
          </div>
        ) : (
          <div className="text-center space-y-8 animate-in fade-in zoom-in duration-500">
            <div className="relative inline-block">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  className="text-pink-50"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray={502.4}
                  strokeDashoffset={502.4 - (502.4 * (score || 0)) / 100}
                  strokeLinecap="round"
                  className="text-pink-500 transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold text-gray-800">{score}%</span>
                <span className="text-xs uppercase tracking-widest text-pink-400 font-bold">Love Score</span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-gray-800">
                {name1} & {name2}
              </h2>
              <p className="text-gray-600 italic px-4">"{message}"</p>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={reset}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors font-medium"
              >
                <RefreshCcw size={18} /> Reintentar
              </button>
              <button
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-pink-500 hover:bg-pink-600 text-white rounded-xl transition-colors font-medium shadow-md shadow-pink-100"
                onClick={() => alert('¡Funcionalidad de compartir próximamente!')}
              >
                <Share2 size={18} /> Compartir
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-8 text-pink-400 text-sm flex items-center gap-2">
        Hecho con <Heart size={14} fill="currentColor" /> para los enamorados
      </footer>
    </div>
  );
};

export default App;
