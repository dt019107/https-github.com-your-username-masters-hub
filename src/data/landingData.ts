export interface MasterProfile {
  id: string;
  name: string;
  role: string;
  category: string;
  rating: string;
  reviews: number;
  avatar: string;
  skills: string[];
  featured?: boolean;
  verified?: boolean;
}

export const MASTER_CATEGORIES = [
  { id: "Developer", label: "Developer", icon: "./assets/6a804.svg" },
  { id: "UI Designer", label: "UI Designer", icon: "./assets/4bf5f.svg" },
  { id: "Project Manager", label: "Project Manager", icon: "./assets/a8a25.svg" },
  { id: "Designer", label: "Designer", icon: "./assets/aebf2.svg" },
  { id: "Accountant", label: "Accountant", icon: "./assets/35080.svg" },
  { id: "Human Resource", label: "Human Resource", icon: "./assets/8dd15.svg" },
  { id: "Marketing", label: "Marketing", icon: "./assets/2faef.svg" },
] as const;

export const MASTERS_DATA: MasterProfile[] = [
  {
    id: "zrand-hobs",
    name: "Zrand Hobs",
    role: "Developer",
    category: "UI Designer",
    rating: "4.8",
    reviews: 6,
    avatar: "./assets/d20b0.png",
    skills: ["Gimp", "Wordpress"],
    verified: true,
  },
  {
    id: "dorothy-wood",
    name: "Dorothy Wood",
    role: "Teacher",
    category: "UI Designer",
    rating: "4.8",
    reviews: 6,
    avatar: "./assets/d9339.png",
    skills: ["Elementor", "Wix", "Illustrator"],
    featured: true,
  },
  {
    id: "timothy-baker",
    name: "Timothy Baker",
    role: "Teacher",
    category: "UI Designer",
    rating: "4.8",
    reviews: 6,
    avatar: "./assets/8b57e.png",
    skills: ["Figma", "Elementor", "Wordpress"],
    verified: true,
  },
  {
    id: "shane-pratt",
    name: "Shane Pratt",
    role: "Developer",
    category: "UI Designer",
    rating: "4.8",
    reviews: 6,
    avatar: "./assets/9ebcb.png",
    skills: ["Figma", "Wordpress", "Gimp"],
    verified: true,
  },
  {
    id: "frances-washing",
    name: "Frances Washing",
    role: "Developer",
    category: "UI Designer",
    rating: "4.8",
    reviews: 6,
    avatar: "./assets/61f0b.png",
    skills: ["Wordpress", "Wix", "Illustrator"],
  },
  {
    id: "jason-bell",
    name: "Jason Bell",
    role: "Web Designer",
    category: "UI Designer",
    rating: "4.8",
    reviews: 6,
    avatar: "./assets/dd8f5.png",
    skills: ["Elementor", "Wordpress"],
    verified: true,
  },
  {
    id: "kathryn-sanchez",
    name: "Kathryn Sanchez",
    role: "Teacher",
    category: "UI Designer",
    rating: "4.8",
    reviews: 6,
    avatar: "./assets/cc9b8.png",
    skills: ["Framer", "Webflow", "Wix"],
  },
  {
    id: "jaime-strickland",
    name: "Jaime Strickland",
    role: "Web Designer",
    category: "UI Designer",
    rating: "4.8",
    reviews: 6,
    avatar: "./assets/84205.png",
    skills: ["Gimp", "Figma", "Webflow"],
  },
];

export interface ShowcaseItem {
  id: string;
  name: string;
  role: string;
  image: string;
  active?: boolean;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "floyd-miles",
    name: "Floyd Miles",
    role: "Graphics Designer",
    image: "./assets/7cea9.png",
  },
  {
    id: "brooklyn-simmons",
    name: "Brooklyn Simmons",
    role: "UIUX Designer",
    image: "./assets/61f01.png",
    active: true,
  },
  {
    id: "wade-warren",
    name: "Wade Warren",
    role: "Software Developer",
    image: "./assets/c9208.png",
  },
];

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  quote: string;
  videoPoster: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "manuel-rikob",
    author: "Manuel Rikob",
    role: "CEO of Intel",
    quote: "“Working with Master in me has been an incredibly painless and enjoyable experience.”",
    videoPoster: "./assets/2cce8.png",
  },
  {
    id: "brooklyn-simmons",
    author: "Brooklyn Simmons",
    role: "Design Lead at Spotify",
    quote: "“Masters Hub connected our product team with top-tier designers in less than a week.”",
    videoPoster: "./assets/61f01.png",
  },
  {
    id: "wade-warren",
    author: "Wade Warren",
    role: "VP Engineering at Stripe",
    quote: "“Video resumes and verified skill portfolios made hiring fast, transparent, and reliable.”",
    videoPoster: "./assets/c9208.png",
  },
];

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    number: "01",
    question: "How do I create an account on the job board?",
    answer:
      "Click Register Now in the navigation bar, enter your email address, and complete your profile with your skills, portfolio links, and video resume.",
  },
  {
    id: "faq-2",
    number: "02",
    question: "How do I apply for a job through the platform?",
    answer:
      "Browse opportunities using the search bar or category filters, open any matching role, and submit your Masters Hub profile and resume with a single click.",
  },
  {
    id: "faq-3",
    number: "03",
    question: "How can I track the status of my job applications?",
    answer:
      "Open your personal dashboard to view real-time application stages—from submitted and reviewed to interview scheduled.",
  },
  {
    id: "faq-4",
    number: "04",
    question: "How do I search for jobs and filter masters?",
    answer:
      "Use the search bar on the homepage to enter keywords related to your skills, job title, or preferred location. You can also use the advanced search filters to narrow down results by industry, job type (full-time, part-time, freelance), and experience level.",
  },
  {
    id: "faq-5",
    number: "05",
    question: "Is there a cost to use the job board, and what features are free?",
    answer:
      "Creating a profile, building your resume, and showcasing your portfolio are completely free for learners and job seekers.",
  },
];
