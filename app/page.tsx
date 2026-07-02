import { HeroSignalTrace, ProjectMark } from "./components/graphics";

const PROJECTS = [
  {
    title: "Multi-Issuer Quoting Tool",
    status: "Shipped",
    description:
      "A multi-issuer structured products quoting tool, built solo with Cursor and used daily inside Goldhorse Capital Management — flagged by the firm's head of AI adoption and recommended to the founder.",
    tags: ["Cursor", "Structured Products", "Desktop"],
  },
  {
    title: "Obsidian AI Vault",
    status: "In progress",
    description:
      "A Claude-powered personal knowledge and task system — ingests articles and conversations, tracks projects and tasks, and tells me what to work on next.",
    tags: ["Claude", "Obsidian", "Automation"],
  },
  {
    title: "Quant Trading Bot",
    status: "Paper trading",
    description:
      "A systematic trading bot for crypto markets, currently running in paper trading to validate the strategy before real capital goes in.",
    tags: ["Python", "Trading", "Backtesting"],
  },
  {
    title: "Telegram Vault Bot",
    status: "In progress",
    description:
      "A Telegram bot that reads from and writes to the vault above — quick capture and daily briefs from a phone.",
    tags: ["Telegram", "Bot", "Automation"],
  },
  {
    title: "24/7 Fitness DB",
    status: "Planned",
    description:
      "A database cataloguing which machines exist at each 24/7 Fitness branch in Hong Kong, so lifters can filter for a location that has everything their program needs.",
    tags: ["Planned"],
  },
];

const CAREER = [
  {
    period: "Dec 2025 – Jun 2026",
    role: "Senior Associate, Investment Product Advisory",
    org: "Goldhorse Capital Management",
  },
  {
    period: "Nov 2024 – Nov 2025",
    role: "Career break, Japan",
    org: "JLPT N2 (168/180) · AWS ML Engineer certification",
  },
  {
    period: "Jan 2022 – Nov 2024",
    role: "Equity Derivatives Trader",
    org: "Bank of East Asia",
  },
  {
    period: "Sep 2020 – Sep 2021",
    role: "Trader",
    org: "China Alpha Fund Management",
  },
  {
    period: "Oct 2018 – Aug 2020",
    role: "Analyst, Structured Equities Trading",
    org: "Credit Suisse",
  },
  {
    period: "2013 – 2017",
    role: "BSc Quantitative Finance, First Class Honours",
    org: "CUHK",
  },
];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden px-6 pt-28 pb-20 sm:px-10 sm:pt-36 sm:pb-28 md:px-16">
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1
            className="text-[clamp(2.5rem,6vw+1rem,5.5rem)] font-bold leading-[1.05] tracking-[-0.02em]"
            style={{ textWrap: "balance" }}
          >
            Eric Cheung
          </h1>
          <p className="mt-6 max-w-[38ch] text-xl leading-relaxed text-muted sm:text-2xl">
            Eight years pricing risk in equity derivatives and structured
            products. Now building the tools that come next.
          </p>
        </div>
        <HeroSignalTrace className="signal-trace pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16 w-full sm:h-24" />
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-24 md:px-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Current focus
          </h2>
          <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-ink/90">
            I&apos;m building AI-powered tools for personal use: an
            AI-driven Obsidian vault, a Telegram bot that reads and writes
            to it, and a systematic trading bot in paper-trading testing.
            Alongside that, I&apos;m looking for equity derivatives and
            structured products roles in Hong Kong.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-24 md:px-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Selected work
          </h2>
          <div className="mt-8 flex flex-col">
            {PROJECTS.map((project, i) => (
              <div
                key={project.title}
                className={`flex flex-col gap-3 py-8 ${
                  i !== 0 ? "border-t border-ink/10" : "pt-0"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex items-center gap-3">
                    <ProjectMark />
                    <h3 className="text-xl font-bold sm:text-2xl">
                      {project.title}
                    </h3>
                  </div>
                  <span className="font-mono text-sm text-accent">
                    {project.status}
                  </span>
                </div>
                <p className="max-w-[65ch] leading-relaxed text-ink/90">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm text-muted">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-24 md:px-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Bio
          </h2>
          <div className="mt-8 flex flex-col">
            {CAREER.map((item, i) => (
              <div
                key={item.period}
                className={`flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-6 ${
                  i !== 0 ? "border-t border-ink/10" : "pt-0"
                }`}
              >
                <span className="flex items-center gap-3 font-mono text-sm text-muted sm:w-44 sm:shrink-0">
                  <ProjectMark />
                  {item.period}
                </span>
                <span className="leading-relaxed">
                  <span className="font-medium">{item.role}</span>
                  <span className="text-ink/70"> — {item.org}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface px-6 py-16 sm:px-10 sm:py-24 md:px-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Beyond work
          </h2>
          <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-ink/90">
            I hit the gym on a program, not a whim — once lost 8kg over a
            few months by sticking to a workout plan and a diet, no
            shortcuts. I row dragon boat: twenty people pulling to one
            count, the whole team fighting for the same second. And I
            chase snow — it&apos;s the reason I picked Japan for a working
            holiday, Niseko first. The highlight so far: a backcountry
            trip in Tateyama, November 2025, with a Japanese guide, the
            whole trip run in Japanese.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10 sm:py-32 md:px-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Get in touch
          </h2>
          <div className="mt-8 flex flex-col gap-4">
            <a
              href="mailto:eric.cheung.cch@gmail.com"
              className="w-fit text-3xl font-bold text-accent underline decoration-2 underline-offset-4 transition-opacity hover:opacity-80 sm:text-4xl"
            >
              eric.cheung.cch@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/eric-cheung-7a6432a9/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-3xl font-bold text-accent underline decoration-2 underline-offset-4 transition-opacity hover:opacity-80 sm:text-4xl"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="px-6 py-10 sm:px-10 md:px-16">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-sm text-muted">
            © 2026 Eric Cheung
          </p>
        </div>
      </footer>
    </main>
  );
}
