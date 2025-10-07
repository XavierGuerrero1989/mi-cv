import { useEffect, useRef, useState } from "react";

/**
 * Portfolio estilo consola / hacker + Fondo interactivo
 * - React + Tailwind (agregar Tailwind al proyecto)
 * - Accesible: foco visible y aria-live para respuestas
 * - Comandos: help, about, skills, projects, exp, contact, clear
 * - Acciones: open projects <n>, code projects <n>, site projects <n>
 */

// ======== DATA (personalizá libremente) ========
const DATA = {
  profile: {
    name: "Xavier Ignacio Guerrero",
    role: "ReactJS / React Native Firebase Developer",
    location: "Santiago – Buenos Aires",
    tagline: "Programador web y mobile orientado a producto y research.",
    email: "xigprofesional@gmail.com",
    links: {
      github: "https://github.com/XavierGuerrero1989",
      linkedin: "https://www.linkedin.com/in/xavierignacioguerrero/",
    },
    motd: "Build > Measure > Learn // Innovar todos los días",
    availability: "Full‑time · Part‑time · Por proyecto",
    languages: ["Español (nativo)", "Inglés (avanzado)", "Italiano (intermedio)"],
  },
  skills: {
    languages: ["JavaScript", "TypeScript"],
    frontend: ["React", "Vite", "TailwindCSS", "Framer Motion"],
    mobile: ["React Native", "Expo CLI", "AsyncStorage"],
    backend: ["Firebase Auth", "Cloud Firestore", "Cloud Storage", "Cloud Functions"],
    tools: ["Git", "Vercel", "Netlify", "Hostinger", "Node.js"],
  },
  projects: [
    {
      title: "Turnos Web (GineTurnos)",
      description:
        "Sistema online de turnos para médico: propuesta de horario y manejo de agenda.",
      stack: ["HTML", "CSS", "ReactJS", "Firebase"],
      demo_url: "https://www.gineturnos.com",
      code_url: "https://github.com/XavierGuerrero1989/turnos-web",
      site_url: "https://www.gineturnos.com",
      role: "Desarrollo solo",
    },
    {
      title: "Seguimiento de Pacientes en Fertilidad (Merck)",
      description:
        "Web + mobile companion, notificaciones push para colocación de medicamentos y calendario clínico.",
      stack: ["HTML", "CSS", "ReactJS", "React Native", "Firebase"],
      demo_url: "",
      code_url: "https://github.com/XavierGuerrero1989/portal_administracion",
      role: "Desarrollo solo",
    },
    {
      title: "PrecioScanApp",
      description:
        "Conversor de precios con API de tipo de cambio y listas de compras con múltiples monedas.",
      stack: ["React Native", "AsyncStorage", "API Exchange"],
      demo_url: "",
      code_url: "https://github.com/XavierGuerrero1989/precioscan",
      role: "Desarrollo solo",
    },
    {
      title: "Sistema verificación de vacunas / libreta sanitaria",
      description:
        "Proyecto en curso para médico freelance: registro y validación de aplicaciones, panel en ReactJS + Firebase.",
      stack: ["ReactJS", "Firebase", "Firestore", "Storage"],
      demo_url: "",
      code_url: "",
      role: "Desarrollo solo (en progreso)",
    },
    {
      title: "Invitaciones de casamiento (3 sitios)",
      description:
        "Landing pages personalizadas para eventos: responsive, animaciones sutiles, RSVP básico.",
      stack: ["HTML", "CSS", "ReactJS"],
      demo_url: "",
      code_url: "",
      role: "Desarrollo solo",
    },
  ],
  experience: [
    {
      title: "Freelance Developer",
      company: "Proyectos propios y clientes",
      period: "2020 — Actualidad",
      highlights: [
        "Diseño e implementación end‑to‑end con React/React Native + Firebase.",
        "Integraciones de pagos, autenticación y analítica.",
        "Gestión de roadmap, discovery con usuarios y soporte continuo.",
      ],
    },
  ],
  education: ["Programador Web (Coderhouse, 2022)", "Lic. en Comercio Internacional"],
};

// ======== Fondo interactivo (sin librerías externas) ========
function InteractiveBackdrop({ mouse, dark }) {
  const x = mouse.x ?? 0.5;
  const y = mouse.y ?? 0.5;

  // Pequeñas rotaciones y traslaciones para dar sensación de profundidad
  const rx = (0.5 - y) * 4; // grados
  const ry = (x - 0.5) * 4; // grados
  const tx = (x - 0.5) * 20; // px
  const ty = (y - 0.5) * 20; // px

  const spotlightX = Math.round(x * 100);
  const spotlightY = Math.round(y * 100);

  const style = {
  transform: `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${tx}px, ${ty}px, 0)`,
  // fuerza visibilidad en ambos temas
  opacity: 1,
  backgroundImage: [
    // spotlight principal (más intenso)
    `radial-gradient(600px 400px at ${spotlightX}% ${spotlightY}%, rgba(255,255,255,0.10), rgba(255,255,255,0) 60%)`,
    // halo exterior leve para que se perciba el movimiento
    `radial-gradient(900px 600px at ${spotlightX}% ${spotlightY}%, rgba(255,255,255,0.05), rgba(255,255,255,0) 70%)`,
    // líneas horizontales/verticales más marcadas y tiles más chicos
    `repeating-linear-gradient(0deg, rgba(255,255,255,0.12) 0 1px, rgba(0,0,0,0) 1px 44px)`,
    `repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0 1px, rgba(0,0,0,0) 1px 44px)`,
    // base ligeramente más clara para diferenciar niveles
    `linear-gradient(#0b0b0b, #0b0b0b)`,
  ].join(","),
};

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]"
      style={style}
    />
  );
}

