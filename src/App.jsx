import { useState } from "react";
import LetterPage from "./pages/LetterPage";
import FloatingHearts from "./components/FloatingHearts";
import ConfettiHearts from "./components/ConfettiHearts";

export default function App() {
  const [step, setStep] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [showLetter, setShowLetter] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [shake, setShake] = useState(false);

  const noTexts = [
    "Engga 😢",
    "Yakin? 🥺",
    "Jangan dong 😭",
    "Aku sedih 😔",
    "Masa sih 😩",
    "Pikir lagi 😖",
  ];

  const yesTexts = [
    "Iya ❤️",
    "Beneran Iya 💕",
    "Serius Iya 💖",
    "Iya Banget 💘",
    "Selalu Iya 💞",
    "100% Iya 💝",
  ];

  const handleNo = () => {
    if (step < 5) {
      setShake(true);
      setTimeout(() => setShake(false), 500);

      setStep(step + 1);
      setPosition({
        x:
          Math.random() * (window.innerWidth > 768 ? 300 : 150) -
          (window.innerWidth > 768 ? 150 : 75),
        y:
          Math.random() * (window.innerWidth > 768 ? 200 : 100) -
          (window.innerWidth > 768 ? 100 : 50),
      });
    }
  };

  const handleYes = () => {
    // Kalau belum di step terakhir, lanjut ke step berikutnya
    if (step < 5) {
      setStep(step + 1);
    } else {
      // Kalau udah step terakhir, baru konfetti dan pindah halaman
      setConfetti(true);
      setTimeout(() => {
        setShowLetter(true);
      }, 2000);
    }
  };

  if (showLetter) return <LetterPage />;

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-400 via-pink-500 to-purple-500 overflow-hidden px-4">
      <FloatingHearts />
      {confetti && <ConfettiHearts />}

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-6xl md:text-8xl opacity-20 animate-bounce">
        💕
      </div>
      <div
        className="absolute bottom-10 right-10 text-6xl md:text-8xl opacity-20 animate-bounce"
        style={{ animationDelay: "0.5s" }}
      >
        💖
      </div>
      <div className="absolute top-1/4 right-20 text-5xl md:text-7xl opacity-10 animate-spin-slow">
        ✨
      </div>
      <div
        className="absolute bottom-1/4 left-20 text-5xl md:text-7xl opacity-10 animate-spin-slow"
        style={{ animationDelay: "1s" }}
      >
        ⭐
      </div>

      {/* Main Card */}
      <div
        className={`bg-white/90 backdrop-blur-xl rounded-[2rem] md:rounded-[3rem] p-8 md:p-12 lg:p-16 shadow-2xl text-center relative z-10 max-w-2xl w-full mx-4 transform transition-all duration-500 ${
          confetti ? "scale-110" : "scale-100"
        } ${shake ? "animate-shake" : ""}`}
      >
        {/* Decorative Corner Hearts */}
        <div className="absolute -top-4 -left-4 text-4xl md:text-5xl animate-pulse">
          💝
        </div>
        <div
          className="absolute -top-4 -right-4 text-4xl md:text-5xl animate-pulse"
          style={{ animationDelay: "0.3s" }}
        >
          💝
        </div>
        <div
          className="absolute -bottom-4 -left-4 text-4xl md:text-5xl animate-pulse"
          style={{ animationDelay: "0.6s" }}
        >
          💝
        </div>
        <div
          className="absolute -bottom-4 -right-4 text-4xl md:text-5xl animate-pulse"
          style={{ animationDelay: "0.9s" }}
        >
          💝
        </div>

        {/* Title with Gradient */}
        <div className="mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 animate-gradient">
            Sayanggg aku nggak?
            <span className="text-white">🥺💖</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>

        {/* Subtitle based on step */}
        <p className="text-pink-600 text-sm md:text-base mb-8 font-medium animate-fade-in">
          {step === 0 && "Jawab yang jujur ya sayang..."}
          {step === 1 && "Kok ragu sih? 🥺"}
          {step === 2 && "Masa iya nggak sayang? 😢"}
          {step === 3 && "Coba pikir lagi deh..."}
          {step === 4 && "Aku tunggu jawaban yang bener ya 💕"}
          {step === 5 && "Plis dong sayang... Klik yang iya aja! 🥹"}
        </p>

        {/* Button Container */}
        <div className="relative flex items-center justify-center gap-4 md:gap-6 h-40 md:h-48">
          {/* No Button - dengan posisi yang berubah-ubah */}
          {step < 6 && (
            <button
              onClick={handleNo}
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${Math.max(0.5, 1 - step * 0.1)})`,
              }}
              className="absolute bg-gradient-to-r from-gray-300 to-gray-400 text-gray-700 px-4 md:px-6 py-2 md:py-3 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl font-semibold text-sm md:text-base whitespace-nowrap hover:scale-105 active:scale-95"
            >
              {noTexts[step]}
            </button>
          )}

          {/* Yes Button - yang makin gede */}
          <button
            onClick={handleYes}
            style={{
              transform: `scale(${1 + step * 0.15})`,
            }}
            className="bg-gradient-to-r from-pink-500 via-pink-600 to-purple-600 text-white px-6 md:px-10 py-3 md:py-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 font-bold text-base md:text-lg whitespace-nowrap animate-pulse-soft relative overflow-hidden group"
          >
            {/* Shine Effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></span>
            <span className="relative z-10">{yesTexts[step]}</span>
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="mt-8 md:mt-12 flex justify-center gap-2">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === step
                  ? "w-8 bg-gradient-to-r from-pink-500 to-purple-500"
                  : "w-2 bg-pink-300"
              }`}
            />
          ))}
        </div>

        {/* Bottom Message */}
        {confetti && (
          <div className="mt-8 animate-fade-in">
            <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              Aku tau kok kamu sayang aku!
              <span className="text-white">💖</span>
            </p>
            <p className="text-pink-500 mt-2 text-sm md:text-base">
              Tunggu sebentar ya sayang...
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          10%,
          30%,
          50%,
          70%,
          90% {
            transform: translateX(-5px);
          }
          20%,
          40%,
          60%,
          80% {
            transform: translateX(5px);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-soft {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s ease infinite;
        }

        .animate-shake {
          animation: shake 0.5s;
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }

        .animate-pulse-soft {
          animation: pulse-soft 2s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
      `}</style>
    </div>
  );
}
