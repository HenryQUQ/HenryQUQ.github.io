// Lettering drawn for the site. The long exit stroke crosses back under “Qu”.
export function Wordmark({ trace = false }: { trace?: boolean }) {
  return (
    <svg
      className="wordmark"
      viewBox="0 0 170 66"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3.2"
    >
      <g transform="rotate(-6 85 33)">
        <Letters />
        {trace && (
          <g className="ink-trace">
            <Letters />
          </g>
        )}
      </g>
    </svg>
  );
}

function Letters() {
  return (
    <>
      <path
        pathLength="1"
        d="M4 23C12 14 23 7 23 11C23 15 9 49 10 48L16 39M2 35Q16 29 40 24M46 5C39 14 23 51 27 48L35 40"
      />
      <path
        pathLength="1"
        d="M34 39C45 36 51 26 46 27C42 27 34 42 42 42C48 42 54 33 58 27L51 42C57 34 66 25 66 28C66 32 58 44 65 40L77 27L71 41C75 34 83 24 85 27L85 30"
      />
      <path
        pathLength="1"
        d="M92 28C78 52 94 38 103 27C99 42 75 70 72 58C70 51 92 41 111 37"
      />
      <path
        pathLength="1"
        d="M126 16C120 17 108 31 112 39C117 48 141 26 139 13C138 6 122 13 119 23M119 33C134 47 142 45 160 43M145 28C134 48 148 36 155 26C150 40 151 41 166 31"
      />
      <path
        pathLength="1"
        strokeWidth="2.1"
        d="M51 55Q107 43 147 48Q135 49 116 53"
      />
    </>
  );
}
