import React, { Component, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from 'react-leaflet';
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Download,
  Sparkles, Menu, X, ExternalLink, BookOpen, BrainCircuit, Eye,
  Database, Code2, Heart, MapPin, Lightbulb, FlaskConical,
  GraduationCap, Award, Send, MousePointer2, Star, PencilLine,
  Leaf, Paperclip
} from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import './style.css';

type Project = {
  n: string;
  title: string;
  category: string;
  desc: string;
  stack: string[];
  accent: string;
  icon: React.ReactNode;
  repo: string;
  details: string[];
  status: string;
};

const projects: Project[] = [
  {
    n: '01',
    title: 'AvatarX AI',
    category: 'Multimodal AI · Conversational systems',
    desc: 'A personalized virtual human system combining conversational AI, speech recognition, voice synthesis and facial animation for more natural human-computer interaction.',
    stack: ['Python', 'FastAPI', 'Faster-Whisper', 'Coqui XTTS-v2', 'LLM integration'],
    accent: 'lilac',
    icon: <BrainCircuit />,
    repo: 'https://github.com/Vaishnavi-bele/Avatar-x',
    details: [
      'FastAPI backend with a conversational LLM engine and session-based memory.',
      'Faster-Whisper speech recognition and Coqui XTTS-v2 voice synthesis integrations.',
      'OpenCV face processing, emotion-based animation presets and audio-amplitude mouth movement.'
    ],
    status: 'Active development'
  },
  {
    n: '02',
    title: 'VisionSpeak',
    category: 'Computer Vision · Real-time interaction',
    desc: 'An educational computer-vision companion for children that detects and tracks everyday objects, interprets scenes and retrieves explanations from a local knowledge base.',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'SORT'],
    accent: 'mint',
    icon: <Eye />,
    repo: 'https://github.com/Vaishnavi-bele/VisionSpeak',
    details: [
      'Real-time webcam capture with YOLOv8 object detection and SORT tracking.',
      'Scene understanding, spatial positioning and short-term object memory.',
      'Local educational knowledge base with child-friendly explanations.'
    ],
    status: 'Active development'
  },
  {
    n: '03',
    title: 'BreastGuard AI',
    category: 'Healthcare ML · Classification',
    desc: 'An educational project exploring benign-versus-malignant breast tumour classification using numerical cell-nuclei measurements and histopathology images.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'TensorFlow', 'MobileNetV2'],
    accent: 'peach',
    icon: <Heart />,
    repo: 'https://github.com/Vaishnavi-bele/BreastGuard',
    details: [
      'Machine-learning classification using numerical measurements of cell nuclei.',
      'Data preprocessing and evaluation of Logistic Regression, Random Forest and SVM.',
      'MobileNetV2-based image classification workflow for histopathology images.'
    ],
    status: 'Educational project'
  },
  {
    n: '04',
    title: 'DataWhisperer',
    category: 'Data Intelligence · Natural language to SQL',
    desc: 'An AI-powered data intelligence platform that turns plain-English questions into SQL, visualizations and actionable dataset insights.',
    stack: ['Python', 'FastAPI', 'Streamlit', 'Pandas', 'Plotly', 'SQLite'],
    accent: 'butter',
    icon: <Database />,
    repo: 'https://github.com/Vaishnavi-bele/DataWhisperer',
    details: [
      'CSV upload with automatic numeric, categorical and datetime schema detection.',
      'Natural-language-to-SQL using an LLM and rule-based fallback, with SELECT-only query safety.',
      'Automatic charts, statistical insights, trend analysis and Isolation Forest anomaly detection.'
    ],
    status: 'Project repository'
  },
  {
    n: '05',
    title: 'AI Virtual Drawing Board',
    category: 'Computer Vision · Human-computer interaction',
    desc: 'A touch-free creative canvas where hand gestures become a drawing tool through a webcam.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
    accent: 'blue',
    icon: <MousePointer2 />,
    repo: 'https://github.com/Vaishnavi-bele/AI-virtual-Drawing-Board',
    details: [
      'Real-time hand tracking with MediaPipe.',
      'Gesture-based drawing, color selection and eraser mode.',
      'Live canvas rendering through OpenCV.'
    ],
    status: 'Project repository'
  }
];

