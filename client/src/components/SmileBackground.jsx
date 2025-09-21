
const SmileBackground = ({ count = 25 }) => {
  const smiles = Array.from({ length: count });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {smiles.map((_, i) => {
        const left = Math.random() * 100; // % from left
        const delay = Math.random() * 10; // seconds
        const duration = 5 + Math.random() * 5; // seconds
        return (
          <span
            key={i}
            className="smile"
            style={{
              left: `${left}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          >
            😁
          </span>
        );
      })}
    </div>
  );
};

export default SmileBackground;
