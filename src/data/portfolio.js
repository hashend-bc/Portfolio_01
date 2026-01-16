import { FaReact, FaNodeJs, FaPython, FaGitAlt, FaDocker, FaAws } from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql, SiExpress } from 'react-icons/si';

export const personalInfo = {
  name: "Hashen Deemantha",
  title: "Blockchain Solution Architecturer",
  tagline: "Building modern web applications with passion and precision",
  bio: "I'm a passionate Blockchain enthusiast and aspiring architect with skills in designing decentralized solutions and developing secure smart contracts. Also skilled in front-end development, creating modern and user-friendly interfaces that connect seamlessly with blockchain technologies.",
  email: "hashen.d@botcalm.com",
  phone: "+94 712219522",
  location: "Botcalm",
  profileImage: "/Hashen.jpeg"
};

export const skills = [
  { name: 'JavaScript', icon: SiJavascript, level: 90 },
  { name: 'React', icon: FaReact, level: 95 },
  { name: 'Node.js', icon: FaNodeJs, level: 85 },
  { name: 'TypeScript', icon: SiTypescript, level: 80 },
  { name: 'Python', icon: FaPython, level: 75 },
  { name: 'Tailwind CSS', icon: SiTailwindcss, level: 90 },
  { name: 'MongoDB', icon: SiMongodb, level: 80 },
  { name: 'PostgreSQL', icon: SiPostgresql, level: 75 },
];

export const projects = [
  {
    id: 1,
    title: "Real-Time Theater Booking System",
    description: "A comprehensive theater booking system with real-time seat availability, user authentication, and payment processing built using Java",
    tech: [FaReact, FaNodeJs, SiMongodb],
    github: "https://github.com/yourusername/theater-booking",
    demo: "#",
    featured: true
  },
  {
    id: 2,
    title: "Aquila Research Center Website",
    description: "Professional website for Aquila Research Center showcasing research projects, publications, and team information",
    tech: [FaReact, SiJavascript, SiTailwindcss],
    github: "https://github.com/yourusername/aquila-website",
    demo: "https://www.aquilarc.com/"
  },
  {
    id: 3,
    title: "Travel.SriLanka Tourism Guide",
    description: "Interactive tourism website for Sri Lanka providing travel guidance, destination information, and cultural insights for tourists",
    tech: [SiJavascript],
    github: "https://github.com/yourusername/travel-srilanka",
    demo: "#"
  }
];

export const experience = [
  {
    id: 1,
    title: "IT Assistant",
    company: "Aquila Research and Consultancy",
    period: "2024 Present",
    description: "Worked as an IT Assistant at Aquila Research and Consultancy, supporting IT projects and providing technical guidance. Managed and maintained the company website, ensuring smooth functionality and updates.",
    type: "work"
  },
  {
    id: 2,
    title: "Management Trainee",
    company: "Vogue Apparal",
    period: "2024",
    description: "Management Trainee at Vogue Apparel with hands-on experience in the apparel industry, focusing on planning and operational management. Gained valuable insights into industry workflows, coordination, and strategic planning.",
    type: "work"
  },
  {
    id: 3,
    title: "Bachelor of Information Technology",
    company: "University of Colombo",
    period: "2024 Present",
    description: "Bachelor's degree in Information with focus on software engineering and blockchain solutons.",
    type: "education"
  }
];

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/yourusername', icon: 'FaGithub' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/yourusername', icon: 'FaLinkedin' },
  { name: 'Twitter', url: 'https://twitter.com/yourusername', icon: 'FaTwitter' },
  { name: 'Email', url: 'mailto:your.email@example.com', icon: 'FaEnvelope' }
];