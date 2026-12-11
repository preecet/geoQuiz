import React from 'react';

interface FossilRangeDiagramProps {
  revealOverlap: boolean;
}

/**
 * Self-contained SVG reconstruction of Figure 12.7 (biostratigraphic range chart)
 * Species A: 480 – 459 Ma
 * Species B: 493 – 478 Ma
 * Species C: 500 – 466 Ma
 * Concurrent range of A & C: 480 – 466 Ma
 */
export const FossilRangeDiagram: React.FC<FossilRangeDiagramProps> = ({ revealOverlap }) => {
  // Map age (Ma) to Y coordinate: 455 Ma at top (y=36), 505 Ma at bottom (y=236) => 4px per Ma
  const ageToY = (ma: number) => 36 + (ma - 455) * 4;

  const ticks = [455, 460, 465, 470, 475, 480, 485, 490, 495, 500, 505];

  const species = [
    { label: 'Species A', start: 480, end: 459, x: 145, color: '#0f766e' },
    { label: 'Species B', start: 493, end: 478, x: 245, color: '#78716c' },
    { label: 'Species C', start: 500, end: 466, x: 345, color: '#b45309' },
  ];

  const overlapTop = ageToY(466);
  const overlapBottom = ageToY(480);

  return (
    <div className="my-4 rounded-xl border border-stone-200 bg-stone-50/80 p-4">
      <div className="mb-2 flex items-center justify-between text-xs font-medium text-stone-600">
        <span>Figure 12.7 — Fossil Stratigraphic Range Chart (Ma = millions of years ago)</span>
        <span className="font-mono text-[11px] text-stone-500">Younger ↑ &nbsp;|&nbsp; Older ↓</span>
      </div>
      <svg
        viewBox="0 0 440 264"
        className="mx-auto h-auto w-full max-w-[460px]"
        role="img"
        aria-label="Biostratigraphic range chart for Species A (480 to 459 Ma), Species B (493 to 478 Ma), and Species C (500 to 466 Ma)"
      >
        {/* Horizontal gridlines */}
        {ticks.map((ma) => {
          const y = ageToY(ma);
          const isMajor = ma % 10 === 0;
          return (
            <g key={ma}>
              <line
                x1={68}
                y1={y}
                x2={415}
                y2={y}
                stroke={isMajor ? '#d6d3d1' : '#e7e5e4'}
                strokeWidth={isMajor ? 1 : 0.75}
                strokeDasharray={isMajor ? undefined : '3 3'}
              />
              {isMajor && (
                <text
                  x={58}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-stone-600 font-mono text-[11px]"
                >
                  {ma}
                </text>
              )}
            </g>
          );
        })}

        {/* Y-axis line & label */}
        <line x1={68} y1={28} x2={68} y2={244} stroke="#78716c" strokeWidth={1.5} />
        <text
          x={18}
          y={140}
          transform="rotate(-90 18 140)"
          textAnchor="middle"
          className="fill-stone-600 text-[11px] font-semibold"
        >
          Age (million years ago)
        </text>

        {/* Highlight concurrent range of A & C once answered */}
        {revealOverlap && (
          <g>
            <rect
              x={70}
              y={overlapTop}
              width={344}
              height={overlapBottom - overlapTop}
              fill="#0d9488"
              fillOpacity={0.14}
              stroke="#0d9488"
              strokeWidth={1.25}
              strokeDasharray="4 3"
            />
            <text
              x={408}
              y={(overlapTop + overlapBottom) / 2 + 4}
              textAnchor="end"
              className="fill-teal-800 font-mono text-[10px] font-semibold"
            >
              A + C overlap: 466–480 Ma
            </text>
          </g>
        )}

        {/* Species bars */}
        {species.map((sp) => {
          const yTop = ageToY(sp.end);
          const yBottom = ageToY(sp.start);
          return (
            <g key={sp.label}>
              {/* Header */}
              <text
                x={sp.x}
                y={20}
                textAnchor="middle"
                className="fill-stone-800 text-[12px] font-semibold"
              >
                {sp.label}
              </text>
              {/* Range bar */}
              <rect
                x={sp.x - 10}
                y={yTop}
                width={20}
                height={yBottom - yTop}
                rx={4}
                fill={sp.color}
                fillOpacity={0.85}
              />
              {/* End-cap labels */}
              <text
                x={sp.x + 15}
                y={yTop + 4}
                className="fill-stone-700 font-mono text-[10px] font-medium"
              >
                {sp.end}
              </text>
              <text
                x={sp.x + 15}
                y={yBottom + 4}
                className="fill-stone-700 font-mono text-[10px] font-medium"
              >
                {sp.start}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
