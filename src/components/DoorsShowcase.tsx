"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface DoorRoomShowcase {
  badge: string;
  name: string;
  summary: string;
  tags: string[];
  linkLabel: string;
  linkHref: string;
  external?: boolean;
  previewTitle: string;
  previewSub: string;
}

interface DoorItem {
  id: string;
  number: string;
  plaque: string;
  tagline: string;
  colorClass: string;
  bullets: string[];
  roomTitle: string;
  roomLead: string;
  showcases: DoorRoomShowcase[];
}

interface PortalState {
  door: DoorItem;
  startLeft: number;
  startTop: number;
  startWidth: number;
  startHeight: number;
  stage: "start" | "approach" | "open" | "enter";
}

const DOORS: DoorItem[] = [
  {
    id: "web-dev",
    number: "01",
    plaque: "Web Development",
    tagline: "STEP INSIDE · BEHIND THE DOOR",
    colorClass: "door-card--blue",
    bullets: [
      "Next.js 14 App Router & Static Export",
      "Responsive CSS Grid & Editorial Craft",
      "Technical SEO, AEO & GEO Schemas",
      "Fast Edge Hosting on sajalsrivastava.is-a.dev",
    ],
    roomTitle: "Web Development",
    roomLead:
      "Fast multi-page websites, clean TypeScript components, and structured search-ready builds.",
    showcases: [
      {
        badge: "WEBSITE · LIVE",
        name: "Sajal Srivastava Portfolio",
        summary:
          "Personal multi-page developer showcase built with Next.js 14, interactive 3D doors, scroll-synced timeline, Schema.org Person/FAQPage graphs, and llms.txt.",
        tags: ["Next.js 14", "TypeScript", "SEO / AEO / GEO"],
        linkLabel: "Inspect on GitHub",
        linkHref: "https://github.com/onlyysajal/SAJAL",
        external: true,
        previewTitle: "SAJAL.IS-A.DEV",
        previewSub: "Editorial + 3D Portfolio",
      },
      {
        badge: "FOUNDATION · V1.0",
        name: "Google-Style Personal Site",
        summary:
          "Initial static HTML5, CSS3, and vanilla JavaScript portfolio built from scratch and verified in Google Search Console.",
        tags: ["HTML5", "CSS3", "JavaScript"],
        linkLabel: "View All Projects",
        linkHref: "/projects/",
        previewTitle: "STATIC V1.0",
        previewSub: "HTML · CSS · Vanilla JS",
      },
    ],
  },
  {
    id: "three-js",
    number: "02",
    plaque: "3D & Three.js",
    tagline: "INTERACTIVE MOTION · IN THE ROOM",
    colorClass: "door-card--plum",
    bullets: [
      "Procedural Dotted-Line Galloping Horse",
      "Cursor-Reactive 3D Camera Parallax",
      "Ambient Particle Constellation Field",
      "Smooth Scroll & 60fps WebGL Rendering",
    ],
    roomTitle: "3D & Three.js",
    roomLead:
      "Procedural WebGL motion crafted with Three.js Points, smooth kinematics, and lightweight rendering.",
    showcases: [
      {
        badge: "WEBGL · PROCEDURAL",
        name: "Dotted-Line Galloping Horse",
        summary:
          "An articulated running horse generated in real time with glowing circular THREE.Points along bezier contours, mane, tail, and 4-beat gallop legs.",
        tags: ["Three.js", "Procedural Motion", "WebGL"],
        linkLabel: "Explore Tech Stack",
        linkHref: "/skills/",
        previewTitle: "THREE.POINTS()",
        previewSub: "Dotted Gallop Kinematics",
      },
      {
        badge: "UX · INTERACTION",
        name: "01 → 100 Kinetic Loader & Doors",
        summary:
          "Minimalist numeric boot telemetry paired with 3D swinging doors and scroll-synced timeline choreography.",
        tags: ["Next.js", "CSS 3D", "Scroll UX"],
        linkLabel: "Open Skills Page",
        linkHref: "/skills/",
        previewTitle: "01 → 100",
        previewSub: "Kinetic Editorial UI",
      },
    ],
  },
  {
    id: "ai-coding",
    number: "03",
    plaque: "AI & Coding",
    tagline: "LEARNING & PROBLEM SOLVING",
    colorClass: "door-card--sage",
    bullets: [
      "Artificial Intelligence & Prompt Engineering",
      "Python Basics & Logical Problem Solving",
      "Git Version Control & GitHub Workflows",
      "Structured Generative Engine Optimization",
    ],
    roomTitle: "AI & Coding",
    roomLead:
      "Sharpening computer science habits early in Class 7 to pursue Software Engineering and Artificial Intelligence.",
    showcases: [
      {
        badge: "LEARNING LAB",
        name: "AI Concepts & Prompt Workflows",
        summary:
          "Exploring how LLMs reason, automate workflows, and pair with modern web engineering to build useful tools.",
        tags: ["Artificial Intelligence", "Prompting", "Python Basics"],
        linkLabel: "View Full Stack",
        linkHref: "/skills/",
        previewTitle: "AI LAB",
        previewSub: "Class 7 Learning Track",
      },
      {
        badge: "OPEN SOURCE",
        name: "onlyysajal/SAJAL",
        summary:
          "Public GitHub repository tracking real code commits, continuous builds, and clean documentation.",
        tags: ["Git", "GitHub", "CI/CD"],
        linkLabel: "Visit GitHub Profile",
        linkHref: "https://github.com/onlyysajal",
        external: true,
        previewTitle: "ONLYYSAJAL",
        previewSub: "GitHub Repository",
      },
    ],
  },
  {
    id: "my-story",
    number: "04",
    plaque: "My Story",
    tagline: "CLASS 7 · KANPUR, UTTAR PRADESH",
    colorClass: "door-card--ochre",
    bullets: [
      "Sajal Srivastava · Born 14 Feb 2012",
      "Kanpur, Uttar Pradesh, India",
      "Class 7 Student Building Every Week",
      "Contact: onlyy.sajal@gmail.com",
    ],
    roomTitle: "My Story",
    roomLead:
      "Starting early from Kanpur — curious about how websites, 3D graphics, and intelligent software are made.",
    showcases: [
      {
        badge: "BIOGRAPHY",
        name: "Class 7 Student & Future Software Eng",
        summary:
          "Balancing school in Kanpur with building real websites, customizing Three.js scenes, and learning software engineering early.",
        tags: ["Age 14", "Kanpur, IN", "Class 7"],
        linkLabel: "Read Full About Page",
        linkHref: "/about/",
        previewTitle: "KANPUR, IN",
        previewSub: "Born 14 Feb 2012",
      },
      {
        badge: "DIRECT CONNECT",
        name: "Say Hello or Collaborate",
        summary:
          "Reach out anytime about coding, web builds, Three.js experiments, or learning collaborations.",
        tags: ["onlyy.sajal@gmail.com", "GitHub", "@wtf_sajal"],
        linkLabel: "Go To Contact Page",
        linkHref: "/contact/",
        previewTitle: "CONTACT",
        previewSub: "Direct Channels",
      },
    ],
  },
];

