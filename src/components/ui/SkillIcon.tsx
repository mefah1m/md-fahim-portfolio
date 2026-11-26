import {
  siCisco,
  siCss,
  siGit,
  siGithub,
  siGithubcopilot,
  siHtml5,
  siJavascript,
  siLangchain,
  siLinux,
  siMysql,
  siNodedotjs,
  siPostgresql,
  siReact,
} from "simple-icons";

const BRAND_ICONS: Readonly<
  Record<string, { readonly hex: string; readonly path: string }>
> = {
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  React: siReact,
  "Node.js": siNodedotjs,
  MySQL: siMysql,
  PostgreSQL: siPostgresql,
  LangChain: siLangchain,
  "Cisco Packet Tracer": siCisco,
  Git: siGit,
  GitHub: siGithub,
  "GitHub Copilot": siGithubcopilot,
  Linux: siLinux,
};

const GENERIC_ICON_COLORS: Readonly<Record<string, string>> = {
  "REST APIs": "#2563eb",
  "LLM APIs": "#8b5cf6",
  "Vector databases": "#0891b2",
  "Network design": "#0ea5e9",
  "Test planning": "#d97706",
  "Test cases": "#ea580c",
  "Test reporting": "#db2777",
  "PC building": "#b45309",
  "VS Code": "#007acc",
};

const GENERIC_ICONS: Readonly<Record<string, React.ReactNode>> = {
  "REST APIs": (
    <>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m14 4-4 16" />
    </>
  ),
  "LLM APIs": (
    <>
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z" />
    </>
  ),
  "Vector databases": (
    <>
      <ellipse cx="9" cy="5" rx="6" ry="3" />
      <path d="M3 5v8c0 1.7 2.7 3 6 3" />
      <path d="M15 5v4" />
      <path d="M3 9c0 1.7 2.7 3 6 3" />
      <circle cx="18" cy="16" r="3" />
      <path d="m14 20 1.8-1.8M20.2 13.8 22 12" />
    </>
  ),
  "Network design": (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="5" cy="18" r="2.5" />
      <circle cx="19" cy="18" r="2.5" />
      <path d="m10.8 7.2-4.6 8.6M13.2 7.2l4.6 8.6M7.5 18h9" />
    </>
  ),
  "Test planning": (
    <>
      <path d="M9 5h11M9 12h11M9 19h11" />
      <path d="m3 5 1 1 2-2M3 12l1 1 2-2M3 19l1 1 2-2" />
    </>
  ),
  "Test cases": (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="m8 12 2.5 2.5L16 9" />
    </>
  ),
  "Test reporting": (
    <>
      <path d="M4 20V4M4 20h17" />
      <path d="M8 16v-4M13 16V8M18 16V5" />
    </>
  ),
  "PC building": (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4" />
    </>
  ),
};

export interface SkillIconProps {
  readonly name: string;
}

export function SkillIcon({ name }: SkillIconProps): React.ReactElement {
  const brandIcon = BRAND_ICONS[name];

  return (
    <span
      aria-hidden="true"
      className="grid size-5 shrink-0 place-items-center rounded-[3px] bg-white"
    >
      <svg
        className="size-4"
        fill={brandIcon ? `#${brandIcon.hex}` : "none"}
        focusable="false"
        stroke={brandIcon ? "none" : (GENERIC_ICON_COLORS[name] ?? "#475569")}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
      >
        {brandIcon ? (
          <path d={brandIcon.path} />
        ) : (
          GENERIC_ICONS[name] ?? (
            <>
              <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />
            </>
          )
        )}
      </svg>
    </span>
  );
}
