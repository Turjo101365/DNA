/** The line that connects a base with its card. */
export function LeaderLine({ activeBase, lineAnchorX, lineAnchorY }) {
  return (
    <svg className="fixed inset-0 pointer-events-none z-40 w-full h-full">
      <defs>
        <filter id="neon-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Reticle anchor at nucleotide screen position */}
      <circle
        cx={activeBase.clientX}
        cy={activeBase.clientY}
        r="11"
        fill="none"
        stroke={activeBase.color}
        strokeWidth="1.5"
        strokeDasharray="3 2"
        filter="url(#neon-glow)"
      />
      <circle
        cx={activeBase.clientX}
        cy={activeBase.clientY}
        r="4"
        fill={activeBase.color}
        filter="url(#neon-glow)"
      />

      {/* Glowing connector line to Card */}
      <line
        x1={activeBase.clientX}
        y1={activeBase.clientY}
        x2={lineAnchorX}
        y2={lineAnchorY}
        stroke={activeBase.color}
        strokeWidth="1.5"
        strokeDasharray="4 3"
        opacity="0.8"
        filter="url(#neon-glow)"
      />
      <circle
        cx={lineAnchorX}
        cy={lineAnchorY}
        r="3.5"
        fill={activeBase.color}
      />
    </svg>
  );
}
