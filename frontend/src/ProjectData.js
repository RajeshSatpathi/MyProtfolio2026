import GNM from "./assets/GNM.png"
import EMS from "./assets/EMS.png"
import SWB from "./assets/SWB.png"

import projectImg2 from "./assets/projectImg2.png"

export const projectsData = [
  {
    id: 1,
    title: "GreenNestMart",
    subtitle: "Organic E-commerce Platform",
    description:
      "A full-stack MERN e-commerce platform for organic products with secure payments and admin management.",
    
    features: [
      "Responsive UI built with React.js and Tailwind CSS",
      "Stripe payment integration with real-time order confirmation",
      "Admin panel for products, categories, users, and orders",
      "Role-based access control (Admin/User)",
      "Redux Toolkit for global state management"
    ],

    techStack: [
      "React.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe API"
    ],

    category: "Full Stack",
    image: GNM, // add your screenshot
    github: "https://github.com/RajeshSatpathi/GreenNestMart-web/",
    live: "https://github.com/RajeshSatpathi/GreenNestMart-web/", // if deployed
    featured: true,
    timeStamp:"Nov 2025 - Dec 2025"
  },

  {
    id: 2,
    title: "SwasthaBook",
    subtitle: "Doctor Appointment Booking System",
    description:
      "A healthcare platform for discovering local doctors and booking appointments with admin dashboards.",

    features: [
      "Doctor search and filtering system",
      "Appointment scheduling functionality",
      "Patient authentication and authorization",
      "Clinic Admin and Super Admin dashboards",
      "REST API integration for dynamic data"
    ],

    techStack: [
      "React.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe API"
    ],

    category: "Healthcare",
    image: SWB,
    github: "https://github.com/RajeshSatpathi/swasthaBook",
    live: "https://github.com/RajeshSatpathi/swasthaBook",
    featured: true,
     timeStamp:"jan 2026 - Feb 2026"
  },

  {
    id: 3,
    title: "EMS",
    subtitle: "Employee Management System",
    description:
      "A role-based employee management system with admin and employee dashboards for HR operations.",

    features: [
      "Employee management system with role-based access",
      "Payroll and leave management modules",
      "Admin dashboard for approvals and records",
      "Employee self-service dashboard",
      "REST API integration with MERN backend"
    ],

    techStack: [
      "React.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],

    category: "Enterprise App",
    image: EMS,
    github: "https://github.com/RajeshSatpathi/ems-frontend",
    live: "https://github.com/RajeshSatpathi/ems-frontend",
    featured: false,
     timeStamp:"Sep 2025 - Oct 2025"
  }
];