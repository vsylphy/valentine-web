export default function ConfettiHearts() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(40)].map((_, i) => (
        <span
          key={i}
          className="absolute text-white animate-ping"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        >
          💖
        </span>
      ))}
    </div>
  );
}
