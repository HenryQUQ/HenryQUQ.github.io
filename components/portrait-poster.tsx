"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import {
  CSSProperties,
  PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { profile } from "@/src/data/site";
import { withBasePath } from "@/src/lib/site-config";
import { useReducedMotion } from "@/src/lib/use-reduced-motion";

const prints = [
  { id: "street", alt: `${profile.name} in a city street, wearing sunglasses` },
  { id: "night", alt: "Looking out across the lights of a busy crossing" },
  {
    id: "poster",
    alt: `A cut-out portrait of ${profile.name} against blue lettering`,
  },
];
const duration = 4500;

export function PortraitPoster() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const remaining = useRef(duration);
  const resetRequested = useRef(false);
  const pointerFrame = useRef(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) setPlaying(false);
  }, [reduceMotion]);

  useEffect(() => {
    const poster = posterRef.current;
    if (!poster) return;
    // Keep the same observer throughout the slide show. Starting playback
    // and turning a print shouldn't have to wait for a new intersection event.
    const bounds = poster.getBoundingClientRect();
    const height =
      Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0);
    setInView(height > 0 && height >= bounds.height * 0.2);
    const observer = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1];
        setInView(latest.isIntersecting && latest.intersectionRatio >= 0.2);
      },
      { threshold: 0.2 },
    );
    observer.observe(poster);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;
    let timer = 0;
    let startedAt = 0;
    let animation: Animation | null = null;
    if (resetRequested.current) {
      remaining.current = duration;
      resetRequested.current = false;
    }
    const stop = () => {
      if (timer) {
        window.clearTimeout(timer);
        timer = 0;
        remaining.current = Math.max(
          0,
          remaining.current - (performance.now() - startedAt),
        );
      }
      animation?.cancel();
      animation = null;
      progress.style.transform = `scaleX(${1 - remaining.current / duration})`;
    };
    const schedule = () => {
      stop();
      if (!playing || !inView || document.hidden) return;
      if (!reduceMotion)
        animation = progress.animate(
          [
            { transform: `scaleX(${1 - remaining.current / duration})` },
            { transform: "scaleX(1)" },
          ],
          { duration: remaining.current, easing: "linear", fill: "forwards" },
        );
      startedAt = performance.now();
      timer = window.setTimeout(() => {
        timer = 0;
        remaining.current = duration;
        setActive((current) => (current + 1) % prints.length);
      }, remaining.current);
    };
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("pagehide", stop);
    window.addEventListener("pageshow", schedule);
    schedule();
    return () => {
      stop();
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("pagehide", stop);
      window.removeEventListener("pageshow", schedule);
    };
  }, [active, playing, inView, reduceMotion]);

  useEffect(() => () => cancelAnimationFrame(pointerFrame.current), []);

  function resetDepth() {
    cancelAnimationFrame(pointerFrame.current);
    const root = rootRef.current;
    if (!root) return;
    ["person-x", "person-y", "type-x", "type-y"].forEach((key) =>
      root.style.setProperty(`--cq-${key}`, "0px"),
    );
  }

  function choose(index: number) {
    resetRequested.current = true;
    remaining.current = duration;
    if (progressRef.current) progressRef.current.style.transform = "scaleX(0)";
    setPlaying(false);
    setActive(index);
    resetDepth();
  }

  function moveDepth(event: PointerEvent<HTMLDivElement>) {
    if (
      reduceMotion ||
      prints[active].id !== "poster" ||
      event.pointerType !== "mouse"
    )
      return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = Math.max(
      -0.5,
      Math.min(0.5, (event.clientX - box.left) / box.width - 0.5),
    );
    const y = Math.max(
      -0.5,
      Math.min(0.5, (event.clientY - box.top) / box.height - 0.5),
    );
    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = requestAnimationFrame(() => {
      const root = rootRef.current;
      if (!root) return;
      root.style.setProperty("--cq-person-x", `${x * 16}px`);
      root.style.setProperty("--cq-person-y", `${y * 10}px`);
      root.style.setProperty("--cq-type-x", `${-x * 12}px`);
      root.style.setProperty("--cq-type-y", `${-y * 7}px`);
    });
  }

  const maskStyle = {
    "--portrait-mask": `url('${withBasePath("/images/portrait/person-matte.webp")}')`,
  } as CSSProperties;

  const move = (step: number) =>
    choose((active + step + prints.length) % prints.length);

  return (
    <figure
      ref={rootRef}
      className="portrait-poster"
      data-style={prints[active].id}
      data-playing={playing}
      style={maskStyle}
      onKeyDown={(event) => {
        switch (event.key) {
          case "ArrowRight":
            move(1);
            break;
          case "ArrowLeft":
            move(-1);
            break;
          case "Home":
            choose(0);
            break;
          case "End":
            choose(prints.length - 1);
            break;
          default:
            return;
        }
        event.preventDefault();
      }}
    >
      <div
        ref={posterRef}
        className="cq-poster"
        onPointerMove={moveDepth}
        onPointerLeave={resetDepth}
        onPointerCancel={resetDepth}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchStart={({ touches }) => {
          touch.current =
            touches.length === 1
              ? { x: touches[0].clientX, y: touches[0].clientY }
              : null;
        }}
        onTouchEnd={({ changedTouches }) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const dx = changedTouches[0].clientX - start.x;
          const dy = changedTouches[0].clientY - start.y;
          if (Math.abs(dx) > Math.max(36, Math.abs(dy))) move(dx > 0 ? -1 : 1);
        }}
      >
        {prints.map(({ id, alt }, index) => (
          <div
            key={id}
            className={`print print-${id}`}
            data-depth={(index + prints.length - active) % prints.length}
            role="img"
            aria-label={alt}
            aria-hidden={index !== active}
          >
            {id === "street" && (
              <Image
                src={withBasePath(profile.heroImage)}
                alt=""
                width={1800}
                height={1800}
                priority
                draggable={false}
              />
            )}
            {id === "night" && (
              <Image
                src={withBasePath(profile.heroBackgroundImageMobile)}
                alt=""
                width={1200}
                height={1586}
                priority
                draggable={false}
              />
            )}
            {id === "poster" && (
              <div className="portrait-art">
                <span>Qu</span>
                <div className="cq-person">
                  <Image
                    src={withBasePath(profile.heroImage)}
                    width={1800}
                    height={1800}
                    alt=""
                    draggable={false}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
        <button
          type="button"
          className="turn-print"
          aria-label="Turn over the top photograph"
          onClick={() => move(1)}
        />
        <svg className="pen-rays" viewBox="0 0 64 64" aria-hidden="true">
          <path
            className="rays"
            d="M5 33Q6 18 14 3M23 42Q34 25 50 17M33 57Q48 51 61 52"
          />
          <g className="night-sky" strokeWidth="1.8">
            <path d="M4 21 18 33 25 13 42 23 52 6" strokeDasharray="2 4" />
            <path d="M38 45q9-1 10-12 1 11 10 12-9 0-10 11-1-11-10-11Z" />
            <g fill="currentColor" stroke="none">
              <circle cx="4" cy="21" r="3" />
              <circle cx="18" cy="33" r="2.7" />
              <circle cx="25" cy="13" r="3.7" />
              <circle cx="42" cy="23" r="2.6" />
              <circle cx="52" cy="6" r="3.1" />
            </g>
          </g>
          <g
            className="airmail"
            transform="rotate(14 32 32)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          >
            <path d="M6 15 57 13 58 48 7 50Z" fill="var(--paper)" />
            <path d="M7 16 32 35 56 14M8 49l19-18m11-1 19 17M14 8l-4-5m12 4 1-5M7 10 2 8" />
            <path
              d="M32 31C24 21 18 33 33 41 49 29 37 22 32 31Z"
              fill="currentColor"
            />
          </g>
        </svg>
      </div>
      <figcaption className="cq-art-controls">
        <button
          type="button"
          aria-label="Previous portrait"
          onClick={() => move(-1)}
        >
          <ArrowLeft size={18} />
        </button>
        <span className="portrait-index" aria-hidden="true">
          {active + 1} / {prints.length}
        </span>
        <button
          type="button"
          aria-label="Next portrait"
          onClick={() => move(1)}
        >
          <ArrowRight size={18} />
        </button>
        <button
          className="cq-cycle-toggle"
          type="button"
          aria-label={
            playing ? "Pause portrait rotation" : "Resume portrait rotation"
          }
          onClick={() => setPlaying((value) => !value)}
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
          <span
            ref={progressRef}
            className="cq-cycle-progress"
            aria-hidden="true"
          />
        </button>
        <span className="sr-only" aria-live={playing ? "off" : "polite"}>
          {active + 1} of {prints.length}. {prints[active].alt}
        </span>
      </figcaption>
      <noscript>
        <style>{`.cq-art-controls,.turn-print{display:none}`}</style>
      </noscript>
    </figure>
  );
}
