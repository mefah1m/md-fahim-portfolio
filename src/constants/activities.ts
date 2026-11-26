import type { ActivityPost } from "@/types/activity";

export const ACTIVITY_POSTS: readonly ActivityPost[] = [
  {
    id: "ai-data-privacy",
    title: "AI and Data Privacy",
    placement: "after-claude",
    caption:
      "Who owns your data when the terms of service are the only consent? 🤔 Our group looked at AI surveillance and why data privacy matters more than ever.",
    image: {
      src: "/images/activities/ai-data-privacy.jpeg",
      alt: "Students presenting their work on data privacy and AI surveillance",
    },
  },
  {
    id: "excel-to-automated",
    title: "Excel to Automated",
    placement: "after-claude",
    caption:
      "A company running on Excel spreadsheets? We pitched a better way: one automated system, one clear dashboard, smarter decisions. 📊",
    image: {
      src: "/images/activities/excel-automation.jpeg",
      alt: "A student presenting an automated business dashboard to the class",
    },
  },
  {
    id: "cultural-program",
    title: "Cultural Program",
    placement: "before-claude",
    caption:
      "Bangladesh in the classroom! 🇧🇩 We came together in our traditional dress and shared food from home with our classmates. Proud moment.",
    image: {
      src: "/images/activities/cultural-program.jpeg",
      alt: "Classmates standing together behind the Bangladesh flag during a cultural program",
    },
  },
  {
    id: "board-meeting",
    title: "Board Meeting",
    placement: "before-claude",
    caption:
      "Boardroom mode on. 💼 We ran a formal mock board meeting on future trends for our imaginary business, Kiwi Fresh Foods.",
    image: {
      src: "/images/activities/board-meeting.jpeg",
      alt: "Students gathered around laptops during a mock board meeting",
    },
  },
  {
    id: "pestel-maori-concepts",
    title: "PESTEL and Māori Concepts",
    placement: "before-claude",
    caption:
      "We analysed KRY10, a Māori-owned company, using PESTEL and Māori values like manaakitanga. Learning how culture shapes business in Aotearoa. 🌿",
    image: {
      src: "/images/activities/pestel-maori-concepts.jpeg",
      alt: "Students presenting their analysis of KRY10 and Māori business concepts",
    },
  },
];
