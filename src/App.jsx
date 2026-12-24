import React, { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { ScrollProgress, CursorGlow, Letters, RoleRotator, Magnetic, Tilt, CountUp } from "./animations.jsx";
import { ToolCarousel, SkillTags } from "./tools.jsx";
import ContactForm from "./ContactForm.jsx";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  BrainCircuit, Code2, Database, Sparkles, Terminal, Workflow, GraduationCap,
  BriefcaseBusiness, ExternalLink, FileText, Cpu, Layers3, Send, Award, School, BookOpen, Trophy
} from "lucide-react";

const profile = {
  name: "Yug Jhaveri",
  role: "Generative AI Engineer",
  location: "Ahmedabad, Gujarat, India",
  email: "yugjhaveri1234@gmail.com",
  linkedin: "https://www.linkedin.com/in/yug-jhaveri/",
  github: "https://github.com/YuG281205",
  resume: "https://yug281205.github.io/Yug-Resume/",
};

const projects = [
  {
    number: "01",
    name: "TokenGuard",
    type: "Generative AI · Prompt Optimization",
    description: "An AI-powered prompt optimization system designed to reduce token usage while preserving the original meaning. Includes multiple optimization levels, prompt analysis, benchmarking, history, and usage analytics.",
    stack: ["Python", "Django REST Framework", "Gemini API", "LangChain", "JWT", "JavaScript"],
    repo: "https://github.com/YuG281205/SGP-TOKEN",
    visual: "token",
    visualLabel: "PROMPT → OPTIMIZE → ANALYZE",
  },
  {
    number: "02",
    name: "CoreInventory",
    type: "Backend Engineering · ERP",
    description: "A backend-driven inventory management application developed for the Odoo × Indus University Hackathon. Provides admin-controlled inventory updates through REST APIs, with secure signup and multi-factor authentication.",
    stack: ["Python", "Django", "Django REST Framework", "REST APIs", "SMTP", "MFA"],
    repo: "https://github.com/YuG281205/CoreInventory",
    visual: "inventory",
    visualLabel: "INVENTORY / LIVE OVERVIEW",
  },
  {
    number: "03",
    name: "Indus-GUI-APP",
    type: "Desktop Application · College ERP",
    description: "A College ERP desktop application with secure login and role-based access for students and faculty. Its multi-panel interface brings attendance, assignments, timetable, courses, fees, events, circulars, and faculty tools into one application.",
    stack: ["Python", "PyQt5", "MySQL", "SQL", "OOP"],
    repo: "https://github.com/YuG281205/Indus-Web-Project",
    visual: "erp",
    visualLabel: "CAMPUS ERP / MODULES",
  },
  {
    number: "04",
    name: "Ghuma Supermarket Billing System",
    type: "Desktop Application · Point of Sale",
    description: "A Java desktop application for supermarket operations, combining product, customer, and order management with queue-based billing, automatic total calculation, and printable invoices.",
    stack: ["Java 17", "Java Swing", "Hibernate 6.4", "MySQL", "Maven"],
    repo: "",
    visual: "billing",
    visualLabel: "CHECKOUT / BILLING",
  },
];

