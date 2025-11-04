"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type FocusArea = {
  id: string;
  label: string;
  headline: string;
  description: string;
  primaryActions: string[];
  metrics: string[];
};

const focusAreas: FocusArea[] = [
  {
    id: "clarity",
    label: "Clarity",
    headline: "Define the smallest, clearest target possible",
    description:
      "Turn vague goals into concrete outcomes. Design a single, high-resolution problem that forces you to acquire the skill rapidly.",
    primaryActions: [
      "Write a 1-sentence project spec that proves you've learned the skill",
      "Reverse-engineer 3 exemplars and extract the patterns",
      "List the top 3 sub-skills you must master first"
    ],
    metrics: [
      "Can explain the skill in < 30 seconds",
      "Have a target project with a clear hand-in date",
      "Know the critical sub-skills and failure modes"
    ]
  },
  {
    id: "input",
    label: "Input",
    headline: "Front-load high-quality signal and cut low-yield noise",
    description:
      "Use curated, high-precision references to accelerate your first pass. Learn from best-in-class outputs, not generic tutorials.",
    primaryActions: [
      "Find 5 best-in-class real-world examples and deconstruct them",
      "Collect the highest-signal references (academic papers, talks, debriefs)",
      "Schedule 2 short expert conversations to compress the learning curve"
    ],
    metrics: [
      "Have a swipe file of patterns and heuristics",
      "Can articulate why top examples work",
      "Expert validation confirms you're on the right path"
    ]
  },
  {
    id: "practice",
    label: "Deliberate Practice",
    headline: "Design rapid, feedback-rich learning loops",
    description:
      "Construct practice reps that are short, intense, and scored. Every loop should end with concrete feedback and a redesigned next rep.",
    primaryActions: [
      "Create 5–7 high-frequency micro projects with clear success criteria",
      "Measure each rep and shorten the loop between reps and feedback",
      "Automate or outsource anything that slows feedback"
    ],
    metrics: [
      "Each rep has a measurable score",
      "Cycle time between attempts < 48 hours",
      "Feedback improves specific sub-skill metrics"
    ]
  },
  {
    id: "retention",
    label: "Retention",
    headline: "Encode the skill into long-term memory and identity",
    description:
      "Use spaced retrieval, teaching, and synthesis to lock in what you learn. Systematize review so knowledge compounds.",
    primaryActions: [
      "Teach the concept publicly within 7 days of learning it",
      "Summarize each rep into a reusable playbook entry",
      "Schedule spaced retrieval prompts inside your workflow"
    ],
    metrics: [
      "Lessons learned captured in a living doc",
      "Have a spaced schedule for top 20% insights",
      "Can execute the skill on command without notes"
    ]
  }
];

const timeline = [
  {
    phase: "Prime the System",
    duration: "Day 0–1",
    focus: [
      "Define the project challenge",
      "Map the 80/20 sub-skills",
      "Acquire top-tier references"
    ],
    outputs: ["1-sentence success spec", "Swipe file of patterns", "Learning scorecard template"]
  },
  {
    phase: "Deliberate Sprints",
    duration: "Days 2–10",
    focus: [
      "Run daily micro projects",
      "Record metrics and insights",
      "Collect external feedback"
    ],
    outputs: [
      "Documented reps with scores",
      "Improvement backlog",
      "Expert feedback summaries"
    ]
  },
  {
    phase: "Synthesis & Teaching",
    duration: "Days 11–15",
    focus: [
      "Consolidate patterns into frameworks",
      "Teach + demo the skill publicly",
      "Package the playbook for reuse"
    ],
    outputs: [
      "Teaching artifact (threads, video, doc)",
      "Reusable checklist or templates",
      "Clear next-stage roadmap"
    ]
  }
];

const learningLoops = [
  {
    label: "Understand",
    prompt: "What matters most?",
    description:
      "Surface the leverage points. Clarify the exact context you will operate in and learn just-in-time."
  },
  {
    label: "Perform",
    prompt: "Build/solve something real",
    description:
      "Race to application. Mini projects beat passive absorption. Create a tight deadline to force throughput."
  },
  {
    label: "Measure",
    prompt: "Score the rep",
    description:
      "Use rubrics, checklists, or external benchmarks. Make feedback objective and comparable across reps."
  },
  {
    label: "Refine",
    prompt: "What changes next?",
    description:
      "Translate lessons learned into constraints, heuristics, or new drills. Feed them into your next iteration."
  }
];

