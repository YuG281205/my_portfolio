import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useMotionValue, useInView, useReducedMotion, animate, AnimatePresence } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

export function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const move = (e) => {
      ref.current?.style.setProperty("--x", `${e.clientX}px`);
      ref.current?.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

export function Letters({ text, delay = 0 }) {
  return [...text].map((c, i) => (
    <motion.i key={i} className="letter" initial={{ opacity: 0, y: "0.6em", rotateX: -90 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay: delay + i * 0.07, type: "spring", stiffness: 140, damping: 13 }}>{c}</motion.i>
  ));
}

export function RoleRotator({ words }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, [reduce, words.length]);
  return (
    <AnimatePresence mode="wait">
      <motion.span key={words[i]} className="role-word" initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}>{words[i]}</motion.span>
    </AnimatePresence>
  );
}

// Pointer-following movement; mouse only, off for reduced motion
function usePointerSpring() {
  const reduce = useReducedMotion();
  const a = useMotionValue(0), b = useMotionValue(0);
  const x = useSpring(a, { stiffness: 180, damping: 18 });
  const y = useSpring(b, { stiffness: 180, damping: 18 });
  const bind = (kx, ky) => ({
    onPointerMove: (e) => {
      if (reduce || e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      a.set(((e.clientX - r.left) / r.width - 0.5) * kx);
      b.set(((e.clientY - r.top) / r.height - 0.5) * ky);
    },
    onPointerLeave: () => { a.set(0); b.set(0); },
  });
  return { x, y, bind };
}

export function Magnetic({ children }) {
  const { x, y, bind } = usePointerSpring();
  return <motion.span className="magnetic" style={{ x, y }} {...bind(14, 12)}>{children}</motion.span>;
}

export function Tilt({ children }) {
  const { x, y, bind } = usePointerSpring();
  return <motion.div className="tilt" style={{ rotateY: x, rotateX: y, transformPerspective: 900 }} {...bind(12, -10)}>{children}</motion.div>;
}

export function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const c = animate(0, to, { duration: reduce ? 0 : 1.4, onUpdate: setV });
    return () => c.stop();
  }, [seen, to, reduce]);
  return <span ref={ref}>{v.toFixed(1)}{suffix}</span>;
}

export function Marquee({ items }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div>{[...items, ...items].map((s, i) => <span key={i}>{s}<b>✦</b></span>)}</div>
    </div>
  );
}
