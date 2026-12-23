import "./App.css";
import Porfile from "./assets/photo.png";
import Project1 from "./assets/project1.png";
import Project2 from "./assets/project2.png";
import Project4 from "./assets/project4.png";
import Project5 from "./assets/project5.png";
import Project6 from "./assets/project6.png";
import Project7 from "./assets/project7.png";
import Facebook from "./assets/facebook.svg";
import LinkedIn from "./assets/linkedin.svg";
import Instagram from "./assets/instagram.svg";
import ArrowDown from "./assets/arrow-down.svg";
import { useEffect, useRef, useState } from "react";

/* ================= CONSTANTS ================= */
const RESUME_URL =
  "https://drive.google.com/file/d/10j50wGD-5ilRFIMKPKWQDLiP6sAibrH_/view?usp=sharing";

const ROLES = ["Full Stack Developer", "Frontend Developer"];

const PROJECTS = [
  {
    title: "APOLLO HEALTHCARE PLATFORM",
    period: "Sep 2025 – Present",
    status: "Ongoing",
    image: Project5,
    gradient: "from-sky-500 via-cyan-500 to-teal-400",
    desc: "Large-scale healthcare and operational management platform built with Microfrontend Architecture. Role-based experiences for doctors, nurses, patients, hospitals and super admins, with appointment management, consultation and prescription workflows, onboarding, EMR, dashboards and many centre-level modules.",
    tech: [
      "React.js",
      "TypeScript",
      "Bootstrap",
      "REST APIs",
      "Microfrontend",
      "Git",
    ],
    note: "Company project · private repository",
  },
  {
    title: "IITM HOSTEL ELECTION SYSTEM",
    period: "Jun 2025 – Sep 2025",
    status: "Completed",
    image: Project7,
    gradient: "from-blue-600 via-indigo-500 to-sky-400",
    desc: "Digital election management with dedicated Admin and Voter portals: authentication, voter registration (manual + bulk CSV), full election lifecycle, analytics dashboards, turnout reports and PDF results. 30+ REST APIs integrated. Supported 1,800+ registered voters and 5,763 votes cast with zero reported downtime.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    note: "Company project · private repository",
  },
  {
    title: "ASWIN AI PLATFORM",
    period: "May 2025 – Jun 2025",
    status: "Completed",
    image: Project6,
    gradient: "from-violet-500 via-blue-500 to-cyan-400",
    desc: "Designed and built the new user interface for the ASWIN AI platform as the primary frontend developer. Implemented AI-integrated Voice-to-Text, report generation and the Dental Case Sheet module.",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "AI Voice Integration"],
    note: "Company project · private repository",
  },
  {
    title: "VETRANS OUTREACH APP",
    period: "Jan 2024 – Jun 2024",
    status: "Completed",
    image: Project4,
    desc: "Manage Veterans Affairs in one place, access FAQs for quick and accurate responses, track stock levels for critical supplies and services, and stay up to date with the latest policy changes and documents.",
    tech: ["React.js", "Node.js", "Bootstrap", "AWS S3", "Express.js", "MongoDB"],
    note: "Company project · private repository",
  },
  {
    title: "BUS TICKETING",
    period: "Personal project",
    image: Project2,
    desc: "Bus-Ticketing-UI is a front-end application for bus ticket booking. It gives users an intuitive interface to search bus routes, select seats and make reservations.",
    tech: [
      "React.js",
      "Redux",
      "React Router",
      "Axios",
      "Bootstrap",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    link: "https://github.com/JayaKarthikkumar/Bus-Ticketing-UI",
  },
  {
    title: "ASSET PRO",
    period: "Jun 2024 – Dec 2024",
    status: "Completed",
    image: Project1,
    desc: "AssetPro is a front-end web application to manage assets and resources effectively, with a clean interactive UI for dashboards, employee management, asset tracking and department details.",
    tech: [
      "React.js",
      "React Router",
      "Context API",
      "CSS",
      "Bootstrap",
      "Node.js",
      "PostgreSQL",
    ],
    link: "https://github.com/JayaKarthikkumar/AssetPro-UI",
  },
];