const resourceLibrary = [
  {
    title: "Rapid Skill Canvas",
    description:
      "A printable canvas to map your target skill, chunk critical sub-skills, and track daily deliberate practice loops.",
    url: "https://learning-loop-assets.vercel.app/rapid-skill-canvas.pdf",
    meta: ["Worksheet", "PDF", "Printable"]
  },
  {
    title: "Expert Interview Script",
    description:
      "10 battle-tested questions to ask domain experts so you extract shortcuts, failure modes, and pattern language.",
    url: "https://learning-loop-assets.vercel.app/expert-script",
    meta: ["Template", "Notion", "Shareable"]
  },
  {
    title: "Feedback Rubric Generator",
    description:
      "Interactive rubric builder to turn vague feedback into quantifiable metrics you can track between reps.",
    url: "https://learning-loop-assets.vercel.app/rubric-generator",
    meta: ["Tool", "Google Sheets", "Automation Ready"]
  },
  {
    title: "Spaced Retrieval Scheduler",
    description:
      "Simple automation blueprint for integrating spaced repetition prompts inside your calendar or task manager.",
    url: "https://learning-loop-assets.vercel.app/spaced-retrieval",
    meta: ["Automation", "Playbook", "Integration"]
  }
];

const experiments = [
  {
    title: "Time-Boxed Project Challenge",
    description:
      "Ship a fully scoped deliverable that demonstrates the new skill inside a 72-hour window. Compress learning into action.",
    result: "Forces prioritization and reveals bottlenecks instantly."
  },
  {
    title: "Feedback Speedrun",
    description:
      "Collect three feedback rounds in one week by alternating between an expert, a peer, and your future self review.",
    result: "Diversifies signal quality and exposes blind spots."
  },
  {
    title: "Constraint Flip",
    description:
      "Add an artificial constraint that exaggerates the hardest part of the skill (budget, time, medium).",
    result: "Builds antifragility and sharpens instincts under pressure."
  }
];

const stats = [
  {
    label: "Retention gain with spaced recall",
    value: "3.2×",
    source: "Cepeda et al., 2006"
  },
  {
    label: "Practice improvement with immediate feedback",
    value: "2.6×",
    source: "Hattie & Timperley, 2007 meta-analysis"
  },
  {
    label: "Acceleration from teaching others",
    value: "1.9×",
    source: "Nestojko et al., 2014"
  }
];

const faqs = [
  {
    question: "How do I choose a skill worth sprinting on?",
    answer:
      "Pick skills that unlock compounding leverage—something that either ships revenue, differentiates you, or unlocks a new class of opportunities. Favor arenas where prototypes are cheap, feedback is abundant, and stakes feel meaningful."
  },
  {
    question: "What if I can't access experts?",
    answer:
      "Borrow others' feedback by dissecting top performers' public work. Use digital communities, mastermind groups, or cold outreach with a tight agenda. Video breakdowns, conference talks, and teardown threads become proxy mentors."
  },
  {
    question: "How many hours per day should I invest?",
    answer:
      "Aim for 90–120 minutes of deep, feedback-rich work. Combine that with lighter peripheral tasks: reviewing notes, retrieval prompts, or contextual research. The intensity of loops beats raw hour counts."
  },
  {
    question: "How do I measure real progress?",
    answer:
      "Define a scoreboard before you begin: performance metrics, shipping cadence, and qualitative signals from target users. Keep a running log of reps, decisions, and lessons learned—trend lines expose whether you are compounding or plateauing."
  }
];

