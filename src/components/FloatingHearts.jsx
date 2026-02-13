export default function FloatingHearts() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(25)].map((_, i) => (
        <span
          key={i}
          className="absolute animate-bounce text-pink-200"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${12 + Math.random() * 25}px`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}