const locations = [
  {
    name: 'Chandrapur',
    coords: [19.9615, 79.2961] as [number, number],
    period: '2020 — 2022',
    role: 'The foundations',
    place: 'Vidya Vihar Convent High School · Maruti Junior College',
    story: 'School years and higher secondary education shaped the curiosity, discipline and problem-solving habits that started this journey.',
    tag: 'Where it began',
    color: '#e58c63'
  },
  {
    name: 'Nagpur',
    coords: [21.1458, 79.0882] as [number, number],
    period: '2022 — 2026',
    role: 'Learning to build',
    place: 'Karmaveer Dadasaheb Kannamwar College of Engineering',
    story: 'B.Tech in Artificial Intelligence and Data Science. Explored programming, data analysis and machine learning through academic projects.',
    tag: 'B.Tech · 76.20%',
    color: '#8c9b58'
  },
  {
    name: 'Kharghar · Navi Mumbai',
    coords: [19.0473, 73.0699] as [number, number],
    period: 'Aug 2026 — Present',
    role: 'Going deeper into AI',
    place: 'Centre for Development of Advanced Computing (CDAC)',
    story: 'Pursuing the PG Certificate Programme in AI, collaborating with peers and continuing to explore practical AI systems.',
    tag: 'PGCP-AI',
    color: '#9274b5'
  }
];

function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    ['About', '#about'],
    ['Journey', '#journey'],
    ['Projects', '#projects'],
    ['Playground', '#playground'],
    ['Contact', '#contact']
  ];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="nav">
        <a className="brand" href="#home">
          <span className="brand-mark">v.</span>
          <span>
            vaishnavi's <b>lab</b>
            <small>AI / ML · DATA SCIENCE</small>
          </span>
        </a>

        <nav
          id="primary-navigation"
          className={open ? 'nav-links open' : 'nav-links'}
          aria-label="Primary navigation"
        >
          {links.map(([t, h]) => (
            <a key={t} href={h} onClick={() => setOpen(false)}>{t}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="resume-pill" href="/assets/vaishnavi-resume.pdf" download>
            <Download size={15} /> Resume
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="primary-navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          A NOTEBOOK OF CURIOSITY & CODE
          <span className="tiny-star" aria-hidden="true">✳</span>
        </div>

        <h1>
          Turning smart ideas<br />
          into <em>everyday tools.</em>
        </h1>

        <p className="hero-lede">
          Hi, I'm <b>Vaishnavi</b> — an AI/ML enthusiast who loves exploring
          how intelligent systems can solve real-world problems.
        </p>

        <div className="hero-buttons">
          <a className="button button-dark" href="#projects">
            Explore my work <ArrowUpRight size={17} />
          </a>
          <a className="text-link" href="#journey">
            Follow my journey <ArrowDownRight size={16} />
          </a>
        </div>

        <div className="hero-meta">
          <span><i /> Currently learning at CDAC</span>
          <span>Python · ML · Computer Vision</span>
        </div>
      </div>

      <div className="hero-art">
        <span className="hero-orbit-doodle" aria-hidden="true"><Leaf size={29} /></span>
        <span className="hero-paperclip-doodle" aria-hidden="true"><Paperclip size={25} /></span>
        <div className="art-paper">
          <img
            src="/assets/vaishnavi-avatar.gif"
            alt="Illustrated Vaishnavi with a laptop and AI assistant"
            fetchPriority="high"
            decoding="async"
          />
          <span className="art-caption">one experiment at a time <span>↗</span></span>
        </div>
      </div>

      <a className="scroll-cue" href="#about">
        <span /> SCROLL TO EXPLORE
      </a>
    </section>
  );
}

function SectionHeading({
  kicker,
  title,
  sub
}: {
  kicker: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="section-heading">
      <div className="eyebrow">{kicker}</div>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="about section-wrap" id="about">
      <div className="about-card">
        <div className="about-photo about-portrait-panel">
          <span className="about-hello">hello!</span>
          <span className="about-orbit orbit-a" />
          <span className="about-orbit orbit-b" />
          <span className="about-spark spark-a"><Leaf size={31} /></span>
          <span className="about-spark spark-b"><PencilLine size={25} /></span>

          <div className="about-avatar-frame">
            <img
              src="/assets/vaishnavi-avatar.gif"
              alt="Vaishnavi's illustrated AI developer avatar"
              loading="lazy"
              decoding="async"
            />
          </div>

          <span className="photo-caption">the human behind the models</span>
          <span className="about-side-doodle">ideas<br />in motion ↗</span>
        </div>

        <div className="about-copy about-story-copy">
          <div className="about-kicker">CHAPTER 01 · THE PERSON BEHIND THE PROJECTS</div>
          <div className="hand-title">
            A little about<br /><span>me!</span><i><Leaf size={24} /></i>
          </div>
          <div className="hand-intro">Hi, I'm Vaishnavi.</div>

          <p>
            I'm an AI and Data Science graduate currently pursuing PGCP-AI at CDAC.
            I enjoy turning questions into experiments, exploring patterns in data
            and building practical applications with machine learning and computer vision.
          </p>

          <p>
            My favourite part of technology is the moment an idea stops being just an idea —
            and becomes something someone can actually use.
          </p>

          <div className="about-facts">
            <span><GraduationCap /> B.Tech · AI & Data Science</span>
            <span><FlaskConical /> Curious by nature</span>
            <span><Code2 /> Builder in progress</span>
          </div>

          <a className="about-resume-link" href="/assets/vaishnavi-resume.pdf" download>
            Get the short version (resume) <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="margin-note">
        P.S. I believe good questions lead to great things. <span>♡</span>
      </div>
    </section>
  );
}

function JourneyMapController({ active }: { active: number }) {
  const map = useMap();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const location = locations[active];

    if (!location) return;

    map.flyTo(location.coords, 7, {
      animate: !reduceMotion,
      duration: reduceMotion ? 0 : 1.15,
      easeLinearity: 0.25
    });
  }, [active, map, reduceMotion]);

  return null;
}