// ======== Terminal Engine ========
const WELCOME_LINES = [
  "Bienvenido a la terminal de Xavier Ignacio Guerrero",
  "Escribí 'help' para ver comandos disponibles.",
];

const COMMANDS = {
  help: { desc: "Lista comandos disponibles", usage: "help" },
  about: { desc: "Perfil y resumen", usage: "about" },
  skills: { desc: "Habilidades técnicas", usage: "skills" },
  projects: { desc: "Lista de proyectos (usa 'open projects <n>' o 'code projects <n>')", usage: "projects" },
  exp: { desc: "Experiencia profesional", usage: "exp [n]" },
  contact: { desc: "Email y redes", usage: "contact" },
  clear: { desc: "Limpia la terminal", usage: "clear" },
  theme: { desc: "Alterna tema oscuro/claro", usage: "theme" },
  open: { desc: "Abre enlaces. Ej: 'open projects 1' o 'site projects 1'", usage: "open <projects> <n> | site <projects> <n>" },
  code: { desc: "Abre el repositorio del proyecto", usage: "code projects <n>" },
  ascii: { desc: "Muestra logo ASCII", usage: "ascii" },
};

function useTheme() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const cls = document.documentElement.classList;
    dark ? cls.add("dark") : cls.remove("dark");
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}

