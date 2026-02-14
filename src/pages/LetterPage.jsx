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
    <div className="w-full min-h-screen px-4 py-12 bg-gradient-to-b from-pink-300 via-pink-400 to-pink-500">
      {/* ENVELOPE SECTION */}
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="relative w-full max-w-lg mb-8">
          {/* ENVELOPE CONTAINER */}
          <div className="relative w-full aspect-[3/2]">
            {/* BACK OF ENVELOPE */}
            <div className="absolute inset-0 rounded-lg shadow-2xl bg-gradient-to-br from-pink-400 to-pink-600" />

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
                <span className="text-2xl text-white font-script">💌</span>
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
                <h2 className="text-xl font-bold text-pink-600">
                  Untuk Sayangggku Cici 💖
                </h2>
                <p className="mt-2 text-sm text-gray-500">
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
          <h3 className="mb-2 text-xl font-semibold animate-bounce">
            Scroll ke bawah ya sayangg 💕
          </h3>
          <p className="text-sm opacity-90">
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className={`bg-gradient-to-br from-white to-pink-50 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto transform transition-all duration-500 ${
              showModal ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <div className="sticky top-0 z-10 flex justify-end p-4 bg-gradient-to-b from-pink-100 to-transparent">
              <button
                onClick={() => setShowModal(false)}
                className="flex items-center justify-center w-10 h-10 text-white transition-all duration-300 bg-pink-500 rounded-full shadow-lg hover:bg-pink-600 hover:scale-110"
              >
                ✕
              </button>
            </div>

            {/* LETTER CONTENT */}
            <div className="px-8 pb-8 -mt-4">
              <div className="mb-8 text-center">
                <h2 className="mb-3 text-3xl font-bold text-pink-600">
                  Untuk Sayanggku Cantikkkuu 💖
                </h2>
                <div className="w-20 h-1 mx-auto bg-pink-400 rounded-full"></div>
              </div>

              <div className="space-y-6 text-lg leading-relaxed text-gray-700">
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

              <div className="pt-6 mt-8 text-right border-t border-pink-200">
                <p className="text-lg italic font-semibold text-pink-500">
                  Dengan cinta,
                </p>
                <p className="mt-2 text-2xl font-bold text-pink-600">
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
      <div className="max-w-4xl py-16 mx-auto space-y-12">
        <h2 className="mb-12 text-3xl font-bold text-center text-white">
          poto pap sama poto kita 📸
        </h2>

        {/* POLAROID GRID */}
        <div className="grid grid-cols-2 gap-6 md:gap-8">
          {/* Photo 1 */}
          <div
            className="cursor-pointer group"
            style={{
              animation: "float 3s ease-in-out infinite",
            }}
          >
            <div className="p-4 transition-all duration-500 transform bg-white shadow-2xl -rotate-2 hover:rotate-0 hover:scale-105">
              <div className="flex items-center justify-center w-full mb-3 overflow-hidden text-gray-400 aspect-square bg-gradient-to-br from-pink-200 to-purple-200">
                <img
                  src={foto1}
                  alt="Moment pertama kita"
                  className="object-cover w-full h-full transition-transform duration-500 rounded-sm group-hover:scale-110"
                />
              </div>
              <p className="text-lg text-center text-gray-700">
                Moment pertama kita ✨
              </p>
            </div>
          </div>

          {/* Photo 2 */}
          <div
            className="cursor-pointer group"
            style={{
              animation: "float 3s ease-in-out infinite 0.5s",
            }}
          >
            <div className="p-4 transition-all duration-500 transform bg-white shadow-2xl rotate-3 hover:rotate-0 hover:scale-105">
              <div className="flex items-center justify-center w-full mb-3 overflow-hidden text-gray-400 aspect-square bg-gradient-to-br from-blue-200 to-pink-200">
                <img
                  src={foto2}
                  alt="Moment pertama kita"
                  className="object-cover w-full h-full transition-transform duration-500 rounded-sm group-hover:scale-110"
                />
              </div>
              <p className="text-lg text-center text-gray-700">
                Kebersamaan kita 💕
              </p>
            </div>
          </div>

          {/* Photo 3 */}
          <div
            className="cursor-pointer group"
            style={{
              animation: "float 3s ease-in-out infinite 1s",
            }}
          >
            <div className="p-4 transition-all duration-500 transform bg-white shadow-2xl -rotate-1 hover:rotate-0 hover:scale-105">
              <div className="flex items-center justify-center w-full mb-3 overflow-hidden text-gray-400 aspect-square bg-gradient-to-br from-yellow-200 to-pink-200">
                <img
                  src={foto3}
                  alt="Moment pertama kita"
                  className="object-cover w-full h-full transition-transform duration-500 rounded-sm group-hover:scale-110"
                />
              </div>
              <p className="text-lg text-center text-gray-700">
                Pap si cantikkkkkk 😊
              </p>
            </div>
          </div>

          {/* Photo 4 */}
          <div
            className="cursor-pointer group"
            style={{
              animation: "float 3s ease-in-out infinite 1.5s",
            }}
          >
            <div className="p-4 transition-all duration-500 transform bg-white shadow-2xl rotate-2 hover:rotate-0 hover:scale-105">
              <div className="flex items-center justify-center w-full mb-3 overflow-hidden text-gray-400 aspect-square bg-gradient-to-br from-green-200 to-blue-200">
                <img
                  src={foto4}
                  alt="Moment pertama kita"
                  className="object-cover w-full h-full transition-transform duration-500 rounded-sm group-hover:scale-110"
                />
              </div>
              <p className="text-lg text-center text-gray-700">
                Sayangggku Badas Mode❤️‍🔥❤️‍🔥
              </p>
            </div>
          </div>
        </div>

        {/* Photo 5 */}
        <div
          className="cursor-pointer group"
          style={{
            animation: "float 3s ease-in-out infinite 2s",
          }}
        >
          <div className="p-4 transition-all duration-500 transform bg-white shadow-2xl -rotate-3 hover:rotate-0 hover:scale-105">
            <div className="w-full mb-3 overflow-hidden aspect-square">
              <img
                src={foto5}
                alt="Moment indah kita"
                className="object-cover w-full h-full transition-transform duration-500 rounded-sm group-hover:scale-110"
              />
            </div>
            <p className="text-lg text-center text-gray-700">
              melet pap pertama 😖
            </p>
            +
          </div>
        </div>

        {/* Photo 6 */}
        <div
          className="cursor-pointer group"
          style={{
            animation: "float 3s ease-in-out infinite 2.5s",
          }}
        >
          <div className="p-4 transition-all duration-500 transform bg-white shadow-2xl rotate-2 hover:rotate-0 hover:scale-105">
            <div className="w-full mb-3 overflow-hidden aspect-square">
              <img
                src={foto6}
                alt="Moment spesial kita"
                className="object-cover w-full h-full transition-transform duration-500 rounded-sm group-hover:scale-110"
              />
            </div>
            <p className="text-lg text-center text-gray-700">
              Dia jadi harley quin gess🤩💖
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
        <div className="p-8 text-center text-white bg-white shadow-xl bg-opacity-20 backdrop-blur-sm rounded-2xl">
          <h3 className="mb-4 text-2xl font-bold">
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
