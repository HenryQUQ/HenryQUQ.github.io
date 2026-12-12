"use client";

import { useEffect, useState } from "react";
import { profile } from "@/src/data/site";
import { InkButton } from "./ink-button";

const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  hour: "2-digit",
  minute: "2-digit",
});

function Skyline({ time }: { time: string }) {
  const [hour, minute] = time.split(":").map(Number);
  const night = time && (hour >= 19 || hour < 6);

  return (
    <svg
      className="skyline"
      viewBox="0 0 392 102"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Roofs and the curved facade of the Bullring */}
      <path d="M2 94q18-2 27-1l2-7 6-3 4 1 6-8 4 5 3-1 1 11M25 91l6-3m4-2 3-1m9-2v4m4-1v4M54 94c5-8-3-16 9-22 10-6 18-6 25-4l14 7M53 93l40-1" />
      <path
        strokeDasharray=".4 4"
        strokeWidth="1.8"
        d="M56 78l35-6M57 82l37-5M57 86l36-4M58 90l32-3"
      />
      {/* Rotunda */}
      <path d="M76 67l-.4-22q12-6 26-1l.3 47M75 45q13 5 28-.6m-27 4q13 4 26-.6M79 43v-3q12-4 20-.4v3M80 50l.4 15m4-15 .5 17M89 50v19M94 50l-.3 20m4-21v22M91 93l-.2-19 18-1v20M94 78h11m-11 4h9m-8 4h5" />
      <path
        strokeWidth=".8"
        d="M77 54q13 3 24-.2m-24 5q13 2 24-.7M77 63q11 2 24-.4m-15 5 16-.5"
      />
      {/* Old Joe, including working clock hands */}
      <path d="M109 93l2-51-2-2 1-14 7-14 7 14 1 14-2 2 2 51m-19 0 24-.3M108 26l18-.4M108 29l18-.5m-17 11.2 16-.5m-15 5 14-.3m-7-32V6m-2 3h4M114 25l3-12 3 12M114 59l-.8 27m7-28 .6 28M117 67v20" />
      <circle cx="117" cy="51" r="5.1" />
      <path
        d="M113 37v-4q.4-4 1.5 0v4m2 0v-4q.5-4 1.5 0v4m2 0v-4q.5-4 1.5 0v4"
        strokeWidth=".95"
      />
      {time && (
        <>
          <path
            d="M117 51v-3"
            transform={`rotate(${hour * 30 + minute / 2} 117 51)`}
          />
          <path d="M117 51v-4" transform={`rotate(${minute * 6} 117 51)`} />
        </>
      )}
      {/* The domed Aston Webb building */}
      <path d="M125 78l8-9h8q1-12 11-16l.4-6h4l.4 6q11 5 11 16h6l8 8h6l.3 15M138 70l33-1m-31 6v17m29-17v16m-25-21q0-12 10-17m0-5v-6m0 12q7 3 10 15M141 74l14-5 14 5-28 1M125 79l14-.7m31 0 16-.6M132 92v-8q1-4 3 0v8m10 0V81q1-5 3 0v11m4 0V81q2-6 4 0v11m5 0V81q2-5 3 0v11m9 0v-9m4 1v7m5-8v9M127 93l64-.5" />
      {/* Tiers and rings of the Library of Birmingham */}
      <path d="M185 68l38-2 20 3-1 12-56 1zm5 0V57l31-2 15 2v10m-10-11v-6q-10-4-19 0v5M223 66l-.4 14M191 83v9m4-9v9m36-10v10m5-10v10M200 93l38-1" />
      <g strokeWidth=".83">
        {Array.from({ length: 7 }, (_, index) => (
          <circle
            key={index}
            cx={191 + 7.4 * index}
            cy={74.5 - index * 0.18}
            r="4.9"
          />
        ))}
        <path d="M192 58l9 8 9-9 8 8 8-9 8 10M192 67l9-10 9 8 8-9 10 10 6-8" />
      </g>
      {/* BT Tower and the rooftops leading out to the right */}
      <path d="M243 91l6-3-.3-17 8-.2 1-36h-2v-4h2l-.3-5h-2l1-4 1-1 1-9 4-.5.8 9h1.7l-.3 5h-2l1 5 2 .3-.3 4h-2l1.1 39M260 12V3m-4 19h9m-8 4 7-1m-7 6h8m-8 4 7-.8m-4 4 .6 34m-10 4h3m-3 4h3m-4 4h5M256 93V75l15-2 5 3v16m-5-17v14m-11-10h6m-6 4h7m-7 4h3" />
      <path d="M269 73l.4-12h8l.6 21 7-.5 1-12 5-4 3-13 3.5 13 6 5v20m-17-21 17-.2M291 78q2-7 4 0v4m4-6v6M304 88l8-10 6 8 9-12 10 12h4l2-7 4 1-.2 6 9 5m-46-4v4m13-8 .4 7m4-9v9m4-6v6m-53 3q48-2 102 1M63 98l100-.5m-73 3 91-1M222 97l123-1m-92 3 42-.4" />
      {night ? (
        <g className="moonlight" strokeWidth="1.7">
          <path d="M46 21c-15 0-16 23 0 23 5 0 10-3 11-8-10 4-18-8-11-15Z" />
          <path d="M16 47q5 0 6-6 0 6 6 6-6 0-6 6-1-6-6-6ZM62 16v8m-4-4h8M51 54v6m-3-3h6" />
          <path
            stroke="#cd8531"
            strokeWidth="2.4"
            d="M82 56v2m5 3v2m9-8v2m58 26v4m7-4v4m93-10v2m16 3v2m29-4v2m-8 2v2"
          />
        </g>
      ) : (
        <g className="sky-birds" strokeWidth="1.7">
          <path d="M23 49q5-1 8 3 1-6 8-8M45 35q4 0 6 3 2-5 6-5M51 54q3 0 5 3 1-4 5-4" />
        </g>
      )}
      <g className="city-bus" strokeWidth="1.9">
        <path
          d="M1 91 3 65Q4 60 10 60H54Q58 60 58 65V91H1Z"
          fill="var(--paper)"
        />
        <path d="M4 73h54m-55 3h55M3 85h10v-9m3 1v13m8-13v13m2-6h31M12 64v9m11-9v9m11-9v9m11-9v9M34 76v8m11-8v8" />
        <path fill="currentColor" d="M4 86h8v4H4zm21 0h32v4H25z" />
        <g fill="var(--paper)" strokeWidth="3.8">
          <circle cx="11" cy="91" r="3.4" />
          <circle cx="47" cy="91" r="3.4" />
        </g>
        <path d="M63 81h10m-8 5h17" />
      </g>
    </svg>
  );
}

export function Birmingham() {
  const [time, setTime] = useState("");
  useEffect(() => {
    let timer: number;
    function tick() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      const now = Date.now();
      setTime(localTime.format(now));
      timer = window.setTimeout(tick, 60000 - (now % 60000));
    }
    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);

  return (
    <div className="birmingham">
      <InkButton
        className="skyline-trip"
        label="Take the bus across Birmingham"
      >
        <Skyline time={time} />
      </InkButton>
      <span>{profile.location}</span>
      {time && <time dateTime={time}>{time}</time>}
    </div>
  );
}
