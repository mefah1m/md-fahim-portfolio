import type { Certification } from "@/types/certification";

export const CERTIFICATIONS: readonly Certification[] = [
  {
    id: "claude-ai-fluency",
    title: "AI Fluency: Framework and foundations",
    issuer: "Claude Academy",
    issuedOn: "2026-10-28",
    credentialId: "2770f2f181fb47430f27cc6b2306eb70",
    credentialUrl:
      "https://academy.claude.com/verify/2770f2f181fb47430f27cc6b2306eb70",
    image: {
      src: "/images/certifications/claude-ai-fluency.png",
      alt: "Claude Academy certificate for AI Fluency: Framework and foundations",
    },
  },
  {
    id: "claude-human-agent-teams",
    title: "Building effective human-agent teams (beta)",
    issuer: "Claude Academy",
    issuedOn: "2026-10-28",
    credentialId: "b54456fd2c0e8cf0d1403a9be5edff62",
    credentialUrl:
      "https://academy.claude.com/verify/b54456fd2c0e8cf0d1403a9be5edff62",
    image: {
      src: "/images/certifications/claude-agent-teams.png",
      alt: "Claude Academy certificate for Building effective human-agent teams",
    },
  },
  {
    id: "udemy-full-stack-web-development",
    title: "The Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy",
    issuedOn: "2026-09-03",
    credentialId: "UC-2ec67976-255f-4656-82c3-f8f0fa922b09",
    credentialUrl: "http://ude.my/UC-2ec67976-255f-4656-82c3-f8f0fa922b09",
    image: {
      src: "/images/certifications/udemy-full-stack.jpg",
      alt: "Udemy certificate for The Complete Full-Stack Web Development Bootcamp",
    },
  },
  {
    id: "geeksforgeeks-ai-toolkit",
    title: "AI Toolkit for Developers",
    issuer: "GeeksforGeeks",
    credentialId: "c958941200984801e7d13a343e975369",
    credentialUrl:
      "https://media.geeksforgeeks.org/courses/certificates/c958941200984801e7d13a343e975369.pdf",
    image: {
      src: "/images/certifications/geeksforgeeks-ai-toolkit.png",
      alt: "GeeksforGeeks certificate for AI Toolkit for Developers, awarded to MD Fahim",
    },
  },
];
