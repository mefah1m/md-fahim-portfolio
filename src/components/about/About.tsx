import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout";
import { SkillIcon } from "@/components/ui/SkillIcon";

const JOURNEY = [
  ["DIU, Dhaka", "Started Computer Science and Engineering"],
  ["Move to Auckland", "A new country and a new start"],
  ["AIS", "Bachelor of Information Technology, full-time"],
  ["Full stack path", "Completed a full-stack web bootcamp and building projects"],
  ["Next", "Graduate in 2028 and aim for a developer role"],
] as const;

const SKILL_GROUPS = [
  {
    name: "Frontend",
    skills: [
      ["HTML", "Comfortable"],
      ["CSS", "Comfortable"],
      ["JavaScript", "Comfortable"],
      ["React", "Learning"],
    ],
  },
  {
    name: "Backend",
    skills: [["Node.js", "Learning"]],
  },
  {
    name: "Databases",
    skills: [
      ["MySQL", "Comfortable"],
      ["PostgreSQL", "Learning"],
    ],
  },
  {
    name: "AI and Automation",
    skills: [
      ["LLM APIs", "Learning"],
      ["LangChain", "Learning"],
      ["Vector databases", "Learning"],
    ],
  },
  {
    name: "Networking",
    skills: [
      ["Cisco Packet Tracer", "Comfortable"],
      ["Network design", "Comfortable"],
    ],
  },
  {
    name: "Testing",
    skills: [
      ["Test planning", "Comfortable"],
      ["Test cases", "Comfortable"],
      ["Test reporting", "Comfortable"],
    ],
  },
  {
    name: "Tools",
    skills: [
      ["Git", "Comfortable"],
      ["GitHub", "Comfortable"],
      ["VS Code", "Comfortable"],
      ["GitHub Copilot", "Comfortable"],
      ["Linux", "Learning"],
      ["PC building", "Strong"],
    ],
  },
] as const;

const WORKING_STYLE = [
  ["Plan first", "I write requirements and tests before I code. It saves time."],
  [
    "Explain simply",
    "Customer-facing work taught me to explain things in plain language.",
  ],
  [
    "Keep learning",
    "I follow a daily study plan and build small projects to prove each skill.",
  ],
] as const;

function SectionHeading({
  id,
  children,
}: {
  readonly id: string;
  readonly children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="mb-6">
      <h2
        id={id}
        tabIndex={-1}
        className="scroll-mt-24 font-mono text-2xl font-semibold leading-tight text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:text-3xl"
      >
        <span aria-hidden="true" className="text-accent">
          {"$ "}
        </span>
        {children}
      </h2>
    </div>
  );
}

