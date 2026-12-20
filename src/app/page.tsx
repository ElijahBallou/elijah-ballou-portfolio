"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import styles from "./page.module.css";

const RESUME_URL = "/documents/Elijah_Ballou_Resume_CV_2026.pdf";
const LINKEDIN_URL = "https://www.linkedin.com/in/elijah-ballou-a0574914b/";
const GITHUB_URL = "https://github.com/ElijahBallou";
const LAB_URL = "https://hax-lab.com/";
const EMAIL = "elbal1@morgan.edu";

/* ---------------------------------------------------------------
   Publications, APA 7th edition.
   `source` is split so the container title can be italicised:
   [text before, italic title, text after].
---------------------------------------------------------------- */

type Publication = {
  year: string;
  topic: string;
  authors: string;
  title: string;
  source: [string, string, string];
  doi: string;
};

const publications: Publication[] = [
  {
    year: "2025",
    topic: "Brain-computer interfaces · Accessible gaming",
    authors:
      "Odunze, O., Ballou, E., Kanu, A., Kelly, A., Void, E., & Mack, N. A.",
    title:
      "Inclusive gaming through brain-computer interfaces: The Mind Mastery experience.",
    source: [
      "In T. Z. Ahram, W. Karwowski, & P.-L. Rau (Eds.), ",
      "Human-computer interaction & emerging technologies",
      " (Vol. 195). AHFE International.",
    ],
    doi: "https://doi.org/10.54941/ahfe1006255",
  },
  {
    year: "2025",
    topic: "Programming education · AI tutoring",
    authors: "Ballou, E., Odunze, O., Adeleke, M., & Mack, N. A.",
    title: "PyPro: Think in code. Grow in logic!",
    source: [
      "In T. Z. Ahram, W. Karwowski, & P.-L. Rau (Eds.), ",
      "Human-computer interaction & emerging technologies",
      " (Vol. 195). AHFE International.",
    ],
    doi: "https://doi.org/10.54941/ahfe1006251",
  },
  {
    year: "2025",
    topic: "AI in education · Co-design",
    authors:
      "Mack, N. A., Tandjong, C. W., Adeleke, M. B., Ballou, E., Harry, A., & Panton, J.",
    title:
      "Revolutionizing culturally relevant math education through AI and co-designing strategies.",
    source: [
      "In ",
      "Proceedings of the Extended Abstracts of the CHI Conference on Human Factors in Computing Systems",
      " (pp. 1–6). Association for Computing Machinery.",
    ],
    doi: "https://doi.org/10.1145/3706599.3719835",
  },
  {
    year: "2024",
    topic: "Computer science education · Broadening participation",
    authors:
      "Mack, N. A., Adeleke, M. B., Ballou, E., Davis, D., Ingram, V., & Cox, K.",
    title: "Breaking stereotypes and feeding the STEM pipeline.",
    source: [
      "In B. Stephenson, J. A. Stone, L. Battestilli, S. A. Rebelsky, & L. Shoop (Eds.), ",
      "Proceedings of the 55th ACM Technical Symposium on Computer Science Education",
      " (Vol. 1, pp. 771–777). Association for Computing Machinery.",
    ],
    doi: "https://doi.org/10.1145/3626252.3630793",
  },
  {
    year: "2024",
    topic: "Computing education · Robotics",
    authors:
      "Mack, N. A., Adeleke, M. B., Ingram, V., Ballou, E., Briggs-Belt, J. K., & Jordan, A.",
    title:
      "CodeBears: Key insights gained from a summer coding camp empowering underrepresented youth.",
    source: [
      "In ",
      "2024 Black Issues in Computing Education (BICE)",
      " (pp. 80–86). IEEE.",
    ],
    doi: "https://doi.org/10.1109/BICE60192.2024.00021",
  },
  {
    year: "2023",
    topic: "Virtual reality · Mental health",
    authors: "Meekins, S., Ballou, E., & Mack, N. A.",
    title:
      "Dreadphobia: Evaluating the usability of a virtual reality application in support of mental health.",
    source: [
      "In C. Stephanidis, M. Antona, S. Ntoa, & G. Salvendy (Eds.), ",
      "HCI International 2023 – Late breaking posters",
      " (Communications in Computer and Information Science, Vol. 1957, pp. 397–402). Springer Nature Switzerland.",
    ],
    doi: "https://doi.org/10.1007/978-3-031-49212-9_49",
  },
];