function Journey() {
  const [active, setActive] = useState(0);
  const [tileError, setTileError] = useState(false);
  const reduceMotion = useReducedMotion();

  const current = locations[active];

  return (
    <section className="journey section-wrap" id="journey">
      <SectionHeading
        kicker="CHAPTER 02 · PLACES & MILESTONES"
        title={
          <>
            A journey, <em>in little dots.</em>
          </>
        }
        sub="Every place added a new layer to the story. Pick a pin to open that chapter."
      />

      <div className="journey-layout">
        <div className="map-shell">
          <div className="map-label">
            <MapPin size={14} />
            INDIA · MY LEARNING TRAIL
          </div>

          <MapContainer
            center={[20.5, 78.9]}
            zoom={5}
            scrollWheelZoom={false}
            zoomControl={true}
            className="india-map"
          >
            <JourneyMapController active={active} />

            <TileLayer
              eventHandlers={{
                tileerror: () => setTileError(true),
                tileload: () => setTileError(false)
              }}
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {locations.map((location, index) => (
              <CircleMarker
                key={location.name}
                center={location.coords}
                radius={active === index ? 12 : 7}
                pathOptions={{
                  color: '#fffaf1',
                  weight: active === index ? 4 : 2,
                  fillColor: location.color,
                  fillOpacity: active === index ? 1 : 0.65
                }}
                eventHandlers={{
                  click: () => setActive(index)
                }}
              >
                {active === index && (
                  <Tooltip
                    direction="top"
                    offset={[0, -10]}
                    opacity={1}
                    permanent
                    className="map-tooltip"
                  >
                    {location.name}
                  </Tooltip>
                )}
              </CircleMarker>
            ))}
          </MapContainer>

          {tileError && (
            <div className="map-tile-warning" role="status">
              Map tiles could not load. You can still explore every location
              using the chapter buttons.
            </div>
          )}

          <div className="map-footnote">
            Select a marker or chapter to explore <span>↗</span>
          </div>
        </div>

        <div className="journey-detail">
          <div className="detail-index">
            0{active + 1} / 03 <span>· FIELD NOTES</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion
                  ? undefined
                  : { opacity: 0, y: -8 }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.22
              }}
            >
              <div
                className="detail-tag"
                style={{ color: current.color }}
              >
                {current.tag}
              </div>

              <div className="detail-period">
                {current.period}
              </div>

              <h3>{current.name}</h3>

              <h4>{current.role}</h4>

              <p>{current.story}</p>

              <div className="detail-place">
                <MapPin size={16} />
                {current.place}
              </div>
            </motion.div>
          </AnimatePresence>

          
        <div className="journey-tabs">
        {locations.map((location, index) => (
            <button
            key={location.name}
            type="button"
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            className={active === index ? 'selected' : ''}
            aria-pressed={active === index}
            >
            <span style={{ background: location.color }} />
            {location.name.split(' ·')[0]}
            </button>
        ))}
        </div>


          <div className="detail-note">
            <Star size={14} />
            Every chapter leaves me with something new to learn.
          </div>
        </div>
      </div>

      <div className="journey-bottom-note">
        A little farther each day <span>〰</span>
      </div>
    </section>
  );
}