function TerminalWindow({
  title,
  children,
}: {
  readonly title: string;
  readonly children: React.ReactNode;
}): React.ReactElement {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex min-h-10 items-center gap-3 border-b border-border bg-surface-2 px-4">
        <span className="flex gap-2" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-error" />
          <span className="h-2 w-2 rounded-full bg-warning" />
          <span className="h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="font-mono text-small text-text-muted">{title}</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

export function About(): React.ReactElement {
  return (
    <div className="bg-bg">
      <section
        id="intro"
        className="border-b border-border py-12 sm:py-16 lg:py-24"
        aria-labelledby="about-title"
      >
        <Container>
          <p className="mb-4 font-mono text-label text-accent">~/about$</p>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
            <div className="order-2 max-w-3xl lg:order-1">
              <h1
                id="about-title"
                className="font-mono text-3xl font-bold leading-tight text-text sm:text-4xl"
              >
                About me
              </h1>
              <p className="mt-5 font-sans text-lg leading-relaxed text-text">
                Hi, I&apos;m Fahim. I&apos;m an IT student in Auckland who builds
                web apps and is learning to add AI to them.
              </p>
              <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-text-muted">
                I study databases, networking, testing, and requirements at the
                Auckland Institute of Studies while building my full-stack
                skills through practical projects.
              </p>
            </div>
            <div className="relative order-1 aspect-[4/5] w-3/5 max-w-72 justify-self-center overflow-hidden rounded-lg border border-accent bg-surface shadow-[8px_8px_0_var(--color-border)] lg:order-2 lg:w-full">
              <Image
                src="/images/fahim-profile.png"
                alt="Fahim seated wearing a white suit"
                fill
                sizes="(max-width: 1024px) 60vw, 288px"
                className="object-cover object-[50%_20%]"
                unoptimized
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      <section id="story" className="py-16 lg:py-24" aria-labelledby="story-title">
        <Container>
          <SectionHeading id="story-title">cat story.txt</SectionHeading>
          <div className="max-w-3xl space-y-4 font-sans text-base leading-relaxed text-text">
            <p>
              My path into IT started with Computer Science and Engineering at
              Daffodil International University in Dhaka. Moving to New
              Zealand meant starting again in a new country and a new education
              system, but it also gave me a clearer direction.
            </p>
            <p>
              I now study for a Bachelor of Information Technology at AIS,
              expected in 2028. My course work covers databases, networking,
              software testing, requirements modelling, and professional IT
              skills. Outside class, I am building full-stack web applications
              and learning how to add AI to useful products.
            </p>
            <p>
              My goal is to become a full-stack and AI engineer. I want to
              understand systems properly, then train and ship my own AI
              models. I am looking for an internship or graduate role where I
              can learn fast and build real things.
            </p>
          </div>
        </Container>
      </section>

      <section
        id="journey"
        className="border-y border-border bg-surface py-16 lg:py-24"
        aria-labelledby="journey-title"
      >
        <Container>
          <SectionHeading id="journey-title">journey</SectionHeading>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {JOURNEY.map(([label, detail], index) => (
              <li key={label} className="relative min-w-0">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent font-mono text-label text-accent">
                    {index + 1}
                  </span>
                  <span className="h-px flex-1 bg-border lg:block" aria-hidden="true" />
                </div>
                <h3 className="font-mono text-lg font-semibold text-text">{label}</h3>
                <p className="mt-2 font-sans text-base leading-relaxed text-text-muted">
                  {detail}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <Button href="/resume" variant="link">
              See full timeline <span aria-hidden="true">→</span>
            </Button>
          </div>
        </Container>
      </section>

      <section id="skills" className="py-16 lg:py-24" aria-labelledby="skills-title">
        <Container>
          <SectionHeading id="skills-title">skills</SectionHeading>
          <p id="skills-description" className="mb-6 max-w-3xl font-sans text-base leading-relaxed text-text-muted">
            Honest levels: Learning means actively studying, Comfortable means
            used in projects, and Strong means used often and explained to
            others.
          </p>
          <div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            aria-describedby="skills-description"
          >
            {SKILL_GROUPS.map((group) => (
              <article key={group.name} className="rounded-lg border border-border bg-surface p-4 sm:p-5">
                <h3 className="font-mono text-lg font-semibold text-text">{group.name}</h3>
                <ul className="mt-4 space-y-3">
                  {group.skills.map(([name, level]) => (
                    <li
                      key={name}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2 font-sans text-base last:border-b-0 last:pb-0"
                    >
                      <span className="flex items-center gap-2 text-text">
                        <SkillIcon name={name} />
                        {name}
                      </span>
                      <span className="rounded-sm border border-border-control px-2 py-1 font-mono text-label text-accent">
                        {level}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="how-i-work"
        className="border-y border-border bg-surface py-16 lg:py-24"
        aria-labelledby="work-title"
      >
        <Container>
          <SectionHeading id="work-title">how-i-work</SectionHeading>
          <div className="grid gap-4 md:grid-cols-3">
            {WORKING_STYLE.map(([title, detail]) => (
              <article key={title} className="rounded-lg border border-border bg-bg p-4 sm:p-5">
                <h3 className="font-mono text-lg font-semibold text-accent">{title}</h3>
                <p className="mt-3 font-sans text-base leading-relaxed text-text">{detail}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-3xl font-sans text-base italic leading-relaxed text-text-muted">
            Tech skills were built in class and at the keyboard. People skills
            were built on shop floors and event sites.
          </p>
        </Container>
      </section>

      <section id="hobbies" className="py-16 lg:py-24" aria-labelledby="hobbies-title">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading id="hobbies-title">cat hobbies.txt</SectionHeading>
            <TerminalWindow title="hobbies.txt">
              <ul className="space-y-3 font-mono text-base leading-relaxed text-text">
                <li>
                  <span aria-hidden="true" className="mr-3 text-accent">
                    &gt;
                  </span>
                  PC gaming: FIFA, PUBG, Mobile Legends, and Clash of Clans
                </li>
                <li>
                  <span aria-hidden="true" className="mr-3 text-accent">
                    &gt;
                  </span>
                  Building and assembling PCs
                </li>
              </ul>
            </TerminalWindow>
          </div>
          <div id="languages" aria-labelledby="languages-title">
            <SectionHeading id="languages-title">languages</SectionHeading>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {["English", "Bengali", "Hindi", "Urdu"].map((language) => (
                <li
                  key={language}
                  className="rounded-md border border-border bg-surface px-4 py-3 font-sans text-base text-text"
                >
                  {language}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section
        id="cta"
        className="border-t border-border bg-surface py-12 sm:py-16"
        aria-labelledby="cta-title"
      >
        <Container className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 id="cta-title" className="font-mono text-2xl font-semibold text-text sm:text-3xl">
            Want to see the work?
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/projects">View projects</Button>
            <Button href="/resume" variant="secondary">
              See experience
            </Button>
            <Button href="/contact" variant="link">
              Contact <span aria-hidden="true">→</span>
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
