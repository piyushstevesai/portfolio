export interface ProjectLinks {
  android?: string;
  ios?: string;
  web?: string;
  repo?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  category: "Mobile App" | "Web App";
  featured: boolean;
  description: string;
  highlights: string[];
  techStack: string[];
  links: ProjectLinks;
  screenshot: string;
  sourceNote?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "security-guard-bank",
    name: "Security Guard Bank (FastGuard Management)",
    subtitle: "Dual-Sided Security Operations & Shift Platform",
    category: "Mobile App",
    featured: true,
    description:
      "Dual-sided Android and iOS mobile platform connecting security guards, customers, supervisors, and administrators for live shift operations and incident tracking.",
    highlights: [
      "Built guard shift management, attendance workflows, real-time GPS tracking, and checkpoint verification.",
      "Implemented incident reporting and service workflows with shift-based photo and video evidence uploads.",
      "Integrated push notifications and in-app video calling across guards, customers, supervisors, and admins.",
      "Supported production releases and ongoing maintenance on Google Play Store and Apple App Store.",
    ],
    techStack: [
      "React Native",
      "Android Studio",
      "Xcode",
      "Real-Time GPS Tracking",
      "Push Notifications",
      "In-App Video Calling",
    ],
    links: {
      android: "https://play.google.com/store/apps/details?id=com.fastguard",
      ios: "https://apps.apple.com/in/app/fastguard-management/id6772155341",
      repo: "https://github.com/piyushstevesai/FastGuard_Managemnet_App.git",
    },
    screenshot: "TODO: Add screenshot path (e.g., /images/projects/fastguard.png)",
    sourceNote:
      "Submitted repository (piyushstevesai/FastGuard_Managemnet_App) is private/inaccessible; details sourced from resume.",
  },
  {
    id: "agnicar-rentals",
    name: "AgnicarRentals (Agni Car Rental)",
    subtitle: "Intercity Ride Booking & Agency Settlement App",
    category: "Mobile App",
    featured: true,
    description:
      "Production iOS ride-booking application enabling one-way and round-trip out-of-city bookings alongside automated agency commission and driver allowance management.",
    highlights: [
      "Built customer ride booking flows supporting both one-way and round-trip intercity travel.",
      "Implemented automated admin commission deduction from agent earnings and offline driver payout tracking.",
      "Designed accurate calculation and display of out-of-city and late-night local driver allowances for agency workflows.",
    ],
    techStack: [
      "React Native",
      "JavaScript",
      "Firebase Auth",
      "React Navigation",
      "Google Maps & Places",
      "Geolocation",
      "OneSignal",
      "Razorpay",
      "Android Studio",
      "Xcode",
    ],
    links: {
      ios: "https://apps.apple.com/us/app/agni-car/id6470921551",
      android: "TODO: Add Google Play URL for AgnicarRentals if published",
      repo: "https://github.com/PiyushRamawat09/Car-Rental-App",
    },
    screenshot: "TODO: Add screenshot path (e.g., /images/projects/agnicar.png)",
    sourceNote:
      "Matched resume project AgnicarRentals with GitHub repo PiyushRamawat09/Car-Rental-App (displayName: Agni Car Rental).",
  },
  {
    id: "iraq-cranes",
    name: "Iraq Cranes",
    subtitle: "On-Demand Towing & Roadside Assistance App",
    category: "Mobile App",
    featured: true,
    description:
      "Production Android roadside-assistance app connecting stranded drivers with towing vehicles through live location tracking and multi-party real-time chat.",
    highlights: [
      "Built emergency towing dispatch flows connecting customers directly with nearby roadside assistance drivers.",
      "Integrated real-time chat across customers, drivers, and administrators to coordinate request resolution.",
      "Implemented geolocation and live vehicle location tracking for dispatch visibility.",
    ],
    techStack: [
      "React Native",
      "JavaScript",
      "Firebase Auth",
      "React Navigation",
      "Google Maps & Directions",
      "Geolocation",
      "OneSignal",
      "Real-Time Chat",
      "Android Studio",
      "Xcode",
    ],
    links: {
      android: "https://play.google.com/store/apps/details?id=com.roadsideassistance",
      ios: "TODO: Add Apple App Store URL for Iraq Cranes if published",
      repo: "https://github.com/PiyushRamawat09/Cranes-App",
    },
    screenshot: "TODO: Add screenshot path (e.g., /images/projects/iraq-cranes.png)",
    sourceNote:
      "Matched resume project Iraq Cranes with GitHub repo PiyushRamawat09/Cranes-App (displayName: كرين العراق).",
  },
  {
    id: "warehouse",
    name: "Warehouse Operations Platform",
    subtitle: "Dual-App Inventory, Order Allocation & Repair Tracking",
    category: "Mobile App",
    featured: true,
    description:
      "Dual-application mobile solution for customers and warehouse teams to manage goods storage, super-admin order allocation, defects, repairs, and partial deliveries.",
    highlights: [
      "Built a super-admin order assignment interface to allocate orders to individual or all salespersons with status indicators.",
      "Implemented time-bound defect request submissions and repair request forms with end-to-end status visibility.",
      "Added partial delivery tracking so users can monitor fulfilled versus outstanding order quantities.",
    ],
    techStack: ["React Native", "Android Studio", "Xcode"],
    links: {
      android: "TODO: Add Google Play URL for Warehouse if published",
      ios: "TODO: Add Apple App Store URL for Warehouse if published",
      repo: "TODO: Add GitHub repository URL for Warehouse if public",
    },
    screenshot: "TODO: Add screenshot path (e.g., /images/projects/warehouse.png)",
    sourceNote: "Sourced from resume; no matching public GitHub repository found.",
  },
  {
    id: "fold-avenue",
    name: "Fold Avenue",
    subtitle: "Subscription Interior Design & Publishing App",
    category: "Mobile App",
    featured: false,
    description:
      "Mobile platform for interior design blog creation and publishing with subscription-gated content access and social authentication.",
    highlights: [
      "Designed mobile interfaces for subscription management and payment-related actions.",
      "Implemented interior design blog creation and publishing workflows gated by subscription access.",
      "Integrated Google Sign-In and Apple Sign-In for streamlined third-party authentication.",
    ],
    techStack: [
      "React Native",
      "Android Studio",
      "Xcode",
      "Google Sign-In",
      "Apple Sign-In",
    ],
    links: {
      android: "TODO: Add Google Play URL for Fold Avenue if published",
      ios: "TODO: Add Apple App Store URL for Fold Avenue if published",
      repo: "TODO: Add GitHub repository URL for Fold Avenue if public",
    },
    screenshot: "TODO: Add screenshot path (e.g., /images/projects/fold-avenue.png)",
    sourceNote: "Sourced from resume; no matching public GitHub repository found.",
  },
  {
    id: "admin-nextjs",
    name: "Admin Analytics Dashboard",
    subtitle: "Next.js E-Commerce Operations & Data Visualization UI",
    category: "Web App",
    featured: true,
    description:
      "Responsive multi-view admin dashboard built with Next.js App Router for monitoring sales trends, category and order distributions, product performance, and user management.",
    highlights: [
      "Built dedicated routes for Overview, Orders, Products, Sales, and Users with interactive data tables and stat cards.",
      "Implemented responsive sales, order, category, and product performance charts using Recharts.",
      "Added smooth UI transitions and navigation chrome with Framer Motion, Tailwind CSS, and Lucide icons.",
    ],
    techStack: [
      "Next.js",
      "React",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "Framer Motion",
      "Lucide React",
    ],
    links: {
      web: "https://admin-nextjs-gilt.vercel.app",
      repo: "https://github.com/PiyushRamawat09/admin_nextjs",
    },
    screenshot: "TODO: Add screenshot path (e.g., /images/projects/admin-nextjs.png)",
    sourceNote:
      "Sourced from GitHub repo PiyushRamawat09/admin_nextjs (pushed Sept 2026, live Vercel deployment).",
  },
];

