"use client";

export function FloatingOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Primary orb - blue */}
      <div className="orb orb-1 absolute -left-32 -top-32 size-96 rounded-full bg-blue-500/20 blur-[100px] dark:bg-blue-500/30" />
      {/* Secondary orb - cyan */}
      <div className="orb orb-2 absolute -right-20 top-1/4 size-80 rounded-full bg-cyan-400/15 blur-[80px] dark:bg-cyan-400/20" />
      {/* Tertiary orb - purple */}
      <div className="orb orb-3 absolute -bottom-40 left-1/3 size-[28rem] rounded-full bg-violet-500/10 blur-[120px] dark:bg-violet-500/15" />
    </div>
  );
}

export function GridPattern() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(148_163_184/0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgb(148_163_184/0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgb(148_163_184/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(148_163_184/0.06)_1px,transparent_1px)]" />
    </div>
  );
}

const particles = [
  { left: "12%", top: "8%", delay: "0s", duration: "18s" },
  { left: "87%", top: "15%", delay: "2.3s", duration: "22s" },
  { left: "23%", top: "42%", delay: "1.1s", duration: "16s" },
  { left: "65%", top: "28%", delay: "3.7s", duration: "20s" },
  { left: "45%", top: "72%", delay: "0.8s", duration: "24s" },
  { left: "78%", top: "55%", delay: "4.2s", duration: "17s" },
  { left: "8%", top: "88%", delay: "1.9s", duration: "21s" },
  { left: "92%", top: "78%", delay: "3.1s", duration: "19s" },
  { left: "35%", top: "18%", delay: "2.6s", duration: "23s" },
  { left: "55%", top: "92%", delay: "0.4s", duration: "15s" },
  { left: "18%", top: "65%", delay: "4.8s", duration: "20s" },
  { left: "72%", top: "38%", delay: "1.5s", duration: "18s" },
  { left: "42%", top: "5%", delay: "3.4s", duration: "22s" },
  { left: "95%", top: "45%", delay: "0.7s", duration: "16s" },
  { left: "28%", top: "82%", delay: "2.9s", duration: "24s" },
  { left: "62%", top: "12%", delay: "4.1s", duration: "17s" },
  { left: "5%", top: "35%", delay: "1.3s", duration: "21s" },
  { left: "82%", top: "92%", delay: "3.8s", duration: "19s" },
  { left: "48%", top: "58%", delay: "0.2s", duration: "23s" },
  { left: "15%", top: "25%", delay: "2.1s", duration: "15s" },
];

export function ParticleField() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="particles absolute inset-0">
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle absolute size-1 rounded-full bg-blue-400/40 dark:bg-blue-400/60"
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function GradientMesh() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="mesh-gradient absolute inset-0 opacity-60 dark:opacity-100" />
    </div>
  );
}