const SKILLS = [
  { name: "React.js", level: 100, light: true },
  { name: "Next.js", level: 100, light: true },
  { name: "HTML", level: 100 },
  { name: "JAVA SCRIPT", level: 100 },
  { name: "CSS & Bootstrap", level: 90 },
  { name: "Redux", level: 60 },
  { name: "Node.js", level: 90 },
  { name: "PostgresSQL", level: 65 },
  { name: "Mongo DB", level: 90 },
];

const EXTRA_SKILLS = [
  "Git",
  "Netlify",
  "Firebase",
  "Postman",
  "Diagramplus",
  "Swagger Ui",
  "Word Press",
];

/* STATIC stat values — plain strings, no animation whatsoever */
const STATS = [
  { value: "3.8+", label: "Years experience" },
  { value: "10+", label: "Projects built" },
  { value: "1,800+", label: "Voters served" },
];

/* ================= HOOKS ================= */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function useTypewriter(words, speed = 180, pause = 3000) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const word = words[index];
    if (!word) {
      setDone(true);
      return;
    }
    let timer;

    if (!deleting && text === word) {
      if (index === words.length - 1) {
        setDone(true);
        return;
      }
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      timer = setTimeout(
        () =>
          setText(
            deleting
              ? word.slice(0, text.length - 1)
              : word.slice(0, text.length + 1),
          ),
        deleting ? speed / 2 : speed,
      );
    }
    return () => clearTimeout(timer);
  }, [text, deleting, index, words, speed, pause, done]);

  return text;
}

/* ================= SMALL COMPONENTS ================= */
function Reveal({ children, delay = 0, direction = "up", className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`reveal reveal-${direction} ${inView ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SkillBar({ name, level, light, delay = 0 }) {
  const [ref, inView] = useInView(0.3);
  return (
    <div ref={ref}>
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">{name}</h3>
        <p className={light ? "text-sky-300" : "text-gray-500"}>Advanced</p>
      </div>
      <div className="w-full h-2 mt-2 rounded-md bg-gray-800 overflow-hidden">
        <span
          className={`block h-full rounded-md skill-fill ${
            light
              ? "bg-gradient-to-r from-sky-300 to-blue-300 shadow-[0_0_12px_rgba(125,211,252,0.7)]"
              : "bg-gradient-to-t from-blue-500 to-cyan-500"
          }`}
          style={{
            width: inView ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="snap-start shrink-0 w-[86%] sm:w-[360px] border border-gray-600 rounded-md p-5 flex flex-col bg-black/40 transition duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)]">
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-44 object-cover rounded"
        />
      ) : (
        <div
          className={`relative h-44 rounded overflow-hidden bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
        >
          <span className="banner-shine" />
          <span className="text-5xl font-extrabold tracking-wider text-white/90 float-slow">
            {project.banner}
          </span>
          {project.status && (
            <span className="absolute top-3 right-3 text-[11px] px-2 py-1 rounded-full bg-black/40 backdrop-blur flex items-center gap-1">
              {project.status === "Ongoing" && (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                </span>
              )}
              {project.status}
            </span>
          )}
        </div>
      )}

      <p className="text-xs text-cyan-400 mt-5">{project.period}</p>
      <h3 className="text-xl font-semibold mt-1">{project.title}</h3>
      <p className="text-gray-400 text-sm mt-2 flex-1">{project.desc}</p>

      <div className="flex flex-wrap gap-2 mt-4">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2 py-1 rounded-full border border-gray-700 text-gray-300"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6">
        {project.link ? (
          <button
            className="w-full text-sm py-3 border rounded-full hover:border-blue-500 hover:text-blue-500 transition"
            onClick={() => window.open(project.link)}
          >
            Checkout github
          </button>
        ) : (
          <p className="text-xs text-gray-500 text-center py-3 border border-dashed border-gray-700 rounded-full">
            {project.note}
          </p>
        )}
      </div>
    </article>
  );
}