export default function Page() {
  const [activeFocus, setActiveFocus] = useState<FocusArea>(focusAreas[0]);

  return (
    <main>
      <section className="hero glass-panel">
        <div>
          <span className="badge">Learn Anything Faster</span>
          <h1 className="heading" style={{ fontSize: "clamp(2.8rem, 5vw, 3.8rem)", margin: "0.6rem 0" }}>
            The Learning Velocity Blueprint
          </h1>
          <p className="subheading">
            A tactical playbook for compressing the time between confusion and mastery. Build momentum with
            deliberate experiments, curated signal, and fast feedback loops.
          </p>
          <div className="tag-cloud">
            {["Deliberate Practice", "Micro Projects", "Feedback Loops", "Expert Compression", "Spaced Retrieval"].map(
              (tag) => (
                <span key={tag}>{tag}</span>
              )
            )}
          </div>
          <div className="stat-grid" style={{ marginTop: "2rem" }}>
            {stats.map((stat) => (
              <motion.div
                className="stat-card"
                key={stat.label}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 120, damping: 12 }}
              >
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                <p style={{ marginTop: "0.6rem", fontSize: "0.75rem", color: "rgba(192,205,255,0.55)" }}>
                  {stat.source}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.div
            style={{
              position: "absolute",
              inset: "12%",
              borderRadius: "24px",
              background:
                "linear-gradient(135deg, rgba(114,212,255,0.35), rgba(155,130,255,0.3), rgba(132,255,187,0.25))",
              filter: "blur(6px)"
            }}
            animate={{ rotate: [0, 6, -6, 0] }}
            transition={{ repeat: Infinity, duration: 12 }}
          />
          <motion.div
            style={{
              position: "absolute",
              inset: "18%",
              borderRadius: "22px",
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(7,12,24,0.85)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "2rem"
            }}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="badge" style={{ width: "fit-content" }}>
              Learning Loop
            </span>
            <ul className="list-inline">
              {learningLoops.map((loop) => (
                <li key={loop.label}>{loop.label}</li>
              ))}
            </ul>
            <p style={{ marginTop: "1rem", color: "rgba(218,230,255,0.75)" }}>
              Cycle through understand → perform → measure → refine. Compress the time between each pass.
            </p>
          </motion.div>
        </motion.div>
      </section>

      <section className="glass-panel">
        <span className="badge">Prime Your Sprint</span>
        <h2 className="heading" style={{ fontSize: "clamp(2rem, 4vw, 2.6rem)", marginBottom: "0.5rem" }}>
          15-Day Learning Acceleration Timeline
        </h2>
        <p style={{ maxWidth: "70ch" }}>
          Follow a structured arc: prime your system, run deliberate sprints, then synthesize and teach. Each phase
          balances exploration with execution so you can ship results while you learn.
        </p>
        <div className="timeline" style={{ marginTop: "2rem" }}>
          {timeline.map((item, index) => (
            <motion.div
              className="timeline-step"
              key={item.phase}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <div className="badge" style={{ marginBottom: "0.6rem" }}>
                {item.duration}
              </div>
              <h3 className="heading" style={{ margin: "0 0 0.4rem" }}>
                {item.phase}
              </h3>
              <p style={{ marginBottom: "0.75rem" }}>
                Focus on:
                <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem" }}>
                  {item.focus.map((focus) => (
                    <li key={focus} style={{ color: "rgba(216,228,255,0.7)", marginBottom: "0.2rem" }}>
                      {focus}
                    </li>
                  ))}
                </ul>
              </p>
              <p style={{ marginTop: "0.75rem" }}>
                Outputs:
                <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem" }}>
                  {item.outputs.map((output) => (
                    <li key={output} style={{ color: "rgba(216,228,255,0.7)", marginBottom: "0.2rem" }}>
                      {output}
                    </li>
                  ))}
                </ul>
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="glass-panel">
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div>
            <span className="badge">High Leverage Focus</span>
            <h2 className="heading" style={{ fontSize: "clamp(2rem, 4vw, 2.5rem)" }}>
              Choose Your Acceleration Lever
            </h2>
            <p style={{ maxWidth: "70ch" }}>
              Diagnose the bottleneck that slows your learning. Toggle between focus levers to reveal targeted moves,
              metrics, and next steps.
            </p>
          </div>
          <div className="list-inline" role="tablist" aria-label="Focus areas">
            {focusAreas.map((area) => (
              <motion.button
                key={area.id}
                role="tab"
                onClick={() => setActiveFocus(area)}
                className="chip"
                aria-selected={activeFocus.id === area.id}
                style={{
                  cursor: "pointer",
                  border: "none",
                  outline: "none",
                  background:
                    activeFocus.id === area.id ? "rgba(114,212,255,0.2)" : "rgba(255,255,255,0.06)",
                  color: activeFocus.id === area.id ? "var(--color-primary)" : "rgba(235,240,255,0.75)",
                  fontWeight: activeFocus.id === area.id ? 600 : 500
                }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.1 }}
              >
                {area.label}
              </motion.button>
            ))}
          </div>
          <motion.div
            key={activeFocus.id}
            className="method-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <span className="method-pill">{activeFocus.label}</span>
            <h3 className="heading" style={{ fontSize: "1.6rem", margin: 0 }}>
              {activeFocus.headline}
            </h3>
            <p style={{ marginBottom: "1rem" }}>{activeFocus.description}</p>
            <div className="grid grid-cols-2" style={{ gap: "1.2rem" }}>
              <div>
                <h4 style={{ margin: "0 0 0.5rem", fontFamily: "var(--font-syne)" }}>High-Impact Actions</h4>
                <ul style={{ margin: 0, paddingLeft: "1rem" }}>
                  {activeFocus.primaryActions.map((action) => (
                    <li key={action} style={{ marginBottom: "0.35rem", color: "rgba(220,232,255,0.75)" }}>
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 style={{ margin: "0 0 0.5rem", fontFamily: "var(--font-syne)" }}>Evidence of Progress</h4>
                <ul style={{ margin: 0, paddingLeft: "1rem" }}>
                  {activeFocus.metrics.map((metric) => (
                    <li key={metric} style={{ marginBottom: "0.35rem", color: "rgba(220,232,255,0.75)" }}>
                      {metric}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="glass-panel">
        <span className="badge">Design Your Loop</span>
        <h2 className="heading" style={{ fontSize: "clamp(2rem, 4vw, 2.4rem)" }}>
          The Four-Part Learning Loop
        </h2>
        <p style={{ maxWidth: "72ch" }}>
          Each loop converts effort into insight. Move fast, instrument everything, and end every iteration with a new
          constraint or tactic.
        </p>
        <div className="grid" style={{ marginTop: "2rem", gap: "1.2rem" }}>
          {learningLoops.map((loop, idx) => (
            <motion.div
              key={loop.label}
              className="matrix-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: idx * 0.1, duration: 0.35 }}
            >
              <strong>{loop.label}</strong>
              <span style={{ fontSize: "0.85rem", letterSpacing: "0.05em", color: "rgba(162,185,255,0.75)" }}>
                {loop.prompt}
              </span>
              <p style={{ marginBottom: 0 }}>{loop.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="glass-panel">
        <span className="badge">Tools & Templates</span>
        <h2 className="heading" style={{ fontSize: "clamp(2rem, 4vw, 2.35rem)" }}>
          Resource Library
        </h2>
        <p style={{ maxWidth: "70ch" }}>
          Grab ready-to-use canvases, scripts, and automations so you can skip setup time and focus on deliberate reps.
        </p>
        <div className="grid grid-cols-2" style={{ marginTop: "2rem" }}>
          {resourceLibrary.map((resource) => (
            <motion.article
              key={resource.title}
              className="resource-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35 }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {resource.meta.map((meta) => (
                  <span key={meta} className="chip">
                    {meta}
                  </span>
                ))}
              </div>
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>
              <a href={resource.url} target="_blank" rel="noopener noreferrer">
                Open resource →
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="glass-panel">
        <span className="badge">Ship Fast</span>
        <h2 className="heading" style={{ fontSize: "clamp(2rem, 4vw, 2.4rem)" }}>
          Experiments That Compound Learning
        </h2>
        <p style={{ maxWidth: "70ch" }}>
          Borrow these testable experiments when you need speed. Each one compresses the distance between effort and
          insight.
        </p>
        <div className="grid" style={{ marginTop: "2rem", gap: "1.2rem" }}>
          {experiments.map((experiment) => (
            <motion.div
              key={experiment.title}
              className="method-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35 }}
            >
              <h3 style={{ margin: 0 }}>{experiment.title}</h3>
              <p style={{ marginBottom: "0.6rem" }}>{experiment.description}</p>
              <p style={{ margin: 0, color: "rgba(162,189,255,0.75)", fontSize: "0.95rem" }}>
                Outcome: {experiment.result}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="glass-panel">
        <span className="badge">Questions</span>
        <h2 className="heading" style={{ fontSize: "clamp(2rem, 4vw, 2.4rem)" }}>
          FAQ: Staying in the Growth Zone
        </h2>
        <div className="faq" style={{ marginTop: "1.5rem" }}>
          {faqs.map((faq) => (
            <motion.div
              key={faq.question}
              className="faq-item"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.3 }}
            >
              <h3>{faq.question}</h3>
              <p style={{ margin: 0 }}>{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2 className="gradient-text heading">Start Your 72-Hour Skill Sprint</h2>
        <p>
          Pick a challenge, design three deliberate loops, and commit publicly to shipping the proof-of-learning deliverable. 
          Every hour invested should move the scoreboard.
        </p>
        <div className="cta-actions">
          <button className="primary" type="button">
            Download Sprint Kit
          </button>
          <a className="secondary" href="mailto:hi@learningvelocity.com">
            Book Expert Feedback
          </a>
        </div>
      </section>

      <footer>
        Built for ambitious learners who want compound growth. Steal the playbook, remix it, and teach someone else.
      </footer>
    </main>
  );
}