const skillGroups = [
  { icon: BrainCircuit, title: "Generative AI", skills: ["LLMs", "Prompt Engineering", "LangChain", "RAG", "Advanced RAG", "Gemini API", "LangGraph (learning)"] },
  { icon: Cpu, title: "AI / ML", skills: ["Machine Learning", "Deep Learning", "NLP"] },
  { icon: Code2, title: "Programming", skills: ["Python", "Java", "C", "C++", "DSA", "OOP"] },
  { icon: Workflow, title: "Backend & APIs", skills: ["Django", "Django REST Framework", "REST APIs", "JWT Authentication"] },
  { icon: Database, title: "Data & Tools", skills: ["MySQL", "SQLite", "SQL", "Git & GitHub", "Postman", "Ollama"] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function SectionHeading({ eyebrow, title, note }) {
  return (
    <motion.div className="section-heading" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      <span className="eyebrow">{eyebrow}</span>
      <div className="heading-row">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </motion.div>
  );
}

function ProjectVisual({ kind, label }) {
  return (
    <div className={`project-visual visual-${kind}`}>
      <div className="visual-top"><span className="window-dots"><i /><i /><i /></span><span className="visual-code">YJ / PROJECT PREVIEW</span></div>
      <div className="visual-body">
        {kind === "token" && <>
          <div className="mini-kicker">TOKEN OPTIMIZATION PIPELINE</div>
          <div className="prompt-line"><span>01</span><b>Original prompt</b><em>1,240 tokens</em></div>
          <div className="pipeline-arrow"><ArrowDown size={16}/></div>
          <div className="prompt-line active"><span>02</span><b>Optimized prompt</b><em>↓ token usage</em></div>
          <div className="visual-bars"><i/><i/><i/><i/><i/><i/><i/></div>
        </>}
        {kind === "inventory" && <>
          <div className="mini-kicker">INVENTORY CONTROL PANEL</div>
          <div className="inventory-grid"><div><small>PRODUCTS</small><strong>—</strong></div><div><small>STOCK STATUS</small><strong>LIVE</strong></div><div><small>API STATUS</small><strong className="green">CONNECTED</strong></div></div>
          <div className="skeleton-row"/><div className="skeleton-row short"/><div className="skeleton-row"/>
        </>}
        {kind === "erp" && <>
          <div className="mini-kicker">CAMPUS MANAGEMENT</div>
          <div className="erp-grid">{["Attendance","Assignments","Timetable","Courses","Fees","Faculty"].map((x)=><div key={x}><Layers3 size={15}/><span>{x}</span></div>)}</div>
          <div className="skeleton-row"/>
        </>}
        {kind === "billing" && <>
          <div className="mini-kicker">GHUMA / CHECKOUT TERMINAL</div>
          <div className="receipt"><div className="receipt-head">SALES INVOICE <span>NO. —</span></div><div className="receipt-row"/><div className="receipt-row"/><div className="receipt-row short"/><div className="receipt-total">TOTAL <b>₹ —</b></div></div>
        </>}
      </div>
      <div className="visual-label">{label}</div>
      <div className="image-placeholder-note">Replace this preview with your project screenshot</div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = ["About", "Skills", "Projects", "Journey", "Certifications", "Contact"];
  const closeMenu = () => setMenuOpen(false);

  return (
    <MotionConfig reducedMotion="user">
    <div className="site-shell">
      <ScrollProgress />
      <CursorGlow />
      <div className="noise" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">Y<span>.</span></span><span>YUG JHAVERI</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={14}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-grid">
            <motion.div className="hero-copy" initial="hidden" animate="visible" variants={fadeUp}>
              <div className="availability"><span className="pulse-dot"/> OPEN TO LEARNING & BUILDING</div>
              <p className="hero-intro">HELLO, I'M</p>
              <h1 aria-label="Yug Jhaveri"><Letters text="Yug" /><br/><span><Letters text="Jhaveri." delay={0.25} /></span></h1>
              <div className="hero-role"><span className="role-line"/> <RoleRotator words={[profile.role, "Backend Developer", "LLM App Builder"]} /></div>
              <p className="hero-description">I build practical software experiences at the intersection of <strong>Generative AI</strong>, backend engineering, and intelligent automation.</p>
              <div className="hero-actions">
                <Magnetic><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a></Magnetic>
                <Magnetic><a className="button button-quiet" href="#contact">Let's connect <ArrowRight size={16}/></a></Magnetic>
              </div>
              <div className="hero-socials">
                <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
                <span><span className="pin-dot"/> {profile.location}</span>
              </div>
            </motion.div>
            <motion.div className="hero-art" initial={{ opacity: 0, scale: .94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .15 }}>
              <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
              <img className="portrait-photo" src={`${import.meta.env.BASE_URL}yug.jpg`} alt="Yug Jhaveri" />
              <div className="floating-chip chip-ai"><Sparkles size={15}/> GenAI</div>
              <div className="floating-chip chip-code"><Terminal size={15}/> Python</div>
              <div className="floating-index">01 / 04<br/><span>BUILD · LEARN · ITERATE</span></div>
            </motion.div>
          </div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
          <div className="hero-coordinate">23.0225° N&nbsp; / &nbsp;72.5714° E</div>
        </section>

        <ToolCarousel items={skillGroups.flatMap((g) => g.skills)} />

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="01 / A LITTLE ABOUT ME" title="Curiosity into<br/>working software." note="A developer focused on learning deeply and building things that solve real problems."/>
          <div className="about-content">
            <div className="about-main">
              <p className="about-lead">I'm a Computer Science student and aspiring <span>Generative AI Engineer</span> who enjoys turning ideas into useful applications.</p>
              <p>My work spans AI-powered prompt optimization, retrieval-based applications, backend APIs, and desktop software. I like understanding how systems work end-to-end — from data and application logic to the interface people use.</p>
              <p>I'm continuously strengthening my foundations in software engineering while exploring LLM applications and AI agent workflows.</p>
              <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">View full resume <ArrowUpRight size={16}/></a>
            </div>
            <div className="about-facts">
              <div className="fact-card"><span className="fact-icon"><GraduationCap/></span><small>EDUCATION</small><strong>B.Tech · Computer Science</strong><span>Indus University, Ahmedabad</span></div>
              <div className="fact-card"><span className="fact-icon"><Sparkles/></span><small>ACADEMIC SCORE</small><strong><CountUp to={9.2} suffix="+" /> CGPA</strong><span>2023 — 2027</span></div>
              <div className="fact-card"><span className="fact-icon"><Cpu/></span><small>CURRENT FOCUS</small><strong>LLMs & AI Agents</strong><span>RAG · LangGraph · Automation</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading eyebrow="02 / TOOLKIT" title="Tools I work with." note="A growing toolkit across AI, programming, backend systems, and data."/>
          <div className="skills-grid">
            {skillGroups.map((group, i) => {
              const Icon = group.icon;
              return <motion.div className="skill-card" key={group.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fadeUp} transition={{ delay: i * .08 }}>
                <div className="skill-card-head"><span className="skill-icon"><Icon size={19}/></span><span className="skill-index">0{i+1}</span></div>
                <h3>{group.title}</h3>
                <SkillTags skills={group.skills} />
              </motion.div>
            })}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects with purpose." note="A selection of applications I've built across AI, backend systems, and desktop development."/>
          <div className="projects-list">
            {projects.map((project, i) => (
              <motion.article className="project-card" key={project.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .12 }} variants={fadeUp}>
                <div className="project-meta"><span>{project.number} / 04</span><span>{project.type}</span></div>
                <div className="project-layout">
                  <div className="project-info">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="project-stack">{project.stack.map((item)=><span key={item}>{item}</span>)}</div>
                    {project.repo ? <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">View source code <Github size={15}/></a> : <span className="project-link muted-link">Repository link can be added <ArrowUpRight size={15}/></span>}
                  </div>
                  <Tilt><ProjectVisual kind={project.visual} label={project.visualLabel}/></Tilt>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-wrap journey-section" id="journey">
          <SectionHeading eyebrow="04 / EXPERIENCE & EDUCATION" title="The journey so far." note="Foundations, collaboration, and continuous hands-on learning."/>
          <div className="timeline education-path">
            <motion.div className="timeline-item" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55 }}>
              <div className="timeline-marker"><School size={17}/></div>
              <div className="timeline-content"><span className="timeline-date">FOUNDATION · PRIMARY SCHOOL</span><h3>Sanskar Dham</h3><p>Primary education</p></div>
              <span className="timeline-type">SCHOOL</span>
            </motion.div>
            <motion.div className="timeline-item" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55, delay: 0.08 }}>
              <div className="timeline-marker"><BookOpen size={17}/></div>
              <div className="timeline-content"><span className="timeline-date">HIGHER SECONDARY</span><h3>Shraddha Vidhya Mandir</h3><p>Higher secondary education</p></div>
              <span className="timeline-type">SCHOOL</span>
            </motion.div>
            <motion.div className="timeline-item" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55, delay: 0.16 }}>
              <div className="timeline-marker"><GraduationCap size={17}/></div>
              <div className="timeline-content"><span className="timeline-date">2023 — 2027</span><h3>B.Tech, Computer Science & Engineering</h3><p>Indus University · Ahmedabad, Gujarat</p><span className="timeline-detail">CGPA: 9.2+</span></div>
              <span className="timeline-type">UNIVERSITY</span>
            </motion.div>
          </div>
          <div className="journey-subheading"><span className="eyebrow">HACKATHONS & EXPERIENCE</span></div>
          <div className="timeline">
            <motion.div className="timeline-item" initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55 }}>
              <div className="timeline-marker"><Trophy size={17}/></div>
              <div className="timeline-content"><span className="timeline-date">HACKATHON</span><h3>Odoo × Indus University</h3><p>Participated with the CoreInventory project.</p></div>
              <span className="timeline-type">PARTICIPANT</span>
            </motion.div>
            <motion.div className="timeline-item" initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, delay: 0.08 }}>
              <div className="timeline-marker"><Trophy size={17}/></div>
              <div className="timeline-content"><span className="timeline-date">2026 · DAIICT</span><h3>Tic Tech Toe '26</h3><p>Advanced to the third round of the hackathon.</p></div>
              <span className="timeline-type">THIRD ROUND</span>
            </motion.div>
            <motion.div className="timeline-item" initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, delay: 0.16 }}>
              <div className="timeline-marker"><BriefcaseBusiness size={17}/></div>
              <div className="timeline-content"><span className="timeline-date">INTERNSHIP · DETAILS TO BE ADDED</span><h3>Technovate.One</h3><p>Panchwati, Ahmedabad</p><div className="editable-note">Add your role, duration, responsibilities, technologies, and achievements here in <code>src/App.jsx</code>.</div></div>
              <span className="timeline-type">EXPERIENCE</span>
            </motion.div>
          </div>
          <div className="learning-strip"><div><span className="eyebrow">ALWAYS IN PROGRESS</span><h3>Learning by building.</h3><p>Exploring agentic workflows and expanding practical experience with LangGraph, RAG, and LLM-powered applications.</p></div><div className="learning-path"><span>Python</span><ArrowRight/><span>LLMs</span><ArrowRight/><span>RAG</span><ArrowRight/><span className="current">AI Agents</span></div></div>
        </section>

        <section className="section-wrap certifications-section" id="certifications">
          <SectionHeading eyebrow="05 / CERTIFICATIONS" title="Learning, recognized." note="A dedicated space for technical certifications. Add issuing organizations, dates, and certificate links when you are ready."/>
          <div className="certification-grid">
            {[
              { title: "Java Programming", detail: "Technical certification" },
              { title: "C Programming", detail: "Technical certification" },
              { title: "Database Management Systems", detail: "Technical certification" },
              { title: "Data Structures & Algorithms", detail: "Technical certification" },
            ].map((cert, i) => (
              <motion.article className="cert-card" key={cert.title} initial={{ opacity: 0, y: 24, scale: .97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: .5, delay: i * .08 }}>
                <div className="cert-icon"><Award size={21}/></div>
                <span className="cert-number">CERTIFICATE / 0{i + 1}</span>
                <h3>{cert.title}</h3>
                <p>{cert.detail}</p>
                <span className="cert-link-placeholder">Add certificate link <ArrowUpRight size={13}/></span>
              </motion.article>
            ))}
          </div>
          <p className="certification-note">Certificate issuer, completion date, credential ID, and verification URL can be added to each card in <code>src/App.jsx</code>.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">06 / GET IN TOUCH</span>
            <h2>Have an idea?<br/><span>Let's build it.</span></h2>
            <p>I'm always interested in meaningful projects, new ideas, and opportunities to learn and collaborate.</p>
            <ContactForm to={profile.email} />
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><Mail size={17}/>{profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/>LinkedIn <ArrowUpRight size={13}/></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/>GitHub <ArrowUpRight size={13}/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">Y<span>.</span></span><span>YUG JHAVERI</span></a><span>Designed & built with curiosity.</span><a href="#home">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} Yug Jhaveri</small></footer>
    </div>
    </MotionConfig>
  );
}

export default App;
