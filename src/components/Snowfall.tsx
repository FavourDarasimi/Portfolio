import { useMemo, type CSSProperties } from "react";

type SnowflakeStyle = CSSProperties & {
  "--snow-duration": string;
  "--snow-delay": string;
  "--snow-drift": string;
  "--snow-rotation": string;
};

const Snowfall = () => {
  const snowflakes = useMemo(
    () =>
      Array.from({ length: 48 }, (_, index) => {
        const duration = 12 + Math.random() * 16;

        return {
          id: index,
          left: Math.random() * 100,
          size: 12 + Math.random() * 10,
          opacity: 0.5 + Math.random() * 0.45,
          style: {
            "--snow-duration": `${duration}s`,
            "--snow-delay": `${-Math.random() * duration}s`,
            "--snow-drift": `${Math.random() * 40 - 20}px`,
            "--snow-rotation": `${Math.random() * 120 - 60}deg`,
          } satisfies SnowflakeStyle,
        };
      }),
    [],
  );

  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map(({ id, left, size, opacity, style }) => (
        <span
          key={id}
          className="snowflake"
          style={{ ...style, left: `${left}%`, width: size, height: size, opacity }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 1v22m0-22L9 4m3-3 3 3m-3 19-3-3m3 3 3-3M2.5 6.5l19 11m-19-11 4-.2m-4 .2 1 4m18 7.5-4 .2m4-.2-1-4M21.5 6.5l-19 11m19-11-4-.2m4 .2-1 4m-18 7.5 4 .2m-4-.2 1-4" />
          </svg>
        </span>
      ))}
    </div>
  );
};

export default Snowfall;