export default function App() {
  const { dark, toggle } = useTheme();
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");
  const [cursor, setCursor] = useState(-1);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const inputRef = useRef(null);
  const liveRef = useRef(null);

  useEffect(() => {
    setHistory((h) => [
      ...h,
      ...WELCOME_LINES.map((l) => ({ cmd: null, out: l })),
      { cmd: null, out: `MOTD: ${DATA.profile.motd}` },
    ]);
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  useEffect(() => {
    if (liveRef.current) liveRef.current.scrollTop = liveRef.current.scrollHeight;
  }, [history]);

  function print(lines) {
    setHistory((h) => [...h, ...(Array.isArray(lines) ? lines : [lines])]);
  }

  function handleCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    print({ cmd, out: null });
    setCursor(-1);
    const [base, ...args] = cmd.split(/\s+/);

    switch (base.toLowerCase()) {
      case "help":
        print(Object.entries(COMMANDS).map(([k, v]) => ({ cmd: null, out: `${k.padEnd(8)} – ${v.desc}  (${v.usage})` })));
        break;
      case "about":
        print([
          { cmd: null, out: `${DATA.profile.name} — ${DATA.profile.role}` },
          { cmd: null, out: DATA.profile.location },
          { cmd: null, out: DATA.profile.tagline },
          { cmd: null, out: `Disponibilidad: ${DATA.profile.availability}` },
          { cmd: null, out: `Idiomas: ${DATA.profile.languages.join(", ")}` },
        ]);
        break;
      case "skills":
        Object.entries(DATA.skills).forEach(([cat, list]) => print({ cmd: null, out: `${cat}: ${list.join(", ")}` }));
        break;
      case "projects":
        DATA.projects.forEach((p, i) => print({ cmd: null, out: `${i + 1}. ${p.title} — ${p.description} [${p.stack.join(", ")}]` }));
        print({ cmd: null, out: "Sugerencia: 'open projects 1' | 'code projects 1' | 'site projects 1'" });
        break;
      case "exp":
        if (args[0]) {
          const idx = Number(args[0]) - 1;
          const e = DATA.experience[idx];
          if (!e) { print({ cmd: null, out: "Índice inválido." }); break; }
          print([{ cmd: null, out: `${idx + 1}. ${e.title} @ ${e.company} (${e.period})` }, ...e.highlights.map((b) => ({ cmd: null, out: `• ${b}` }))]);
        } else {
          DATA.experience.forEach((e, i) => print({ cmd: null, out: `${i + 1}. ${e.title} @ ${e.company} (${e.period})` }));
          print({ cmd: null, out: "Usa 'exp 1' para ver detalles." });
        }
        break;
      case "contact":
        print([
          { cmd: null, out: `Email: ${DATA.profile.email}` },
          { cmd: null, out: `GitHub: ${DATA.profile.links.github}` },
          { cmd: null, out: `LinkedIn: ${DATA.profile.links.linkedin}` },
        ]);
        break;
      case "open": {
        const type = args[0];
        const entity = args[1];
        const idx = Number(args[2]) - 1;
        if (entity !== "projects" || Number.isNaN(idx)) { print({ cmd: null, out: "Uso: open projects <n>  |  open site projects <n>" }); break; }
        const p = DATA.projects[idx];
        if (!p) return print({ cmd: null, out: "Proyecto no encontrado." });
        const url = type === "site" ? p.site_url || p.demo_url : p.demo_url || p.site_url;
        if (!url) return print({ cmd: null, out: "No hay demo/site disponible." });
        window.open(url, "_blank", "noopener,noreferrer");
        print({ cmd: null, out: `Abriendo: ${url}` });
        break;
      }
      case "code": {
        const entity = args[0];
        const idx = Number(args[1]) - 1;
        if (entity !== "projects" || Number.isNaN(idx)) { print({ cmd: null, out: "Uso: code projects <n>" }); break; }
        const p = DATA.projects[idx];
        if (!p || !p.code_url) return print({ cmd: null, out: "Repo no disponible." });
        window.open(p.code_url, "_blank", "noopener,noreferrer");
        print({ cmd: null, out: `Abriendo repo: ${p.code_url}` });
        break;
      }
      case "ascii":
        print([
          { cmd: null, out: " __  __  ___   " },
          { cmd: null, out: " \\ \\/ / |_ _|  " },
          { cmd: null, out: "  >  <   | |   " },
          { cmd: null, out: " /_/\\_\\ |___|  " },
          { cmd: null, out: "               " },
          { cmd: null, out: "   X I G       " },
          { cmd: null, out: `   ${DATA.profile.name}` },
        ]);
        break;
      case "theme": {
        const next = !dark;
        toggle();
        print({ cmd: null, out: `Tema: ${next ? "oscuro" : "claro"}` });
        break;
      }
      case "clear":
        setHistory([]);
        break;
      default:
        print({ cmd: null, out: `Comando no encontrado: ${base}. Escribí 'help'.` });
        break;
    }
  }

  function onKeyDown(e) {
    if (e.key === "Enter") { handleCommand(input); setInput(""); }
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      const cmds = history.filter((h) => h.cmd).map((h) => h.cmd);
      const next = cursor + 1;
      if (cmds.length && next < cmds.length) { setCursor(next); setInput(cmds[cmds.length - 1 - next]); }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const cmds = history.filter((h) => h.cmd).map((h) => h.cmd);
      const next = cursor - 1;
      if (next >= 0) { setCursor(next); setInput(cmds[cmds.length - 1 - next]); }
      else { setCursor(-1); setInput(""); }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.trim();
      const options = Object.keys(COMMANDS).filter((c) => c.startsWith(partial));
      if (options.length === 1) setInput(options[0] + " ");
    }
  }

  function onMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMouse({ x: Math.min(Math.max(x, 0), 1), y: Math.min(Math.max(y, 0), 1) });
  }

  return (
    <div
      className="relative min-h-screen bg-white text-neutral-900 dark:bg-[#0a0a0a] dark:text-[#d1d1d1] font-mono"
      onMouseMove={onMouseMove}
    >
      {/* Fondo interactivo */}
      <InteractiveBackdrop mouse={mouse} dark={dark} />

        <div className="relative z-10">
    <div className="max-w-4xl mx-auto px-4 py-6"></div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm">
            <span className="text-emerald-400">{DATA.profile.name}</span>
            <span className="text-neutral-500"> — {DATA.profile.role}</span>
          </div>
          <button
            onClick={() => handleCommand("theme")}
            className="text-xs border border-neutral-700 px-2 py-1 rounded hover:bg-neutral-900 dark:hover:bg-neutral-200"
          >
            theme
          </button>
        </div>

        {/* Terminal Window */}
        <div
          ref={liveRef}
          className="h-[70vh] overflow-y-auto rounded border border-neutral-300 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-black/40"
          aria-live="polite"
        >
          {history.map((row, i) => (
            <div key={i} className="whitespace-pre-wrap leading-relaxed">
              {row.cmd !== null ? (
                <div>
                  <span className="text-emerald-400">guest@xavier</span>
                  <span className="text-neutral-400">:~$</span> {row.cmd}
                </div>
              ) : (
                <div className="text-neutral-700 dark:text-neutral-200">{row.out}</div>
              )}
            </div>
          ))}

          {/* Prompt */}
          <div className="flex items-center gap-2 mt-2">
            <div>
              <span className="text-emerald-400">guest@xavier</span>
              <span className="text-neutral-400">:~$</span>
            </div>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              className="flex-1 bg-transparent outline-none text-neutral-900 dark:text-neutral-100 caret-emerald-400"
              aria-label="Terminal input"
              autoFocus
            />
          </div>
        </div>

        {/* Footer quick help */}
        <div className="mt-3 text-xs text-neutral-500">
          Tips: <code>help</code>, <code>about</code>, <code>skills</code>, <code>projects</code>, <code>exp</code>, <code>contact</code>, <code>ascii</code>, <code>theme</code>
        </div>
      </div>

      </div>
  

      {/* Tailwind helpers */}
      <style>{`
        ::selection { background: rgba(16,185,129,.25); }
        input::placeholder { color: #6b7280; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}