const OWN_NAME = "Ballou, E.";

function Authors({ text }: { text: string }) {
  const parts = text.split(OWN_NAME);
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          {index < parts.length - 1 && <strong>{OWN_NAME}</strong>}
        </span>
      ))}
    </>
  );
}

/* ---------------------------------------------------------------
   Hero signal field: layered EEG-style waves that lean toward
   the pointer. Draws a single still frame when the visitor
   prefers reduced motion.
---------------------------------------------------------------- */

function SignalField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let frame = 0;
    let animation = 0;
    const pointer = { x: 0.62, y: 0.5, active: 0 };
    const target = { x: 0.62, y: 0.5, active: 0 };

    const waves = [
      { color: "22, 136, 255", alpha: 0.55, amp: 0.07, freq: 2.2, speed: 0.012, offset: 0.34 },
      { color: "95, 227, 210", alpha: 0.45, amp: 0.05, freq: 3.4, speed: 0.018, offset: 0.46 },
      { color: "22, 136, 255", alpha: 0.28, amp: 0.09, freq: 1.4, speed: 0.008, offset: 0.58 },
      { color: "160, 182, 255", alpha: 0.22, amp: 0.04, freq: 5.1, speed: 0.024, offset: 0.7 },
      { color: "95, 227, 210", alpha: 0.18, amp: 0.06, freq: 2.8, speed: 0.014, offset: 0.82 },
    ];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = () => {
      pointer.x += (target.x - pointer.x) * 0.06;
      pointer.y += (target.y - pointer.y) * 0.06;
      pointer.active += (target.active - pointer.active) * 0.05;

      context.clearRect(0, 0, width, height);

      waves.forEach((wave, waveIndex) => {
        context.beginPath();
        const baseY = wave.offset * height;

        for (let x = 0; x <= width; x += 4) {
          const t = x / width;
          const distance = Math.abs(t - pointer.x);
          const focus = Math.exp(-distance * distance * 18) * pointer.active;
          const spike =
            Math.sin(t * 60 + frame * wave.speed * 9 + waveIndex) *
            focus *
            0.035;
          const y =
            baseY +
            (Math.sin(t * Math.PI * wave.freq + frame * wave.speed) * wave.amp +
              Math.sin(t * Math.PI * wave.freq * 2.7 - frame * wave.speed * 1.6) *
                wave.amp *
                0.35 +
              spike) *
              height *
              (1 + focus * 1.4) +
            (pointer.y - 0.5) * focus * height * 0.18;

          if (x === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }

        context.strokeStyle = `rgba(${wave.color}, ${wave.alpha})`;
        context.lineWidth = waveIndex === 0 ? 1.6 : 1.1;
        context.stroke();
      });

      frame += 1;
      if (!reduceMotion) animation = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      target.x = (event.clientX - rect.left) / rect.width;
      target.y = (event.clientY - rect.top) / rect.height;
      target.active =
        event.clientY >= rect.top && event.clientY <= rect.bottom ? 1 : 0;
    };

    const onLeave = () => {
      target.active = 0;
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    if (!reduceMotion) {
      window.addEventListener("pointermove", onMove);
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(animation);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.signalField} aria-hidden="true" />;
}

/* ---------------------------------------------------------------
   Project rooms
---------------------------------------------------------------- */

function Tags({ items }: { items: string[] }) {
  return (
    <ul className={styles.tags} aria-label="Tools and topics">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProjectText({
  kicker,
  title,
  role,
  children,
  tags,
  link,
}: {
  kicker: string;
  title: string;
  role: string;
  children: ReactNode;
  tags: string[];
  link?: { href: string; label: string };
}) {
  return (
    <div className={styles.projectText}>
      <p className={styles.projectKicker}>{kicker}</p>
      <h3 className={styles.projectTitle}>{title}</h3>
      <p className={styles.projectRole}>{role}</p>
      <p className={styles.projectDescription}>{children}</p>
      <Tags items={tags} />
      {link && (
        <a
          className={styles.projectLink}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label}
        </a>
      )}
    </div>
  );
}

function MindMasteryVisual() {
  // Four EEG channels named after the Muse 2 electrode sites.
  const channels = ["TP9", "AF7", "AF8", "TP10"];
  const [blinkCount, setBlinkCount] = useState(0);
  return (
    <div className={styles.eegVisual}>
      <div className={styles.demoHeader}>
        <span>Simulated EEG</span>
        <button type="button" onClick={() => setBlinkCount((count) => count + 1)}>
          Simulate blink
        </button>
      </div>
      {channels.map((channel, index) => (
        <div className={styles.eegChannel} key={channel} aria-hidden="true">
          <span>{channel}</span>
          <svg viewBox="0 0 400 40" preserveAspectRatio="none">
            <path
              d={buildTrace(index)}
              style={{ animationDelay: `${index * -1.3}s` } as CSSProperties}
            />
          </svg>
        </div>
      ))}
      <div className={styles.jumpTrack} aria-hidden="true">
        <span key={blinkCount} className={blinkCount ? styles.jumpActive : undefined} />
      </div>
      <p className={styles.eegReadout} role="status">
        {blinkCount ? `Blink detected → Jump ${blinkCount}` : "Waiting for blink input"}
      </p>
    </div>
  );
}

function buildTrace(seed: number) {
  // Periodic over 400 units so the scrolling loop is seamless.
  const tau = (Math.PI * 2) / 400;
  let path = "";
  for (let x = 0; x <= 800; x += 5) {
    const phase = x * tau;
    const spike = Math.exp(-Math.pow(((x + seed * 90) % 200) - 100, 2) / 18) * -13;
    const y =
      20 +
      Math.sin(phase * 3 + seed) * 5 +
      Math.sin(phase * 11 + seed * 2.1) * 2.5 +
      spike;
    path += `${x === 0 ? "M" : " L"}${x} ${y.toFixed(1)}`;
  }
  return path;
}

function HaveAHeartVisual() {
  const [choice, setChoice] = useState<"shelter" | "wash" | null>(null);
  return (
    <div className={styles.heartVisual}>
      <div className={styles.heartVisualHeading}>
        <span>Illustrative scenario</span>
        <span>4:35 PM</span>
      </div>
      <h4>Two places to go. Time for one.</h4>
      <p>The bus is late, and both services close before you can reach them in one trip.</p>
      <div className={`${styles.demoHeader} ${styles.heartActions}`} role="group" aria-label="Choose where to go first">
        <button type="button" aria-pressed={choice === "shelter"} onClick={() => setChoice("shelter")}>
          Reach shelter intake
        </button>
        <button type="button" aria-pressed={choice === "wash"} onClick={() => setChoice("wash")}>
          Use the shower
        </button>
      </div>
      <p className={styles.heartResult} role="status">
        {choice === "shelter"
          ? "You make it to intake before it closes, but miss your chance to shower."
          : choice === "wash"
            ? "You get to wash, but shelter intake closes before you arrive."
            : "Choose where to go first."}
      </p>
    </div>
  );
}

function NightLightVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [lightOn, setLightOn] = useState(false);

  const move = (event: ReactPointerEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--lx", `${event.clientX - rect.left}px`);
    element.style.setProperty("--ly", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      className={styles.nightVisual}
      onPointerMove={move}
    >
      <div className={styles.nightScene} aria-hidden="true">
        <span className={styles.nightDoor} />
        <span className={styles.nightEyes}>
          <i />
          <i />
        </span>
        <span className={styles.nightFloor} />
      </div>
      <div className={styles.nightDark} data-light={lightOn} aria-hidden="true" />
      <div className={styles.demoHeader}>
        <span>Flashlight preview</span>
        <button
          type="button"
          aria-pressed={lightOn}
          onClick={() => {
            ref.current?.style.removeProperty("--lx");
            ref.current?.style.removeProperty("--ly");
            setLightOn((on) => !on);
          }}
        >
          Flashlight
        </button>
      </div>
      <p className={styles.nightStatus} role="status">
        {lightOn ? "Flashlight on. Move the pointer to explore." : "Flashlight off."}
      </p>
    </div>
  );
}

const pyproLines = [
  { code: "def greet(name):", tone: "kw" },
  { code: '    return f"Hi, {name}!"', tone: "str" },
  { code: "", tone: "" },
  { code: 'print(greet("Maya"))', tone: "fn" },
];

function PyProVisual() {
  const [showOutput, setShowOutput] = useState(false);
  return (
    <div className={styles.pyproVisual}>
      <div className={styles.pyproWindow}>
        <div className={styles.demoHeader}>
          <span>Lesson preview</span>
          <button type="button" aria-expanded={showOutput} aria-controls="pypro-output" onClick={() => setShowOutput((shown) => !shown)}>
            {showOutput ? "Reset example" : "Show output"}
          </button>
        </div>
        <div className={styles.pyproBar}>
          <i />
          <i />
          <i />
          <span>lesson_04.py</span>
        </div>
        <pre className={styles.pyproCode}>
          {pyproLines.map((line, index) => (
            <span
              key={index}
              className={line.tone ? styles[`tone_${line.tone}`] : undefined}
              style={{ animationDelay: `${0.4 + index * 0.5}s` } as CSSProperties}
            >
              {line.code || " "}
            </span>
          ))}
        </pre>
        <div id="pypro-output" role="status">
          {showOutput && (
            <>
              <p className={styles.pyproOutput}>Hi, Maya!</p>
              <p className={styles.tutorFeedback}><strong>Example tutor feedback</strong> Try returning the greeting in all caps.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------
   Page
---------------------------------------------------------------- */

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [publicationQuery, setPublicationQuery] = useState("");
  const query = publicationQuery.trim().toLowerCase();
  const visiblePublications = publications.filter((pub) =>
    [pub.title, pub.authors, pub.topic, pub.year, ...pub.source]
      .join(" ")
      .toLowerCase()
      .includes(query),
  );
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      progressRef.current?.style.setProperty("--progress", ratio.toString());
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "#work", label: "Projects" },
    { href: "#research", label: "Research" },
    { href: "#publications", label: "Publications" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className={styles.page}>
      <a href="#main" className={styles.skipLink}>
        Skip to content
      </a>

      <div ref={progressRef} className={styles.progress} aria-hidden="true" />

      <header
        className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}
      >
        <a href="#top" className={styles.brand} aria-label="Elijah Ballou, home">
          Elijah Ballou
        </a>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="site-nav"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
          aria-label="Main"
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navResume}
            onClick={() => setMenuOpen(false)}
          >
            Resume
          </a>
        </nav>
      </header>

      <main id="main">
        {/* ============ HERO ============ */}
        <section id="top" className={styles.hero}>
          <SignalField />

          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.heroIntro}>
                Game Development · UI/UX · XR
              </p>

              <h1 className={styles.heroTitle}>
                Elijah Ballou
              </h1>

              <p className={styles.heroLede}>
                I design and build interactive experiences, from Unity games
                to VR environments and learning interfaces. My work focuses
                on how controls, feedback, and accessibility shape the experience.
              </p>

              <div className={styles.heroActions}>
                <a href="#work" className={styles.buttonPrimary}>
                  Explore projects
                </a>
                <a href={RESUME_URL} className={styles.buttonGhost}>
                  View CV
                </a>
                <a href={`mailto:${EMAIL}`} className={styles.buttonGhost}>
                  Email me
                </a>
              </div>
            </div>

            <figure className={styles.heroPortrait}>
              <div className={styles.portraitFrame}>
                <Image
                  src="/images/elijah-portrait.png"
                  alt="Portrait of Elijah Ballou"
                  fill
                  priority
                  sizes="(max-width: 900px) 80vw, 34vw"
                  className={styles.portraitImage}
                />
              </div>
              <figcaption>
                <span className={styles.liveDot} aria-hidden="true" />
                Based in Baltimore, Maryland
              </figcaption>
            </figure>
          </div>

        </section>

        {/* ============ WORK ============ */}
        <section id="work" className={styles.work} aria-labelledby="work-title">
          <div className={styles.sectionHead}>
            <h2 id="work-title" className={styles.sectionTitle}>
              Selected work
            </h2>
            <p className={styles.sectionLede}>
              Explore a controller-free game, a horror lighting interaction, a Python lesson interface, and a VR simulation about access to services.
            </p>
          </div>

          <article id="mind-mastery" className={`${styles.room} ${styles.roomMind}`}>
            <MindMasteryVisual />
            <ProjectText
              kicker="Brain-computer interface game"
              title="Mind Mastery"
              role="Co-lead developer"
              tags={["Unity", "C#", "Python", "Muse 2 EEG", "Accessibility"]}
              link={{
                href: "https://doi.org/10.54941/ahfe1006255",
                label: "Read the AHFE 2025 paper",
              }}
            >
              I co-led development on a Unity game that uses a Muse 2 EEG
              headset as an alternative to handheld controllers. The preview
              shows how a detected blink can trigger an in-game jump.
            </ProjectText>
          </article>

          <article id="night-light" className={`${styles.room} ${styles.roomNight}`}>
            <ProjectText
              kicker="First-person survival horror"
              title="Night Light"
              role="Lead developer"
              tags={["Unity", "Enemy AI", "Spatial audio", "Controller input"]}
            >
              <strong>Something moves just outside the beam.</strong> You hear
              it before you see it, and looking toward the sound means turning
              your back on everything else. I lead development in Unity, using
              limited visibility and spatial audio to make that choice feel
              dangerous. Try the flashlight preview and see how much the light
              leaves hidden.
            </ProjectText>
            <NightLightVisual />
          </article>

          <article id="pypro" className={`${styles.room} ${styles.roomPy}`}>
            <PyProVisual />
            <ProjectText
              kicker="AI-supported programming education"
              title="PyPro"
              role="Lead author and designer"
              tags={[
                "Python",
                "Conversational AI tutor",
                "Adaptive learning",
                "Gamification",
                "Accessibility",
              ]}
              link={{
                href: "https://doi.org/10.54941/ahfe1006251",
                label: "Read the AHFE 2025 paper",
              }}
            >
              I led the design and publication of PyPro, a Python learning
              platform for middle school students. The interface pairs short
              coding challenges with adaptive practice and conversational feedback.
            </ProjectText>
          </article>
          <article id="have-a-heart" className={`${styles.room} ${styles.roomNight} ${styles.roomHeart}`}>
            <ProjectText
              kicker="Human-centered VR simulation"
              title="Have a Heart"
              role="Co-author · VR design and development"
              tags={["Unity", "Meta Quest 3", "Extended reality", "HCI", "Simulation"]}
            >
              I build VR interactions for Have a Heart, a research simulation
              about how service hours, transportation, and limited resources
              can shape one person’s experience of housing insecurity.
              The prototype uses everyday decisions to make those constraints
              visible without presenting one story as everyone’s experience.
            </ProjectText>
            <HaveAHeartVisual />
          </article>
        </section>

        <section id="research" className={styles.research} aria-labelledby="research-title">
          <div className={styles.sectionHead}>
            <h2 id="research-title" className={styles.sectionTitle}>Research</h2>
            <p className={styles.sectionLede}>
              My work in human-computer interaction explores how input,
              feedback, and interface design shape who can use interactive
              systems and what they can learn from them.
            </p>
          </div>
          <div className={styles.researchGrid}>
            <article>
              <h3>Accessible gaming</h3>
              <p>I explore how alternative inputs can make games playable for people who face barriers with handheld controllers.</p>
              <a href="#mind-mastery">Explore Mind Mastery</a>
            </article>
            <article>
              <h3>Immersive interfaces</h3>
              <p>I build VR experiences that let people explore health and safety topics through first-person interaction.</p>
            </article>
            <article>
              <h3>AI for learning</h3>
              <p>I study how conversational tutoring and game-based practice can support beginners learning to program.</p>
              <a href="#pypro">Explore PyPro</a>
            </article>
          </div>
        </section>

        {/* ============ PUBLICATIONS ============ */}
        <section
          id="publications"
          className={styles.publications}
          aria-labelledby="pub-title"
        >
          <div className={styles.pubInner}>
            <div className={styles.pubHead}>
              <h2 id="pub-title" className={styles.sectionTitle}>
                Publications
              </h2>
              <p className={styles.sectionLede}>
                Peer-reviewed research on human-computer interaction,
                accessible gaming, immersive systems, and computing education.
              </p>
            </div>

            <div className={styles.publicationSearch}>
              <label htmlFor="publication-search">Search publications</label>
              <input
                id="publication-search"
                type="search"
                placeholder="Title, author, venue, topic, or year"
                value={publicationQuery}
                onChange={(event) => setPublicationQuery(event.target.value)}
              />
              <p role="status">
                {visiblePublications.length} of {publications.length} publications shown
              </p>
            </div>
            <ol className={styles.pubList}>
              {visiblePublications.map((pub) => (
                <li key={pub.doi} className={styles.pubItem}>
                  <div className={styles.pubMeta}>
                    <span className={styles.pubYear}>{pub.year}</span>
                    <span className={styles.pubTopic}>{pub.topic}</span>
                  </div>
                  <p className={styles.reference}>
                    <Authors text={pub.authors} /> ({pub.year}). {pub.title}{" "}
                    {pub.source[0]}
                    <em>{pub.source[1]}</em>
                    {pub.source[2]}{" "}
                    <a href={pub.doi} target="_blank" rel="noopener noreferrer">
                      {pub.doi}
                    </a>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ ABOUT ============ */}
        <section id="about" className={styles.about} aria-labelledby="about-title">
          <div className={styles.aboutGrid}>
            <div>
              <h2 id="about-title" className={styles.sectionTitle}>
                About
              </h2>
              <p className={styles.aboutLead}>
                I’m a senior computer science major and undergraduate research
                assistant at Morgan State University. At the{" "}
                <a href={LAB_URL}>HAX Lab</a>, I help build
                and evaluate interactive systems for learning, accessibility, and health.
              </p>
              <p className={styles.aboutBody}>
                I also serve as an undergraduate teaching assistant for
                Introduction to Game Design and Development, where I help
                students build and debug Unity projects.
              </p>
            </div>

            <dl className={styles.skillList}>
              <div>
                <dt>Languages</dt>
                <dd>Python, C#, JavaScript</dd>
              </div>
              <div>
                <dt>XR and games</dt>
                <dd>Unity 3D, Roblox Studio, extended reality</dd>
              </div>
              <div>
                <dt>Web</dt>
                <dd>HTML, CSS, React, Node.js, MongoDB</dd>
              </div>
              <div>
                <dt>Research</dt>
                <dd>BCI, usability studies, co-design, HCI</dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>Git, GitHub, VS Code, Blender, Canva</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section id="contact" className={styles.contact} aria-labelledby="contact-title">
          <div className={styles.contactInner}>
            <h2 id="contact-title" className={styles.contactTitle}>
              Let&apos;s build what&apos;s next.
            </h2>
            <p className={styles.contactText}>
              I&apos;m open to roles, internships, and collaborations in game
              development, UI/UX, and immersive technology.
            </p>

            <div className={styles.contactActions}>
              <a href={`mailto:${EMAIL}`} className={styles.buttonPrimary}>
                Email me
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.buttonGhost}
              >
                View resume
              </a>
              <a
                href={RESUME_URL}
                download="Elijah_Ballou_Resume_CV_2026.pdf"
                className={styles.buttonGhost}
              >
                Download resume (PDF)
              </a>
            </div>

            <ul className={styles.contactLinks}>
              <li>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>© 2026 Elijah Ballou</p>
        <a href="#top">Back to top</a>
      </footer>
    </div>
  );
}