function Projects() {
  const [selected, setSelected] = useState<number | null>(null);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const reduceMotion = useReducedMotion();

  // Modal keyboard and focus management
  useEffect(() => {
    if (selected === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
        return;
      }

      if (event.key !== 'Tab') return;

      const dialog = document.querySelector('.case-modal');

      const focusable = dialog?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [selected]);

  // Close modal
  const closeModal = () => {
    setSelected(null);
  };

  return (
    <section className="projects section-wrap" id="projects">

      <SectionHeading
        kicker="CHAPTER 03 · THE EXPERIMENT SHELF"
        title={
          <>
            Things I've <em>made.</em>
          </>
        }
        sub="A few ideas that escaped my notebook and became real projects."
      />

      {/* PROJECT CARDS */}
      <div className="project-grid">

        {projects.map((p, i) => (
          <motion.article
            key={p.n}
            className={`project-card ${p.accent} ${
              activeCard === i || selected === i ? 'selected' : ''
            }`}

            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 24 }
            }

            whileInView={
              reduceMotion
                ? undefined
                : { opacity: 1, y: 0 }
            }

            viewport={{
              once: true,
              amount: 0.15
            }}

            transition={{
              delay: i * 0.07,
              duration: 0.45
            }}

            // Mouse hover selection
            onMouseEnter={() => setActiveCard(i)}
            onMouseLeave={() => setActiveCard(null)}

            // Keyboard focus selection
            onFocusCapture={() => setActiveCard(i)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setActiveCard(null);
              }
            }}
          >

            <div className="project-top">
              <span className="project-number">
                {p.n} / EXPERIMENT
              </span>

              <span className="project-icon">
                {p.icon}
              </span>
            </div>

            <div className="project-category">
              {p.category}
            </div>

            <h3>{p.title}</h3>

            <p>{p.desc}</p>

            <div className="stack">
              {p.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>

            <div className="project-bottom">

              <span className="project-status">
                <i />
                {p.status}
              </span>

              <button
                type="button"
                className="details-link"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setSelected(i);
                }}
                aria-haspopup="dialog"
                aria-label={`Open case file for ${p.title}`}
              >
                Open case file
                <ArrowUpRight size={15} />
              </button>

            </div>
          </motion.article>
        ))}

      </div>

      {/* PROJECT FOOTER */}
      <div className="project-foot">

        <span>
          More experiments live in the workshop.
        </span>

        <a
          href="https://github.com/Vaishnavi-bele"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore all repositories
          <Github size={16} />
        </a>

      </div>

      {/* PROJECT DETAILS MODAL */}
      <AnimatePresence>

        {selected !== null && (
          <motion.div
            className="modal-backdrop"

            initial={
              reduceMotion
                ? false
                : { opacity: 0 }
            }

            animate={{ opacity: 1 }}

            exit={
              reduceMotion
                ? undefined
                : { opacity: 0 }
            }

            onClick={closeModal}
          >

            <motion.div
              className="case-modal"

              role="dialog"
              aria-modal="true"
              aria-labelledby="case-modal-title"
              aria-describedby="case-modal-description"

              initial={
                reduceMotion
                  ? false
                  : { y: 24, scale: 0.97 }
              }

              animate={{
                y: 0,
                scale: 1
              }}

              exit={
                reduceMotion
                  ? undefined
                  : { y: 20, scale: 0.97 }
              }

              onClick={(event) => event.stopPropagation()}
            >

              {/* CLOSE BUTTON */}
              <button
                ref={closeButtonRef}
                type="button"
                className="modal-close"
                onClick={closeModal}
                aria-label="Close project details"
              >
                <X />
              </button>

              {/* PROJECT INFORMATION */}
              <div className="eyebrow">
                CASE FILE · {projects[selected].n}
              </div>

              <h3 id="case-modal-title">
                {projects[selected].title}
              </h3>

              <p id="case-modal-description">
                {projects[selected].desc}
              </p>

              <h4>Inside the experiment</h4>

              <ul>
                {projects[selected].details.map((detail) => (
                  <li key={detail}>
                    {detail}
                  </li>
                ))}
              </ul>

              {/* TECHNOLOGY STACK */}
              <div className="stack">
                {projects[selected].stack.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              {/* GITHUB LINK */}
              <a
                className="button button-dark"
                href={projects[selected].repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
                <ExternalLink size={15} />
              </a>

              <p className="modal-disclaimer">
                Project descriptions summarize the public repository
                and supplied resume. Check each repository for the
                latest implementation details.
              </p>

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>

    </section>
  );
}


const playground = [
  {
    icon: <BrainCircuit />,
    title: 'Machine learning',
    desc: 'A model studies past examples, spots a pattern and makes a prediction for something it has never seen before.',
    tools: 'Scikit-learn · Regression · Classification',
    color: 'lilac',
    kind: 'ml',
    caption: 'A tiny prediction lab',
    note: 'What might the next value be?'
  },
  {
    icon: <Eye />,
    title: 'Computer vision',
    desc: 'A camera becomes a pair of curious eyes: finding objects, drawing bounding boxes and understanding what is happening in a scene.',
    tools: 'OpenCV · YOLO · MediaPipe',
    color: 'mint',
    kind: 'vision',
    caption: 'Look closer. Find the object.',
    note: 'DETECTION IN PROGRESS'
  },
  {
    icon: <BookOpen />,
    title: 'Deep learning',
    desc: 'Layers of connected neurons learn useful representations, gradually turning raw input into meaningful signals.',
    tools: 'TensorFlow · PyTorch · Neural networks',
    color: 'peach',
    kind: 'deep',
    caption: 'Inside a neural network',
    note: 'Signals travel layer by layer'
  },
  {
    icon: <Database />,
    title: 'Data science',
    desc: 'A dataset is full of clues. Summaries, distributions and relationships help turn scattered numbers into a clear story.',
    tools: 'Pandas · NumPy · Matplotlib',
    color: 'butter',
    kind: 'data',
    caption: 'A dataset, decoded',
    note: 'Explore the shape of the data'
  },
  {
    icon: <Code2 />,
    title: 'NLP & language AI',
    desc: 'Text can be cleaned, split into tokens and explored for meaning — helping computers work with everyday language.',
    tools: 'Text processing · Tokenization · LLM concepts',
    color: 'blue',
    kind: 'nlp',
    caption: 'From words to meaning',
    note: 'A sentence becomes signals'
  }
];
function PlaygroundVisual({ kind }: { kind: string }) {
  if (kind === 'ml') {
    return (
      <div className="lab-visual ml-visual">
        <div className="visual-label">PREDICTION / 01</div>
        <svg viewBox="0 0 360 205" role="img" aria-label="Illustrative regression chart with experience on the X axis and model growth on the Y axis">
          <path d="M34 18V158H337" className="chart-axis" />
          <path d="M42 139 C92 121 117 119 157 93 S235 63 320 28" className="trend-line" />
          <path d="M42 139 C92 121 117 119 157 93 S235 63 320 28 L320 158 L42 158Z" className="trend-area" />
          {[[53,132],[78,118],[105,126],[131,100],[155,105],[182,82],[207,90],[236,61],[259,70],[283,43]].map(([x,y],i) => (
            <circle key={i} cx={x} cy={y} r="5" className="data-dot" />
          ))}
          <circle cx="320" cy="28" r="8" className="prediction-dot" />
          <path d="M320 28V158" className="prediction-guide" />
          <text x="42" y="178" className="chart-tick">EXPERIENCE →</text>
          <text x="260" y="178" className="chart-tick">PREDICT</text>
          <text x="8" y="20" className="axis-label" transform="rotate(-90 8 20)">Y · MODEL GROWTH</text>
          <text x="112" y="198" className="axis-label">X · PRACTICE / EXPERIENCE</text>
          <text x="258" y="17" className="growth-note">growth ↗</text>
        </svg>
        <div className="visual-foot">
          <span className="mini-spark"><Leaf size={14} /></span>
          Train → learn → predict
        </div>
      </div>
    );
  }

  if (kind === 'vision') {
    return (
      <div className="lab-visual vision-visual">
        <div className="visual-label">DEMO FRAME / 02</div>
        <svg viewBox="0 0 360 190" role="img" aria-label="Computer vision scene with object detection boxes">
          <rect x="24" y="20" width="312" height="145" rx="12" className="camera-frame" />
          <path d="M24 119 Q90 92 150 120 T336 112 V165 H24Z" className="scene-ground" />
          <circle cx="92" cy="70" r="22" className="scene-sun" />
          <rect x="145" y="70" width="62" height="63" rx="9" className="scene-object" />
          <path d="M153 70V58H199V70" className="scene-object" />
          <rect x="138" y="61" width="77" height="81" rx="5" className="detect-box" />
          <rect x="227" y="92" width="45" height="39" rx="5" className="scene-second" />
          <rect x="220" y="85" width="60" height="54" rx="5" className="detect-box detect-box-alt" />
          <path d="M28 34h12M28 34v12M332 34h-12M332 34v12M28 151h12M28 151v-12M332 151h-12M332 151v-12" className="camera-corners" />
          <text x="143" y="53" className="detect-label">OBJECT 01</text>
          <text x="224" y="78" className="detect-label">OBJECT 02</text>
          <path d="M25 94H335" className="scan-line" />
        </svg>
        <div className="visual-foot">
          <span className="live-dot" />
          Detect · Track · Understand
        </div>
      </div>
    );
  }

  if (kind === 'deep') {
    return (
      <div className="lab-visual deep-visual">
        <div className="visual-label">NEURAL NETWORK / 03</div>
        <svg viewBox="0 0 360 190" role="img" aria-label="Neural network with connected layers">
          <g className="network-lines">
            {[
              [48,50,145,35],[48,50,145,95],[48,50,145,155],
              [48,95,145,35],[48,95,145,95],[48,95,145,155],
              [48,140,145,35],[48,140,145,95],[48,140,145,155],
              [145,35,250,55],[145,35,250,130],[145,95,250,55],
              [145,95,250,130],[145,155,250,55],[145,155,250,130],
              [250,55,315,95],[250,130,315,95]
            ].map((l, i) => (
              <line key={i} x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} />
            ))}
          </g>
          {[
            [48,50],[48,95],[48,140],
            [145,35],[145,95],[145,155],
            [250,55],[250,130],[315,95]
          ].map(([x,y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === 8 ? 11 : 8}
              className={`neuron n${i % 3}`}
            />
          ))}
          <text x="30" y="178" className="chart-tick">INPUT</text>
          <text x="127" y="178" className="chart-tick">HIDDEN</text>
          <text x="286" y="178" className="chart-tick">OUTPUT</text>
        </svg>
        <div className="visual-foot">
          <span className="mini-spark"><Leaf size={14} /></span>
          Many small connections. One learned pattern.
        </div>
      </div>
    );
  }

  if (kind === 'data') {
    return (
      <div className="lab-visual data-visual">
        <div className="visual-label">SAMPLE DATA / 04</div>

        <div className="data-stat-row">
          <div><small>ROWS</small><b>1,240</b></div>
          <div><small>FEATURES</small><b>08</b></div>
          <div><small>TREND</small><b>↑</b></div>
        </div>

        <svg viewBox="0 0 360 132" role="img" aria-label="Data science chart showing category values">
          <path d="M20 108H340" className="chart-axis" />
          {[52,78,42,96,65,112,83].map((h,i) => (
            <g key={i}>
              <rect
                x={35 + i * 44}
                y={108 - h}
                width="23"
                height={h}
                rx="6"
                className={`bar bar-${i % 3}`}
              />
              <text
                x={46 + i * 44}
                y="125"
                textAnchor="middle"
                className="chart-tick"
              >
                {['A','B','C','D','E','F','G'][i]}
              </text>
            </g>
          ))}
        </svg>

        <div className="visual-foot">
          <span className="mini-spark"><Leaf size={14} /></span>
          Illustrative sample · clean → explore → explain
        </div>
      </div>
    );
  }

  return (
    <div className="lab-visual nlp-visual">
      <div className="visual-label">LANGUAGE NOTES / 05</div>

      <div className="chat-bubble" aria-label="Example sentence for tokenization">
        “The little model found a pattern in the words.”
      </div>

      <div className="token-row">
        <span>The</span>
        <span>little</span>
        <span className="token-focus">model</span>
        <span>found</span>
      </div>

      <div className="token-row">
        <span>a</span>
        <span className="token-focus token-focus-late">pattern</span>
        <span>in</span>
        <span>words</span>
      </div>

      <div className="token-connect">
        01 tokenise <span>→</span> 02 represent <span>→</span> 03 understand
      </div>

      <div className="visual-foot">
        <span className="mini-spark"><Leaf size={14} /></span>
        Language, broken into useful pieces
      </div>
    </div>
  );
}

function Playground() {
  const [active, setActive] = useState(0);
  const current = playground[active];
  const reduceMotion = useReducedMotion();

  return (
    <section className="playground section-wrap" id="playground">
      <SectionHeading
        kicker="CHAPTER 04 · THE PLAYGROUND"
        title={<>A mind full of <em>what ifs.</em></>}
        sub="Little corners of AI I'm exploring, testing and learning from — one experiment at a time."
      />

      <div className="playground-intro">
        <span className="play-intro-star"><PencilLine size={19} /></span>
        <span>
          <b>THE CURIOSITY CORNER</b> · Pick a topic to peek inside my notebook.
        </span>
        <span className="play-intro-note">tiny ideas, visual experiments ↗</span>
      </div>

      <div className="playground-board">
        <div className="play-list" role="tablist" aria-label="AI topics">
          {playground.map((p, i) => (
            <button
              key={p.title}
              id={`play-tab-${i}`}
              role="tab"
              aria-controls="playground-panel"
              aria-selected={active === i}
              className={active === i ? 'active' : ''}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className={`play-icon ${p.color}`}>{p.icon}</span>
              <span className="play-label">
                <b>{p.title}</b>
                <small>EXPERIMENT 0{i + 1}</small>
              </span>
              <ArrowUpRight className="play-arrow" size={16} />
            </button>
          ))}
        </div>

        <div
          id="playground-panel"
          role="tabpanel"
          aria-labelledby={`play-tab-${active}`}
          className={`play-detail play-detail-${current.color}`}
        >
          <div className="play-detail-content">
            <div className="play-detail-kicker">A LITTLE FIELD NOTE · 0{active + 1}</div>
            <h3>{current.title}</h3>
            <p>{current.desc}</p>
            <div className="play-tools-label">TOOLS & IDEAS</div>

            <div className="play-tool-chips">
              {current.tools.split(' · ').map(tool => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>

          <div className="play-visual-wrap">
            <div className="play-visual-heading">
              <span>{current.caption}</span>
              <small>{current.note}</small>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.kind}
                initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.28 }}
              >
                <PlaygroundVisual kind={current.kind} />
              </motion.div>
            </AnimatePresence>

            <span className="play-doodle-corner" aria-hidden="true">
              <Paperclip size={22} />
            </span>
          </div>

          <div className="play-index">
            <b>0{active + 1}</b>
            <span> / 0{playground.length}</span>
          </div>
        </div>
      </div>

      <div className="play-bottom">
        <span className="play-bottom-line" />
        Still learning. Still experimenting. <b>Always curious.</b>
        <span className="play-bottom-arrow">↗</span>
      </div>
    </section>
  );
}
function Achievements() {
  return (
    <section className="achievements section-wrap">
      <div className="achievement-head">
        <div>
          <div className="eyebrow">CHAPTER 05 · LITTLE WINS</div>
          <h2>Notes worth <em>keeping.</em></h2>
        </div>
        <span className="hand-note">small steps count! ↙</span>
      </div>

      <div className="achievement-grid">
        <div className="achievement-item">
          <Award />
          <div>
            <b>Python for Data Science</b>
            <span>NPTEL · IIT Madras · Elite + Silver · 76%</span>
          </div>
          <span className="sticker-star"><Leaf size={18} /></span>
        </div>

        <div className="achievement-item">
          <Award />
          <div>
            <b>Machine Learning</b>
            <span>NPTEL · Regression, Decision Trees, Naive Bayes & Clustering</span>
          </div>
        </div>

        <div className="achievement-item">
          <GraduationCap />
          <div>
            <b>Team Lead · CDAC PGCP-AI</b>
            <span>Coordinating team activities and collaboration</span>
          </div>
        </div>

        <div className="achievement-item">
          <Heart />
          <div>
            <b>NSS · Event Head</b>
            <span>Organized and coordinated college social events</span>
          </div>
        </div>

        <div className="achievement-item">
          <Sparkles />
          <div>
            <b>Social & Content Head</b>
            <span>College Forum · Social media and activities</span>
          </div>
        </div>

        <div className="achievement-item">
          <BookOpen />
          <div>
            <b>Research contribution</b>
            <span>Contributed to academic research and publication</span>
          </div>
        </div>
      </div>
    </section>
  );
}



