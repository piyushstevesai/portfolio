export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  isCurrent: boolean;
  highlights: string[];
  technologies: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "steves-ai-lab",
    company: "Steves AI Lab Pvt Ltd",
    role: "React Native Developer",
    period: "October 2025 – Present",
    isCurrent: true,
    highlights: [
      "Develop and ship cross-platform mobile features using React Native and modern JavaScript.",
      "Architect modular, reusable components and custom hooks to keep shared application modules consistent and maintainable.",
      "Manage client state with Redux Toolkit and Context API while implementing offline-first data patterns for unreliable networks.",
      "Integrate REST APIs in coordination with backend engineers to maintain reliable data synchronization across workflows.",
      "Contribute to code reviews and Agile sprint planning while diagnosing performance bottlenecks, memory leaks, and UI rendering issues.",
    ],
    technologies: [
      "React Native",
      "JavaScript",
      "Redux Toolkit",
      "Context API",
      "REST APIs",
      "Offline-First Patterns",
    ],
  },
  {
    id: "young-decade",
    company: "Young Decade IT Software Solution",
    role: "React Native Developer",
    period: "April 2023 – May 2025",
    isCurrent: false,
    highlights: [
      "Delivered end-to-end React Native client applications from UI implementation through REST API and third-party service integrations.",
      "Built and released production apps to Google Play Store and Apple App Store, managing native configurations in Android Studio and Xcode.",
      "Implemented navigation flows, form validation, geolocation, push notifications, and real-time communication features.",
      "Partnered with UI/UX designers, backend engineers, and QA teams to convert product requirements into reliable mobile releases.",
    ],
    technologies: [
      "React Native",
      "Android Studio",
      "Xcode",
      "REST APIs",
      "Geolocation",
      "Push Notifications",
      "Google Play Console",
      "App Store Connect",
    ],
  },
];

