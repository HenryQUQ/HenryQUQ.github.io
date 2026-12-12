import { InkButton } from "./ink-button";

export function Nickname({ name }: { name: string }) {
  return (
    <InkButton
      className="nickname"
      label={`${name} · Show the face in HenryQUQ`}
    >
      <strong>
        {name}
        <svg className="name-stroke" viewBox="0 0 96 12" aria-hidden="true">
          <path d="M2 8C17 3 54 1 93 4C71 4 34 6 20 10" />
        </svg>
      </strong>
      <svg
        className="quq"
        viewBox="0 0 84 50"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M24 12C12 9 9 32 20 32S37 12 24 12ZM23 28l5 9M37 23c-3 16 11 16 12 1M65 12C53 10 49 31 60 31S77 11 65 12ZM63 27l5 9" />
        <path d="M5 13 2 9m7-1L8 2m67 4 3-4m-1 11 5-2" strokeWidth="2" />
        <path
          d="M10 36l-3 5m9-5-3 5m62-7-3 5m9-5-3 5"
          stroke="#c05847"
          strokeWidth="2.5"
        />
      </svg>
    </InkButton>
  );
}

// The egret in the first VisualSplit experiment, in the same ink as the skyline.
export function Egret() {
  return (
    <InkButton className="egret" label="Let the egret go fishing">
      <svg
        viewBox="0 0 94 95"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className="egret-feathers">
          <path d="M6 25l19-12c5-8 18-9 21 0 4 10-7 17-6 23 0 7 24 4 37 24l5 5-11-1 3 3-14-3C43 70 24 54 29 40c2-8 13-16 10-22-2-4-6 0-12-1L6 25Z" />
          <path d="M24 14l4 3m12-7q8-4 14-3m-12 6q8-4 17-1M35 21c-3 7-11 9-10 16m13-12c-7 12-10 21 0 30M39 45c15-5 29 14 36 17m-29-8c6 8 15 6 24 10m-25-15q9 2 17 9" />
          <circle cx="31" cy="13" r="1.6" fill="currentColor" stroke="none" />
        </g>
        <path
          className="egret-legs"
          d="M49 64l-1 9 2 13-9 2m9-2 4 1m0-23 2 8-12 3 1 6"
        />
        <g className="catch">
          <path
            d="M8 25c-8 8-5 14 1 18l-3 7 9-4-5-4c3-6 2-11-2-17Z"
            fill="#f9dcc5"
          />
          <circle cx="7.5" cy="31" r="1.3" stroke="none" fill="currentColor" />
          <path d="M15 56l2 4m-12-3-1 4m9 3v2" />
        </g>
        <path
          d="M20 88l17-.4m-2 4 42-2m-21-5 30 .4M6 84l20 1M14 81l-5-8q7 5 8 10m0-2q0-10 5-15m-3 16 6-6"
          strokeWidth="1.2"
        />
      </svg>
    </InkButton>
  );
}

export function PaperPlane() {
  return (
    <InkButton
      className="paper-plane"
      label="Send a paper plane to the first photograph"
      toggle
    >
      <svg
        viewBox="0 0 183 84"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className="loop-trail"
          strokeDasharray="4 5"
          strokeWidth="1.6"
          d="M3 65C34 83 93 75 89 52 86 36 63 49 75 63 84 74 109 69 125 50"
        />
        <path
          className="heart-trail"
          strokeDasharray="4 5"
          strokeWidth="1.7"
          d="M3 65Q22 74 45 60C69 42 83 47 73 33C66 22 52 32 54 44Q55 60 81 70C94 59 109 34 96 28 83 22 77 37 78 42Q87 74 125 50"
        />
        <path
          className="plane"
          strokeWidth="2"
          d="M110 28 177 6 158 61 135 42 162 17 129 38 110 28ZM129 38l2 19 4-15m-4 15 11-9"
        />
      </svg>
    </InkButton>
  );
}