/* ================= MAIN APP ================= */
function App() {
  const [scrolling, setScrolling] = useState(false);
  const [progress, setProgress] = useState(0);
  const projectsRef = useRef(null);
  const role = useTypewriter(ROLES, 180, 3000);

  useEffect(() => {
    const onPageScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      setScrolling(y > 200);
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setProgress(Math.min(100, (y / max) * 100));
    };
    onPageScroll();
    window.addEventListener("scroll", onPageScroll, { passive: true });
    return () => window.removeEventListener("scroll", onPageScroll);
  }, []);

  const scrollProjects = (dir) => {
    const el = projectsRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(380, el.clientWidth * 0.9), behavior: "smooth" });
  };

  return (
    <div className="max-w-4xl m-auto relative overflow-x-hidden">
      <style>{`
        .reveal { opacity: 0; transition: opacity .7s ease, transform .7s ease; will-change: opacity, transform; }
        .reveal-up { transform: translateY(28px); }
        .reveal-left { transform: translateX(-32px); }
        .reveal-right { transform: translateX(32px); }
        .reveal-in { opacity: 1; transform: none; }
        .skill-fill { transition: width 1.2s cubic-bezier(.22,.61,.36,1); }
        .float-slow { animation: floatY 4s ease-in-out infinite; }
        .banner-shine { position:absolute; inset:0; background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,.25) 50%, transparent 70%); transform: translateX(-100%); animation: shine 3.5s ease-in-out infinite; }
        .hero-in { animation: heroIn .9s ease both; }
        .projects-scroll { scrollbar-width: thin; scrollbar-color: #06b6d4 #111827; }
        .projects-scroll::-webkit-scrollbar { height: 6px; }
        .projects-scroll::-webkit-scrollbar-track { background: #111827; border-radius: 9999px; }
        .projects-scroll::-webkit-scrollbar-thumb { background: #06b6d4; border-radius: 9999px; }
        @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes shine { 0% { transform: translateX(-100%); } 60%,100% { transform: translateX(100%); } }
        @keyframes heroIn { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) {
          .reveal, .skill-fill, .float-slow, .banner-shine, .hero-in { animation: none !important; transition: none !important; opacity: 1 !important; transform: none !important; }
        }
        /* HARD RESET — stat cards must never animate */
        .stat-card, .stat-card * {
          animation: none !important;
          transition: none !important;
        }
      `}</style>

      <div
        className="fixed top-0 left-0 h-1 z-30 bg-gradient-to-r from-sky-400 to-cyan-400"
        style={{ width: `${progress}%` }}
      />

      <header
        className={`${scrolling ? "border-b border-gray-900" : ""} fixed left-0 right-0 top-0 z-20`}
        id="home"
      >
        <div className="container m-auto px-4 py-6 max-w-4xl bg-black">
          <div className="flex flex-col gap-4 sm:flex-row justify-between items-center">
            <div>
              <h1 className="font-bold text-2xl">Jayakarthikkumar Portfolio</h1>
            </div>
            <div>
              <ul className="flex gap-4">
                <li>
                  <a href="#projects" className="text-gray-400 hover:text-white cursor-pointer">
                    PROJECTS
                  </a>
                </li>
                <li>
                  <a href="#technologies" className="text-gray-400 hover:text-white cursor-pointer">
                    TECHNOLOGIES
                  </a>
                </li>
                <li>
                  <a href="#aboutme" className="text-gray-400 hover:text-white cursor-pointer">
                    ABOUT ME
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>

      <main className="relative mt-28">
        <section>
          <div className="container m-auto px-4 pt-12 pb-12 sm:pt-20 flex flex-col sm:flex-row gap-6 text-center sm:text-left">
            <div className="hero-in">
              <h2 className="font-bold text-3xl sm:text-4xl">
                Hello, I'm Jayakarthikkumar RD,
              </h2>
              <div className="min-h-[3rem] sm:min-h-[3.25rem]">
                <h2 className="font-bold text-3xl sm:text-4xl mt-1 gradiant-text">
                  {role}
                </h2>
              </div>
              <div>
                <p className="mt-4 text-gray-400">
                  Frontend Developer with 3.8 years of experience building
                  scalable, production-grade applications across healthcare,
                  enterprise and election management domains using React.js,
                  Next.js, TypeScript and modern web technologies. Currently
                  working at Plenome on enterprise healthcare platforms built
                  with Microfrontend Architecture, with Agile delivery and
                  clean, reusable component design.
                </p>
                <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                  <button
                    className="px-8 shadow-gray-500 shadow-md py-4 mt-5 bg-gradient-to-t from-blue-500 rounded-full to-cyan-500 hover:from-blue-700 hover:to-cyan-700 transition hover:scale-105"
                    onClick={() => window.open(RESUME_URL)}
                  >
                    Download Resume
                  </button>
                  <a
                    href="#projects"
                    className="px-8 py-4 mt-5 rounded-full border border-gray-500 hover:border-cyan-400 hover:text-cyan-400 transition"
                  >
                    View Projects
                  </a>
                </div>

                {/*
                  STAT CARDS — 100% STATIC.
                  - No Counter component
                  - No gradiant-text class (removed to avoid any gradient animation)
                  - Inline animation/transition:none on card AND number
                  - CSS class .stat-card forces animation:none on all descendants
                  The values are plain strings in STATS above.
                */}
                <div className="grid grid-cols-3 gap-3 mt-8">
                  {STATS.map((s) => (
                    <div
                      key={s.label}
                      className="stat-card border border-gray-700 rounded-md py-3 px-2 text-center bg-black/40"
                      style={{ animation: "none", transition: "none" }}
                    >
                      <p
                        className="text-2xl font-bold text-cyan-400"
                        style={{ animation: "none", transition: "none" }}
                      >
                        {s.value}
                      </p>
                      <p
                        className="text-xs text-gray-400 mt-1"
                        style={{ animation: "none", transition: "none" }}
                      >
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="after:bg-[url('./large-long.png')] after:bg-contain after:block after:bg-no-repeat after:w-[420px] after:h-[320px] after:absolute after:top-0 after:-left-20 sm:after:-left-40 before:bg-[url('./small.png')] before:bg-contain before:block before:bg-no-repeat before:w-[220px] before:h-[220px] before:absolute before:bottom-0 before:-right-10">
                <img
                  src={Porfile}
                  alt="Jayakarthikkumar R D"
                  className="relative z-10 w-[280px] m-auto sm:w-[600px] float-slow"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="container m-auto px-4 sm:py-12">
            <Reveal>
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">PROJECTS</h2>
                <div className="flex gap-2">
                  <button
                    aria-label="Scroll projects left"
                    onClick={() => scrollProjects(-1)}
                    className="w-10 h-10 rounded-full border border-gray-600 hover:border-cyan-400 hover:text-cyan-400 transition"
                  >
                    ‹
                  </button>
                  <button
                    aria-label="Scroll projects right"
                    onClick={() => scrollProjects(1)}
                    className="w-10 h-10 rounded-full border border-gray-600 hover:border-cyan-400 hover:text-cyan-400 transition"
                  >
                    ›
                  </button>
                </div>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Swipe or scroll sideways to see all {PROJECTS.length} projects.
              </p>
            </Reveal>

            <div
              ref={projectsRef}
              className="projects-scroll flex gap-6 mt-8 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-5"
            >
              {PROJECTS.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-10" id="technologies">
          <div className="container m-auto px-4">
            <Reveal>
              <h2 className="text-2xl font-semibold">Technologies</h2>
            </Reveal>
            <div className="mt-14 flex flex-col gap-8">
              {SKILLS.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  light={skill.light}
                  delay={i * 80}
                />
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container m-auto px-4 py-14">
            <Reveal>
              <h2 className="text-2xl font-semibold">
                Additional technologies and skills
              </h2>
            </Reveal>
            <div className="flex flex-wrap gap-x-10 gap-y-5 mt-12">
              {EXTRA_SKILLS.map((skill, i) => (
                <Reveal key={skill} delay={i * 70}>
                  <p className="font-bold flex items-center gap-3">
                    <span className="w-4 h-4 rounded-full bg-gradient-to-t from-blue-500 to-cyan-500 block" />
                    {skill}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-8" id="aboutme">
          <div className="container m-auto px-4">
            <Reveal>
              <h2 className="text-2xl font-semibold">About me</h2>
            </Reveal>
            <div className="mt-12 relative before:absolute before:top-0 before:left-16 before:rounded-full before:bottom-10 sm:before:bottom-2 before:w-1 before:bg-white">
              <Reveal direction="left">
                <div className="pl-24 mt-24 relative before:w-4 before:h-4 before:bg-gradient-to-t before:from-blue-500 before:to-cyan-500 before:absolute before:rounded-full before:left-[58px]">
                  <h3 className="absolute left-0 text-lg font-semibold">2023</h3>
                  <p>
                    I completed my Bachelor's degree in Computer Science and
                    Engineering under Anna University in 2023, achieving a CGPA
                    of 7.95.
                  </p>
                </div>
              </Reveal>
              <Reveal direction="left">
                <div className="pl-24 mt-24 relative before:w-4 before:h-4 before:bg-gradient-to-t before:from-blue-500 before:to-cyan-500 before:absolute before:rounded-full before:left-[58px]">
                  <h3 className="absolute left-0 text-lg font-semibold">2024</h3>
                  <p>
                    In 2023, after completing my exams, I joined Command HQ. I
                    also had an internship during my college days. I am very
                    interested in creating web applications, so I have chosen
                    this as my career.
                  </p>
                </div>
              </Reveal>
              <Reveal direction="left">
                <div className="pl-24 mt-24 relative before:w-4 before:h-4 before:bg-gradient-to-t before:from-sky-300 before:to-cyan-300 before:absolute before:rounded-full before:left-[58px]">
                  <h3 className="absolute left-0 text-lg font-semibold">2025</h3>
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-cyan-300">
                      Frontend Developer at Plenome
                    </span>
                    <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-300 flex items-center gap-1">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                      </span>
                      May 2025 – Present
                    </span>
                  </p>
                  <p className="mt-2 text-gray-300">
                    Joined Plenome in May 2025 and have delivered the ASWIN AI
                    platform, the IITM Hostel Election Management System and,
                    currently, the Apollo Healthcare Management Platform
                    (EMR and operational modules) using React.js, Next.js,
                    TypeScript and Microfrontend Architecture.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container m-auto flex justify-between px-4 py-6">
          <div>
            <p className="text-gray-300 text-sm">
              Copyright @ {new Date().getFullYear()}
            </p>
          </div>
          <div>
            <ul className="flex gap-4">
              <li>
                <a>
                  <img src={Facebook} className="w-5" alt="Facebook" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/jaya-karthik-kumar-rd-15a255253/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={LinkedIn} className="w-5" alt="LinkedIn" />
                </a>
              </li>
              <li>
                <a>
                  <img src={Instagram} className="w-5" alt="Instagram" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      {scrolling && (
        <button
          className="fixed block right-8 bottom-0 w-24"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <img src={ArrowDown} alt="Back to top" />
        </button>
      )}
    </div>
  );
}

export default App;
