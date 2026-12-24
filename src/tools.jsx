import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

// name: [logo file in public/logos ("" = concept, no logo), description]
export const tools = {
  "Machine Learning": ["", "Systems that learn patterns from data instead of following hand-written rules."],
  "Deep Learning": ["", "Machine learning with many-layered neural networks."],
  "NLP": ["", "Natural Language Processing: working with human language."],
  "LLMs": ["", "Large language models that understand and generate text."],
  "Prompt Engineering": ["", "Writing clear instructions so a model answers reliably."],
  "LangChain": ["langchain", "Framework for connecting models, prompts, tools and data."],
  "RAG": ["", "Retrieves relevant documents and gives them to the model before it answers."],
  "Advanced RAG": ["", "Better retrieval through query rewriting, hybrid search and reranking."],
  "Gemini API": ["googlegemini", "Google's API for its Gemini models. Used in TokenGuard."],
  "LangGraph (learning)": ["", "Builds stateful, multi-step agent workflows. Currently learning."],
  "Python": ["python", "General-purpose language behind TokenGuard, CoreInventory and Indus-GUI-APP."],
  "Java": ["java", "Object-oriented language used in the supermarket billing system."],
  "C": ["c", "Low-level language for learning memory and pointers."],
  "C++": ["cplusplus", "C with classes, templates and the standard library."],
  "DSA": ["", "Data Structures & Algorithms: Organising data and solving problems efficiently."],
  "OOP": ["", "Designing code around objects, encapsulation and inheritance."],
  "Django": ["django", "Python web framework with ORM, auth and admin built in."],
  "Django REST Framework": ["drf", "Toolkit for building REST APIs on Django."],
  "REST APIs": ["", "HTTP interfaces that let applications exchange data."],
  "JWT Authentication": ["jsonwebtokens", "Signed tokens that verify who is making a request."],
  "MySQL": ["mysql", "Relational database used in the ERP and billing apps."],
  "SQLite": ["sqlite", "Lightweight file-based SQL database."],
  "SQL": ["", "Language for querying and changing relational data."],
  "Git & GitHub": ["git", "Version control and code hosting."],
  "Postman": ["postman", "Sends requests to test and debug APIs."],
  "Ollama": ["ollama", "Runs open language models on your own computer."],
};

function Logo({ name }) {
  const file = tools[name]?.[0];
  return <span className="logo-tile">{file ? <img src={`${import.meta.env.BASE_URL}logos/${file}.svg`} alt="" draggable="false" /> : <Sparkles size={24} />}</span>;
}

export function ToolCarousel({ items }) {
  const wrap = useRef(null), ref = useRef(null), drag = useRef(null), moved = useRef(false), hold = useRef(0);
  const [active, setActive] = useState(null); // { name, index }
  const stopped = useRef(false);
  stopped.current = active !== null;

  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame, last, pos = 0;
    const tick = (t) => {
      const dt = Math.min(t - (last ?? t), 50);
      last = t;
      const loop = el.children[items.length].offsetLeft - el.children[0].offsetLeft;
      if (!reduce && !stopped.current && !drag.current && t > hold.current) {
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // visitor scrolled: continue from there
        pos = (pos + dt * 0.045) % loop;
        el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const outside = (e) => { if (!wrap.current.contains(e.target)) setActive(null); };
    document.addEventListener("pointerdown", outside);
    return () => { cancelAnimationFrame(frame); document.removeEventListener("pointerdown", outside); };
  }, [items.length]);

  const step = (d) => { hold.current = performance.now() + 900; ref.current.scrollBy({ left: d * 340, behavior: "smooth" }); };
  return (
    <div ref={wrap} onPointerLeave={(e) => { drag.current = null; if (e.pointerType === "mouse") setActive(null); }}>
      <div className="carousel section-wrap">
        <button onClick={() => step(-1)} aria-label="Scroll left"><ChevronLeft size={18} /></button>
        <div className="track" ref={ref}
          onPointerDown={(e) => { moved.current = false; if (e.pointerType === "mouse") drag.current = { x: e.clientX, left: ref.current.scrollLeft }; }}
          onPointerMove={(e) => { if (!drag.current) return; const dx = e.clientX - drag.current.x; if (Math.abs(dx) > 5) moved.current = true; ref.current.scrollLeft = drag.current.left - dx; }}
          onPointerUp={() => (drag.current = null)}>
          {[...items, ...items].map((n, i) => (
            <motion.button type="button" className={`tool-card ${active?.index === i ? "on" : ""}`} key={i} whileHover={{ y: -8, scale: 1.04 }}
              aria-hidden={i >= items.length} tabIndex={i >= items.length ? -1 : 0}
              onClick={() => { if (!moved.current) setActive(active?.index === i ? null : { name: n, index: i }); }}>
              <Logo name={n} /><span>{n}</span>
            </motion.button>
          ))}
        </div>
        <button onClick={() => step(1)} aria-label="Scroll right"><ChevronRight size={18} /></button>
      </div>
      <motion.p className="tool-info section-wrap" key={active?.name ?? "none"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} aria-live="polite">
        {active ? <><b>{active.name}</b>{tools[active.name][1]}</> : "Click any technology to learn about it."}
      </motion.p>
    </div>
  );
}

export function SkillTags({ skills }) {
  const [active, setActive] = useState(null);
  return (
    <div onMouseLeave={() => setActive(null)}>
      <div className="skill-tags">
        {skills.map((s) => <button type="button" key={s} className={active === s ? "on" : ""} onMouseEnter={() => setActive(s)} onFocus={() => setActive(s)} onClick={() => setActive(s)}>{s}</button>)}
      </div>
      <motion.p className="tool-detail" key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} aria-live="polite">
        {active ? <><b>{active}</b> {tools[active]?.[1]}</> : "Hover or tap a tool for details."}
      </motion.p>
    </div>
  );
}
