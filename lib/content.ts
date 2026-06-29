import {
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  ClipboardList,
  FileQuestion,
  FileText,
  Flag,
  GraduationCap,
  Handshake,
  Mail,
  Map,
  Medal,
  Newspaper,
  School,
  ShieldCheck,
  Trophy,
  Users
} from "lucide-react";

export const contactEmail = "info@njhspl.org";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Mission", href: "/mission" },
  { label: "Founding Schools", href: "/founding-schools" },
  { label: "League Structure", href: "/league-structure" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Resources", href: "/resources" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" }
];

export const missionCards = [
  {
    title: "School Competition",
    description:
      "Create a professional pathway for high schools to compete in organized, standards-based pickleball matches.",
    icon: School
  },
  {
    title: "Student Leadership",
    description:
      "Give students opportunities to lead, recruit, coordinate, and help shape a new interscholastic association.",
    icon: Handshake
  },
  {
    title: "Growing Pickleball in New Jersey",
    description:
      "Build sustainable school participation across the state and establish pickleball as a recognized high school sport.",
    icon: Trophy
  }
];

export const roadmapItems = [
  {
    label: "Summer 2026",
    title: "Founding School Outreach",
    description:
      "Identify interested athletic departments, advisors, and student leaders for the first pilot season."
  },
  {
    label: "Pilot Invitational",
    title: "First Organized Event",
    description:
      "Host an invitational format that tests match flow, scoring procedures, eligibility standards, and school interest."
  },
  {
    label: "North Jersey League",
    title: "Regional League Launch",
    description:
      "Establish regular interscholastic competition among founding member schools in North Jersey."
  },
  {
    label: "State Championship",
    title: "Culminating Championship",
    description:
      "Create a professional championship event for qualified teams and participating member schools."
  },
  {
    label: "Long-Term Goal",
    title: "NJSIAA Recognition",
    description:
      "Develop the participation, governance, and credibility needed to pursue formal recognition."
  }
];

export const stats = [
  { label: "Founding Schools", value: "Coming Soon" },
  { label: "Student Athletes", value: "Coming Soon" },
  { label: "Matches", value: "Coming Soon" },
  { label: "State Championship", value: "Coming Soon" }
];

export const values = [
  {
    title: "Credibility",
    description:
      "Operate with the language, structure, and expectations of interscholastic athletics."
  },
  {
    title: "Access",
    description:
      "Make school participation realistic for athletic departments, advisors, and students."
  },
  {
    title: "Sportsmanship",
    description:
      "Place respect, fair competition, and school representation at the center of the League."
  },
  {
    title: "Sustainability",
    description:
      "Build systems that can grow from a pilot event into a statewide Association."
  }
];

export const foundingSchools = [
  {
    name: "Livingston High School",
    status: "Founding School (Pending)",
    location: "Livingston, New Jersey"
  }
];

export const structureSections = [
  {
    title: "Season",
    description:
      "The League is planned around a school-friendly spring or early summer competition window, with dates finalized in consultation with member schools.",
    icon: CalendarDays
  },
  {
    title: "Format",
    description:
      "Initial competition will prioritize team-based match days with singles and doubles opportunities, designed for predictable travel and supervision.",
    icon: ClipboardList
  },
  {
    title: "Divisions",
    description:
      "Divisions will begin regionally, with North Jersey as the first target area before expansion into additional regions.",
    icon: Map
  },
  {
    title: "Scoring",
    description:
      "Scoring standards will follow established pickleball conventions and be published clearly before League play begins.",
    icon: Medal
  },
  {
    title: "Playoffs",
    description:
      "Postseason play will be introduced after a stable founding school base is established and scheduling capacity is confirmed.",
    icon: Trophy
  },
  {
    title: "Eligibility",
    description:
      "Participation will be limited to eligible high school students representing approved member schools under school supervision.",
    icon: GraduationCap
  },
  {
    title: "Equipment",
    description:
      "The League will provide basic equipment guidance for paddles, balls, nets, court surfaces, and match-day setup.",
    icon: ShieldCheck
  },
  {
    title: "Rules",
    description:
      "A formal rulebook will be released as the pilot structure is finalized with founding school input.",
    icon: BookOpen
  }
];

export const resources = [
  {
    title: "Founding School Proposal",
    description:
      "A concise proposal athletic departments can review when considering founding membership.",
    status: "Coming Soon",
    icon: FileText
  },
  {
    title: "League Overview",
    description:
      "A one-page introduction to the League mission, roadmap, and initial participation model.",
    status: "Coming Soon",
    icon: Building2
  },
  {
    title: "Interest Form",
    description:
      "A simple way for athletic directors, advisors, and student leaders to express interest.",
    status: "Coming Soon",
    icon: ClipboardList
  },
  {
    title: "Frequently Asked Questions",
    description:
      "Answers for schools reviewing eligibility, supervision, equipment, travel, and match format.",
    status: "Coming Soon",
    icon: FileQuestion
  },
  {
    title: "Rulebook",
    description:
      "The official League rulebook will be published after the pilot format is finalized.",
    status: "Later",
    icon: BookOpen
  }
];

export const newsItems = [
  {
    title: "Livingston becomes first founding school",
    date: "Summer 2026",
    category: "Founding Schools",
    excerpt:
      "Livingston High School is listed as the first pending founding school for the New Jersey High School Pickleball League."
  },
  {
    title: "League announces pilot tournament planning",
    date: "Summer 2026",
    category: "Roadmap",
    excerpt:
      "The League begins planning a pilot invitational to test format, scoring, and interscholastic participation."
  },
  {
    title: "Founding school outreach begins",
    date: "Summer 2026",
    category: "Association",
    excerpt:
      "NJHSPL opens conversations with schools interested in joining the first regional competition structure."
  },
  {
    title: "Sponsor opportunities under review",
    date: "Coming Soon",
    category: "Partnerships",
    excerpt:
      "The League will evaluate future partnerships that support student athletes and member schools."
  }
];

export const leadershipPlaceholders = [
  {
    title: "League Founder",
    description:
      "Responsible for school outreach, founding member coordination, and the initial League roadmap.",
    icon: Flag
  },
  {
    title: "School Advisors",
    description:
      "Future advisors will help align participation with school policies, supervision, and athletic department standards.",
    icon: Users
  },
  {
    title: "Athletic Partners",
    description:
      "The League will seek experienced athletic voices to support governance, rules, and match operations.",
    icon: Award
  }
];

export const footerLinks = [
  { label: "Email", href: `mailto:${contactEmail}`, icon: Mail },
  { label: "Instagram", href: "#", icon: Newspaper },
  { label: "LinkedIn", href: "#", icon: Building2 },
  { label: "Contact", href: "/contact", icon: Mail }
];