function Contact() {
  const [showMessageForm, setShowMessageForm] = useState(false);
  const [status, setStatus] = useState<"idle" | "error">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (
      !name ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message
    ) {
      setStatus("error");
      return;
    }

    const gmailUrl = new URL("https://mail.google.com/mail/");

    gmailUrl.searchParams.set("view", "cm");
    gmailUrl.searchParams.set("fs", "1");
    gmailUrl.searchParams.set("to", "vaishnavibele693@gmail.com");
    gmailUrl.searchParams.set(
      "su",
      subject || "Portfolio Contact - New Message"
    );
    gmailUrl.searchParams.set(
      "body",
      `Hello Vaishnavi,

${message}

Regards,
${name}
${email}`
    );

    window.open(
      gmailUrl.toString(),
      "_blank",
      "noopener,noreferrer"
    );

    setStatus("idle");
  }

  function openMessageForm() {
    setShowMessageForm(true);
    setStatus("idle");

    setTimeout(() => {
      document.getElementById("contact-form")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 100);
  }

  function closeMessageForm() {
    setShowMessageForm(false);
    setStatus("idle");
  }

  return (
    <section className="contact section-wrap" id="contact">

      {/* Contact introduction */}
      <div className="contact-card">
        <div className="contact-copy">
          <div className="eyebrow">
            THE LAST PAGE · NOT THE END
          </div>

          <h2>
            Have an interesting problem?
            <br />
            <em>Let's build something intelligent.</em>
          </h2>

          <p>
            I'm always happy to connect with curious people,
            exchange ideas and explore opportunities to build useful things.
          </p>

          <button
            type="button"
            className="button button-dark"
            onClick={openMessageForm}
          >
            Say hello <Send size={16} />
          </button>

          <div className="socials">
            <a
              href="https://github.com/Vaishnavi-bele"
              target="_blank"
              rel="noreferrer"
            >
              <Github /> GitHub <ArrowUpRight size={13} />
            </a>

            <a
              href="https://www.linkedin.com/in/vaishnavi-bele-019316277"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin /> LinkedIn <ArrowUpRight size={13} />
            </a>

            <a href="mailto:vaishnavibele693@gmail.com">
              <Mail /> Email <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="contact-art">
          <div className="contact-doodle-card">
            <span className="contact-doodle-star">
              <PencilLine size={22} />
            </span>

            <span className="contact-doodle-label">
              A GOOD IDEA
              <br />
              STARTS SOMEWHERE
            </span>

            <div className="contact-doodle-icon">
              <Lightbulb size={58} />
            </div>

            <strong>
              Think it.
              <br />
              <em>Build it.</em>
              <br />
              Share it.
            </strong>

            <span className="contact-doodle-foot">
              one curious step at a time ↗
            </span>
          </div>

          <span className="contact-spark">
            <Leaf size={24} />
          </span>
        </div>
      </div>

      {/* Message form: only visible after clicking Say hello */}
      {showMessageForm && (
        <div className="contact-form-card" id="contact-form">

          <button
            type="button"
            className="form-close-button"
            onClick={closeMessageForm}
            aria-label="Close message form"
          >
            ✕
          </button>

          <div className="contact-form-heading">
            <h2>Write a Message</h2>

            <p>
              Send a message directly to{" "}
              <a
                href="mailto:vaishnavibele693@gmail.com"
                className="contact-email-link"
              >
                vaishnavibele693@gmail.com
              </a>.
            </p>
          </div>

          <form
            className="message-form"
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  required
                  maxLength={100}
                />
              </label>

              <label>
                Email
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  maxLength={254}
                />
              </label>
            </div>

            <label>
              Subject (optional)
              <input
                type="text"
                name="subject"
                placeholder="Opportunity, collaboration, or project discussion"
                maxLength={150}
              />
            </label>

            <label>
              Message
              <textarea
                name="message"
                placeholder="Share a brief note about the role, project, or idea you'd like to discuss..."
                required
                rows={6}
                maxLength={5000}
              />
            </label>

            <div className="form-submit-row">
              <button
                type="submit"
                className="button button-dark send-message-button"
              >
                <Send size={17} />
                Send Message
              </button>

              <span className="form-recipient">
                Direct response via vaishnavibele693@gmail.com
              </span>
            </div>

            {status === "error" && (
              <p className="form-error" role="alert">
                Please enter a valid email and complete all required fields.
              </p>
            )}
          </form>
        </div>
      )}

      <footer>
        <span>© 2026 Vaishnavi Bele</span>

        <span>
          Made with curiosity, coffee & a little bit of code{" "}
          <Heart size={13} />
        </span>

        <a href="#home">Back to top ↑</a>
      </footer>

    </section>
  );
}

