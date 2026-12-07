export type SkillSource = "resume" | "github" | "both";

export interface SkillItem {
  name: string;
  source: SkillSource;
}

export interface SkillGroup {
  id: string;
  category: string;
  skills: SkillItem[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    category: "Programming Languages",
    skills: [
      { name: "JavaScript", source: "both" },
      { name: "TypeScript", source: "both" },
      { name: "HTML5", source: "both" },
      { name: "CSS3", source: "both" },
    ],
  },
  {
    id: "mobile-frontend",
    category: "Mobile & Frontend",
    skills: [
      { name: "React Native", source: "both" },
      { name: "Expo", source: "both" },
      { name: "React.js", source: "both" },
      { name: "Next.js", source: "both" },
      { name: "Tailwind CSS", source: "github" },
      { name: "NativeWind", source: "github" },
    ],
  },
  {
    id: "state-storage",
    category: "State & Local Storage",
    skills: [
      { name: "Redux Toolkit", source: "both" },
      { name: "Redux", source: "both" },
      { name: "Context API", source: "resume" },
      { name: "Zustand", source: "both" },
      { name: "MMKV", source: "github" },
      { name: "AsyncStorage", source: "github" },
    ],
  },
  {
    id: "mobile-features",
    category: "Mobile Features & SDKs",
    skills: [
      { name: "React Navigation & Expo Router", source: "both" },
      { name: "Push Notifications (FCM / OneSignal / Notifee)", source: "both" },
      { name: "Geolocation & Google Maps", source: "both" },
      { name: "Real-Time Chat & Socket.IO", source: "both" },
      { name: "In-App Video Calling (ZegoCloud / 100ms)", source: "both" },
      { name: "Reanimated & Lottie", source: "github" },
      { name: "Form Validation", source: "resume" },
    ],
  },
  {
    id: "api-integrations",
    category: "API, Auth & Integrations",
    skills: [
      { name: "REST API Integration (Axios)", source: "both" },
      { name: "Authentication Workflows & JWT", source: "both" },
      { name: "Google & Apple Sign-In", source: "both" },
      { name: "Firebase & Firestore", source: "both" },
      { name: "Razorpay Integration", source: "github" },
      { name: "Recharts & Framer Motion", source: "github" },
      { name: "Express.js & MySQL", source: "github" },
    ],
  },
  {
    id: "tools-testing",
    category: "Tools, Platforms & Testing",
    skills: [
      { name: "Android Studio", source: "resume" },
      { name: "Xcode", source: "resume" },
      { name: "Google Play Console", source: "resume" },
      { name: "App Store Connect", source: "resume" },
      { name: "Git & GitHub", source: "both" },
      { name: "Jest", source: "both" },
      { name: "React Native Testing Library", source: "both" },
      { name: "Debugging & Performance Profiling", source: "resume" },
    ],
  },
];