export default function DoorsShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [portal, setPortal] = useState<PortalState | null>(null);
  const [roomDoor, setRoomDoor] = useState<DoorItem | null>(null);

  const timersRef = useRef<number[]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);
  const doorFrameRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const activeDoor = DOORS[activeIdx];

  const handleOpenDoor = (door: DoorItem, idx: number) => {
    if (portal) return;

    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setActiveIdx(idx);

    const frameEl = doorFrameRefs.current[idx];
    const rect = frameEl?.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const startWidth = rect?.width || 240;
    const startHeight = rect?.height || 340;
    const startLeft = rect?.left ?? (vw - startWidth) / 2;
    const startTop = rect?.top ?? (vh - startHeight) / 2;

    setPortal({
      door,
      startLeft,
      startTop,
      startWidth,
      startHeight,
      stage: "start",
    });

    // Phase 1: Camera glides in close on the exact door (matching video 00:13 -> 00:14)
    const t1 = window.setTimeout(() => {
      setPortal((prev) => (prev ? { ...prev, stage: "approach" } : null));
    }, 30);

    // Phase 2: Door leaf swings open inward, exposing dark doorway interior beside the handle
    const t2 = window.setTimeout(() => {
      setPortal((prev) => (prev ? { ...prev, stage: "open" } : null));
    }, 420);

    // Phase 3: Camera pushes straight forward through the open doorway & swaps to inside room
    const t3 = window.setTimeout(() => {
      setPortal((prev) => (prev ? { ...prev, stage: "enter" } : null));
      setRoomDoor(door);
      sectionRef.current?.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
    }, 980);

    // Phase 4: Unmount walkthrough cleanly
    const t4 = window.setTimeout(() => {
      setPortal(null);
    }, 1480);

    timersRef.current = [t1, t2, t3, t4];
  };

  // Compute transform from exact door rect to zoomed center frame
  const getPortalFrameStyle = (p: PortalState): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      left: `${p.startLeft}px`,
      top: `${p.startTop}px`,
      width: `${p.startWidth}px`,
      height: `${p.startHeight}px`,
    };

    if (p.stage === "start") {
      return baseStyle;
    }

    const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;

    // Target zoomed scale so door fills height ~88% of viewport like video 00:14
    const targetScale = Math.max(1.8, (vh * 0.88) / p.startHeight);
    const dx = vw * 0.44 - (p.startLeft + p.startWidth / 2);
    const dy = vh * 0.52 - (p.startTop + p.startHeight / 2);

    if (p.stage === "approach" || p.stage === "open") {
      return {
        ...baseStyle,
        transform: `translate3d(${dx}px, ${dy}px, 0) scale(${targetScale})`,
      };
    }

    // "enter": Camera dives forward right past the open door into the dark room
    const deepScale = targetScale * 2.55;
    const enterDx = vw * 0.28 - (p.startLeft + p.startWidth / 2);
    return {
      ...baseStyle,
      transform: `translate3d(${enterDx}px, ${dy}px, 0) scale(${deepScale})`,
      opacity: 0,
    };
  };

  return (
    <section id="doors" ref={sectionRef} className="doors-section">
      {portal && (
        <div
          className={`door-portal-backdrop stage-${portal.stage}`}
          aria-hidden="true"
        >
          <div className="door-portal-frame" style={getPortalFrameStyle(portal)}>
            <div className="door-portal-void" />
            <div className={`door-portal-leaf ${portal.door.colorClass}`}>
              <span className="door-plaque">{portal.door.plaque}</span>
              <span className="door-panel-recess door-panel-recess--top" />
              <span className="door-panel-recess door-panel-recess--bottom" />
              <span className="door-handle door-portal-handle" />
              <span className="door-keyhole" />
            </div>
          </div>
        </div>
      )}

      <div className="container">
        {!roomDoor ? (
          <>
            <div className="doors-top-meta">
              <span>CLASS 7 · KANPUR, INDIA</span>
              <span>WORK &amp; LEARNING LABS</span>
              <span>TAP ANY DOOR TO ENTER</span>
            </div>

            <h2 className="doors-heading">Magic happens behind the doors</h2>

            <div className="doors-lineup-grid" role="tablist" aria-label="Portfolio doors">
              {DOORS.map((door, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <div
                    key={door.id}
                    className={`door-slot ${isSelected ? "is-selected" : "is-dimmed"}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                  >
                    <div
                      className="door-frame"
                      ref={(el) => {
                        doorFrameRefs.current[idx] = el;
                      }}
                    >
                      <div className="door-inner-light" aria-hidden="true" />
                      <button
                        type="button"
                        className={`door-leaf ${door.colorClass}`}
                        onClick={() => handleOpenDoor(door, idx)}
                        aria-label={`Open ${door.plaque} door`}
                      >
                        <span className="door-plaque">{door.plaque}</span>
                        <span className="door-panel-recess door-panel-recess--top" />
                        <span className="door-panel-recess door-panel-recess--bottom" />
                        <span className="door-handle" aria-hidden="true" />
                        <span className="door-keyhole" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="door-active-caption" aria-live="polite">
              <div className="door-active-text">
                <span className="door-detail-tag">[{activeDoor.number}] {activeDoor.tagline}</span>
                <h3>{activeDoor.plaque}</h3>
                <ul className="door-detail-list">
                  {activeDoor.bullets.map((line) => (
                    <li key={line}>
                      <span className="door-bullet-dot" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className="btn-door-enter"
                onClick={() => handleOpenDoor(activeDoor, activeIdx)}
              >
                Click to enter {activeDoor.plaque} →
              </button>
            </div>
          </>
        ) : (
          <div className="door-room-view" aria-live="polite">
            <div className="door-room-header">
              <div>
                <h2 className="door-room-title">{roomDoor.roomTitle}</h2>
                <p className="door-room-lead">{roomDoor.roomLead}</p>
              </div>
            </div>

            <div className="door-room-stack">
              {roomDoor.showcases.map((item) => (
                <article key={item.name} className="room-showcase-row">
                  <div className="room-showcase-copy">
                    <span className="room-badge">{item.badge}</span>
                    <h3>{item.name}</h3>
                    <p>{item.summary}</p>
                    <div className="room-tags">
                      {item.tags.map((tag) => (
                        <span key={tag} className="room-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {item.external ? (
                      <a
                        href={item.linkHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="room-cta-pill"
                      >
                        {item.linkLabel} ↗
                      </a>
                    ) : (
                      <Link href={item.linkHref} className="room-cta-pill">
                        {item.linkLabel} ↗
                      </Link>
                    )}
                  </div>

                  <div className="room-monitor-mock" aria-hidden="true">
                    <div className="monitor-screen">
                      <span className="monitor-eyebrow">{item.previewTitle}</span>
                      <strong>{item.previewSub}</strong>
                    </div>
                    <div className="monitor-stand" />
                    <div className="monitor-base" />
                  </div>
                </article>
              ))}
            </div>

            <div className="room-back-bar">
              <button
                type="button"
                className="btn-back-doors"
                onClick={() => setRoomDoor(null)}
              >
                ← Back to the doors
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
