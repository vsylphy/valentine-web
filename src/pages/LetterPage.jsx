import { useEffect, useState } from "react";
import foto1 from "../assets/foto1.jpeg";
import foto2 from "../assets/foto2.jpeg";
import foto3 from "../assets/foto3.jpeg";
import foto4 from "../assets/foto4.jpeg";
import foto5 from "../assets/foto5.jpg";
import foto6 from "../assets/foto6.jpg";

export default function LetterPage() {
  const [open, setOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (open) {
      const modalTimer = setTimeout(() => setShowModal(true), 1500);
      return () => clearTimeout(modalTimer);
    }
  }, [open]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-pink-300 via-pink-400 to-pink-500 px-4 py-12">
      {/* ENVELOPE SECTION */}
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="relative w-full max-w-lg mb-8">
          {/* ENVELOPE CONTAINER */}
          <div className="relative w-full aspect-[3/2]">
            {/* BACK OF ENVELOPE */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-pink-600 rounded-lg shadow-2xl" />

            {/* ENVELOPE FLAP */}
            <div
              className={`absolute top-0 left-0 w-full h-1/2 bg-gradient-to-br from-pink-500 to-pink-700 rounded-t-lg shadow-lg transition-all duration-1000 ease-in-out origin-top z-30`}
              style={{
                clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                transform: open ? "rotateX(-180deg)" : "rotateX(0deg)",
                transformStyle: "preserve-3d",
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-script text-2xl">💌</span>
              </div>
            </div>

            {/* LETTER PEEKING OUT */}
            <div
              className={`absolute left-1/2 top-1/2 -translate-x-1/2 w-[85%] bg-gradient-to-br from-white to-pink-50 rounded-lg shadow-2xl transition-all duration-1000 ease-out z-20 cursor-pointer ${
                open ? "-translate-y-[120%] scale-105" : "-translate-y-1/2"
              }`}
              onClick={() => open && setShowModal(true)}
            >
              <div className="p-6 text-center">
                <h2 className="text-pink-600 text-xl font-bold">
                  Untuk Sayangggku Cici 💖
                </h2>
                <p className="text-sm text-gray-500 mt-2">
                  {open ? "Klik untuk membaca →" : ""}
                </p>
              </div>
            </div>

            {/* FRONT POCKET */}
            <div className="absolute bottom-0 left-0 w-full h-[55%] bg-gradient-to-br from-pink-500 to-pink-700 rounded-b-lg z-10" />
          </div>
        </div>

        {/* SCROLL INDICATOR */}
        <div
          className={`text-center text-white transition-all duration-1000 ${
            open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h3 className="text-xl font-semibold mb-2 animate-bounce">
            Scroll ke bawah ya sayangg 💕
          </h3>
          <p className="opacity-90 text-sm">
            Aku harap surat ini bisa bikin kamu senyum hari ini
          </p>
          <div className="mt-4 animate-bounce">
            <svg
              className="w-6 h-6 mx-auto text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* MODAL SURAT */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className={`bg-gradient-to-br from-white to-pink-50 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto transform transition-all duration-500 ${
              showModal ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <div className="sticky top-0 bg-gradient-to-b from-pink-100 to-transparent p-4 flex justify-end z-10">
              <button
                onClick={() => setShowModal(false)}
                className="bg-pink-500 hover:bg-pink-600 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
              >
                ✕
              </button>
            </div>

            {/* LETTER CONTENT */}
            <div className="px-8 pb-8 -mt-4">
              <div className="text-center mb-8">
                <h2 className="text-pink-600 text-3xl font-bold mb-3">
                  Untuk Sayanggku Cantikkkuu 💖
                </h2>
                <div className="w-20 h-1 bg-pink-400 mx-auto rounded-full"></div>
              </div>

              <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                <p>
                  Hai sayanggg... Maaf ya hari ini aku belum bisa kasih apa-apa
                  yang spesial. Tapi satu hal yang selalu aku punya adalah rasa
                  sayang yang tulus buat kamu.
                </p>

                <p>
                  Terima kasih sudah sabar sama aku. Terima kasih sudah tetap di
                  sini. Kamu adalah rumah, kamu adalah tenang, dan masa depan
                  yang ingin aku perjuangkan.
                </p>

                <p>
                  Aku mungkin belum sempurna, tapi aku selalu memilih kamu. Hari
                  ini, besok, dan selamanya 🤍
                </p>
              </div>

              <div className="mt-8 text-right border-t border-pink-200 pt-6">
                <p className="text-pink-500 font-semibold italic text-lg">
                  Dengan cinta,
                </p>
                <p className="text-pink-600 font-bold text-2xl mt-2">
                  Sayangmu ❤️
                </p>
              </div>

              {/* DECORATIVE HEARTS */}
              <div className="flex justify-center gap-3 mt-8 text-3xl">
                <span className="animate-pulse">💗</span>
                <span
                  className="animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                >
                  💖
                </span>
                <span
                  className="animate-pulse"
                  style={{ animationDelay: "0.4s" }}
                >
                  💕
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PHOTO GALLERY SECTION */}
      <div className="max-w-4xl mx-auto py-16 space-y-12">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          poto pap sama poto kita 📸
        </h2>

        {/* POLAROID GRID */}
        <div className="grid grid-cols-2 gap-6 md:gap-8">
          {/* Photo 1 */}
          <div
            className="group cursor-pointer"
            style={{
              animation: "float 3s ease-in-out infinite",
            }}
          >
            <div className="bg-white p-4 shadow-2xl transform -rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-500">
              <div className="w-full aspect-square bg-gradient-to-br from-pink-200 to-purple-200 mb-3 flex items-center justify-center text-gray-400 overflow-hidden">
                <img
                  src={foto1}
                  alt="Moment pertama kita"
                  className="w-full h-full object-cover rounded-sm transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <p className="text-center text-gray-700 text-lg">
                Moment pertama kita ✨
              </p>
            </div>
          </div>

          {/* Photo 2 */}
          <div
            className="group cursor-pointer"
            style={{
              animation: "float 3s ease-in-out infinite 0.5s",
            }}
          >
            <div className="bg-white p-4 shadow-2xl transform rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500">
              <div className="w-full aspect-square bg-gradient-to-br from-blue-200 to-pink-200 mb-3 flex items-center justify-center text-gray-400 overflow-hidden">
                <img
                  src={foto2}
                  alt="Moment pertama kita"
                  className="w-full h-full object-cover rounded-sm transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <p className="text-center text-gray-700 text-lg">
                Kebersamaan kita 💕
              </p>
            </div>
          </div>

          {/* Photo 3 */}
          <div
            className="group cursor-pointer"
            style={{
              animation: "float 3s ease-in-out infinite 1s",
            }}
          >
            <div className="bg-white p-4 shadow-2xl transform -rotate-1 hover:rotate-0 hover:scale-105 transition-all duration-500">
              <div className="w-full aspect-square bg-gradient-to-br from-yellow-200 to-pink-200 mb-3 flex items-center justify-center text-gray-400 overflow-hidden">
                <img
                  src={foto3}
                  alt="Moment pertama kita"
                  className="w-full h-full object-cover rounded-sm transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <p className="text-center text-gray-700 text-lg">
                Pap si cantikkkkkk 😊
              </p>
            </div>
          </div>

          {/* Photo 4 */}
          <div
            className="group cursor-pointer"
            style={{
              animation: "float 3s ease-in-out infinite 1.5s",
            }}
          >
            <div className="bg-white p-4 shadow-2xl transform rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-500">
              <div className="w-full aspect-square bg-gradient-to-br from-green-200 to-blue-200 mb-3 flex items-center justify-center text-gray-400 overflow-hidden">
                <img
                  src={foto4}
                  alt="Moment pertama kita"
                  className="w-full h-full object-cover rounded-sm transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <p className="text-center text-gray-700 text-lg">
                Sayangggku Badas Mode❤️‍🔥❤️‍🔥
              </p>
            </div>
          </div>
        </div>

        {/* Photo 5 */}
        <div
          className="group cursor-pointer"
          style={{
            animation: "float 3s ease-in-out infinite 2s",
          }}
        >
          <div className="bg-white p-4 shadow-2xl transform -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500">
            <div className="w-full aspect-square mb-3 overflow-hidden">
              <img
                src={foto5}
                alt="Moment indah kita"
                className="w-full h-full object-cover rounded-sm transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <p className="text-center text-gray-700 text-lg">
              melet pap pertama 😖
            </p>
            +
          </div>
        </div>

        {/* Photo 6 */}
        <div
          className="group cursor-pointer"
          style={{
            animation: "float 3s ease-in-out infinite 2.5s",
          }}
        >
          <div className="bg-white p-4 shadow-2xl transform rotate-2 hover:rotate-0 hover:scale-105 transition-all duration-500">
            <div className="w-full aspect-square mb-3 overflow-hidden">
              <img
                src={foto6}
                alt="Moment spesial kita"
                className="w-full h-full object-cover rounded-sm transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <p className="text-center text-gray-700 text-lg">
              Dia jadi harlet quin gess🤩💖
            </p>
          </div>
        </div>

        {/* FLOATING HEARTS DECORATION */}
        <div className="relative h-32 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center gap-8">
            <span
              className="text-4xl animate-pulse"
              style={{ animationDelay: "0s" }}
            >
              💗
            </span>
            <span
              className="text-5xl animate-pulse"
              style={{ animationDelay: "0.3s" }}
            >
              💖
            </span>
            <span
              className="text-4xl animate-pulse"
              style={{ animationDelay: "0.6s" }}
            >
              💕
            </span>
            <span
              className="text-5xl animate-pulse"
              style={{ animationDelay: "0.9s" }}
            >
              💓
            </span>
          </div>
        </div>

        {/* CLOSING MESSAGE */}
        <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-8 text-center text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-4">
            Terima kasih sudah menjadi bagian dari hidupku 🌸
          </h3>
          <p className="text-lg opacity-90">
            Setiap hari bersamamu adalah hadiah terindah ✨
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
}