function App() {
  const [minimumElapsed, setMinimumElapsed] = useState(false);
  const [loaderArtReady, setLoaderArtReady] = useState(false);

  const loading = !minimumElapsed || !loaderArtReady;

  useEffect(() => {
    const minimumShow = window.setTimeout(
      () => setMinimumElapsed(true),
      3200
    );

    const imageFailSafe = window.setTimeout(
      () => setLoaderArtReady(true),
      5200
    );

    return () => {
      window.clearTimeout(minimumShow);
      window.clearTimeout(imageFailSafe);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="portfolio-loader"
            role="status"
            aria-live="polite"
            aria-label="Loading Vaishnavi’s portfolio"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="loader-card">
              <img
                src="/assets/vaishnavi-loader.gif"
                alt="Vaishnavi illustrated character"
                onLoad={() => setLoaderArtReady(true)}
                onError={() => setLoaderArtReady(true)}
              />

              <div className="loader-kicker">A LITTLE MOMENT…</div>
              <h2>Putting the ideas together.</h2>
              <p>Opening Vaishnavi's sketchbook</p>

              <div className="loader-track">
                <span />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Header />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Journey />
        <Projects />
        <Playground />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}

class PortfolioErrorBoundary extends Component<
  React.PropsWithChildren,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Portfolio rendering error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="app-error">
          <h1>Something interrupted the sketchbook.</h1>
          <p>
            Please refresh the page. If the problem continues,
            check the browser console.
          </p>
          <button
            className="button button-dark"
            onClick={() => window.location.reload()}
          >
            Reload portfolio
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root was not found.');
}

createRoot(rootElement).render(
  <React.StrictMode>
    <PortfolioErrorBoundary>
      <App />
    </PortfolioErrorBoundary>
  </React.StrictMode>
);
