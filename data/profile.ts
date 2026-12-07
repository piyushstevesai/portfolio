export interface SocialLink {
  label: string;
  url: string;
  handle?: string;
  note?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  avatarUrl: string;
  summary: string;
  socials: SocialLink[];
  education: EducationItem[];
  certifications: string[];
}

export const profile: Profile = {
  name: "Piyush Ramawat",
  title: "React Native Developer | React.js | Next.js",
  tagline: "TODO: Add a short 1-sentence hero tagline",
  location: "Indore, India",
  phone: "+91 9827151676",
  email: "Piyushramawat09@gmail.com",
  // TODO: Replace with a real headshot in /public/images/profile.jpg (GitHub avatar exists at https://avatars.githubusercontent.com/u/100671016?v=4)
  avatarUrl: "TODO: Add profile photo path (e.g., /images/profile.jpg)",
  summary:
    "React Native Developer with 3+ years of experience building and shipping cross-platform mobile applications across security, logistics, warehouse operations, rental, and e-commerce domains. Skilled in JavaScript, TypeScript, React Native, React.js, Next.js, Redux Toolkit, and REST API integration, with hands-on delivery of customer- and operations-facing workflows, real-time features, and production Android and iOS releases using Android Studio and Xcode.",
  socials: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/piyush-ramawat-45a45121b",
      handle: "piyush-ramawat-45a45121b",
    },
    {
      label: "GitHub",
      url: "https://github.com/PiyushRamawat09",
      handle: "PiyushRamawat09",
      note: "Primary GitHub profile listed on resume",
    },
    {
      label: "GitHub (Work)",
      url: "https://github.com/piyushstevesai",
      handle: "piyushstevesai",
      note: "Secondary GitHub handle from submitted FastGuard repository link",
    },
  ],
  education: [
    {
      degree: "B.Tech in Electronics and Communication (IoT Specialization)",
      institution: "Shri Vaishnav Vidyapeeth Vishwavidyalaya University",
      period: "June 2018 – May 2022",
      grade: "CGPA: 7.36",
    },
  ],
  // TODO: Add certifications if any (none listed on resume or GitHub)
  certifications: [],
};

