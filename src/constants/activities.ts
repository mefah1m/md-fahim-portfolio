import type { ActivityPost } from "@/types/activity";

export const ACTIVITY_POSTS: readonly ActivityPost[] = [
  {
    id: "comp511-vend-presentation",
    title: "Vend Presentation — COMP511",
    placement: "before-claude",
    caption:
      "Last presentation of COMP511 IT Professional Skills done. 🎤 My group and I presented on Vend, the Auckland-born cloud POS. We looked at a real customer problem, found the causes, compared solutions, and built a plan for the CEO. COMP511 showed me that being good at IT is not only about code — it is also about how you think, write and speak. Key takeaways included PESTLE analysis, professional writing, problem solving, customer service, teamwork, presenting, NZ board-meeting etiquette, and Māori culture at work. 🚀 Big thanks to Arpon, Srabon and Robin, and to our lecturer for the feedback all trimester. 🙌",
    learning: [
      "Business Environment",
      "IT in NZ",
      "Customer Service",
      "Problem Solving",
      "Business Analysis",
      "Business Writing",
      "Presentation Skills",
      "Teamwork",
      "Board Meetings",
      "Māori Values",
    ],
    image: {
      src: "/images/activities/comp511-vend-presentation.png",
      alt: "A student presenting the Vend Auckland cloud POS project during COMP511",
      fit: "contain",
    },
  },
  {
    id: "ai-data-privacy",
    title: "AI and Data Privacy",
    placement: "after-claude",
    caption:
      "Who owns your data when the terms of service are the only consent? 🤔 Our group looked at AI surveillance and why data privacy matters more than ever.",
    learning: ["AI Ethics", "Data Privacy", "Informed Consent"],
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
    learning: [
      "Workflow Automation",
      "Data Dashboards",
      "Decision Support",
      "Problem Solving",
    ],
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
    learning: ["Cultural Awareness", "Shared Traditions", "Belonging"],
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
    learning: [
      "Board Meetings",
      "Agenda Planning",
      "Teamwork",
      "Decision-Making",
    ],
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
    learning: [
      "PESTEL Analysis",
      "Māori Concepts",
      "Business Culture",
      "Aotearoa Context",
    ],
    image: {
      src: "/images/activities/pestel-maori-concepts.jpeg",
      alt: "Students presenting their analysis of KRY10 and Māori business concepts",
    },
  },
];
