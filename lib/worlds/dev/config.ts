import {
    PersonalInfo,
    SkillGroup,
    Project,
    Experience,
    Education,
    SocialLink,
    NavItem,
    Stat,
    Hobby,
} from '../../types'

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SITE CONFIGURATION
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ── Personal Info ──
export const personalInfo: PersonalInfo = {
    name: 'Manas Bhavsar',
    firstName: 'Manas',
    lastName: 'Bhavsar',
    title: 'Developer',
    tagline: 'Crafting pixel-perfect digital experiences with modern web technologies.',
    bio: "I'm a frontend developer passionate about crafting pixel-perfect, accessible, and performant user interfaces. I specialize in React, Next.js, and modern CSS — turning complex problems into elegant, intuitive solutions. I believe great design is invisible, and every interaction should feel natural.",
    email: 'manas.bhavsar45@gmail.com',
    location: 'India',
    resumeUrl: '/resume.pdf',
    avatarUrl: '',
}

// ── Navigation ──
export const navItems: NavItem[] = [
    { id: 'hero', label: 'Home', number: '01' },
    { id: 'about', label: 'About', number: '02' },
    { id: 'experience', label: 'Experience', number: '03' },
    { id: 'education', label: 'Education', number: '04' },
    { id: 'skills', label: 'Skills', number: '05' },
    { id: 'projects', label: 'Projects', number: '06' },
    { id: 'hobbies', label: 'Hobbies', number: '07' },
    { id: 'contact', label: 'Contact', number: '08' },
]

// ── Stats ──
export const stats: Stat[] = []
export const skillGroups: SkillGroup[] = [
    {
        name: 'Languages',
        skills: ['TypeScript', 'JavaScript (ES6+)'],
    },
    {
        name: 'Frameworks',
        skills: ['React', 'Next.js'],
    },
    {
        name: 'Styling',
        skills: ['Tailwind CSS', 'Framer Motion'],
    },
    {
        name: 'Backend/Tools',
        skills: ['Node.js', 'REST APIs'],
    },
]

// ── Projects ──
export const projects: Project[] = [
    {
        id: '1',
        title: 'SalesDesk',
        description: 'A sales dashboard migrated from localStorage to PostgreSQL + Prisma for multi-device access. Features Excel data import, interactive charts, and real-time statistics with dark/light mode. Hosted on Render + Supabase.',
        tech: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
        image: '',
        liveUrl: 'https://salesdesk.up.railway.app/',
        githubUrl: 'https://github.com/Manas-bhavsar/Salesdesk',
        featured: true,
        category: 'Fullstack',
        year: '2024',
    },
    {
        id: '2',
        title: 'Mark UI',
        description: 'A modern component library published to npm as @markui/core. Includes 18 ready-to-use components focused on simplicity and developer experience, used by peers for building clean interfaces.',
        tech: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
        image: '',
        liveUrl: 'https://markui.vercel.app/',
        githubUrl: 'https://github.com/Manas-bhavsar/mark-ui',
        featured: true,
        category: 'Frontend',
        year: '2024',
    },
    {
        id: '4',
        title: 'ResuKnow',
        description: 'A team project (repo owner: meghp2356) — an AI-powered resume analysis platform. Manas developed the frontend and the API wrapper, enabling real-time feedback on keywords, formatting, and content quality.',
        tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        image: '',
        liveUrl: 'https://resuknow.vercel.app/',
        githubUrl: 'https://github.com/meghp2356/ResuKnowVercel',
        featured: true,
        category: 'Frontend',
        year: '2025',
    },
    {
        id: '5',
        title: 'Doooodle',
        subtitle: 'Digit/Letter Recognizer',
        description: 'A CNN-based handwriting recognizer for digits and A–Z letters. Features a live canvas frontend built with Next.js for drawing input. Model training is still in progress.',
        tech: ['Next.js', 'Python', 'TensorFlow', 'TypeScript'],
        image: '',
        githubUrl: 'https://github.com/akshatsoni2830/dooodleeeee',
        featured: true,
        category: 'ML/Frontend',
        year: '2025',
    },
]

// ── Experience ──
export const experience: Experience[] = [
    {
        id: '1',
        title: 'Intern',
        company: 'Ingenious Erectors',
        period: '2025',
        description: 'Built a complete attendance system for a school as a PHP full-stack project. Implemented a working database with a multiple account system, enabling teachers and administrators to track attendance records efficiently. This hands-on experience strengthened practical development skills and reinforced a focus on writing clean, user-centered solutions.',
        tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    },
    {
        id: '2',
        title: 'Event Organizer',
        company: 'TechXtreme 2026 & Craftathon',
        period: '2025-2026',
        description: 'Organized TechXtreme 2026 and Craftathon events. Managed judge-to-problem-statement matching across 8 tech domains, coordinating logistics and evaluation criteria.',
        tech: ['Event Management', 'Team Coordination'],
    },
]

// ── Education ──
export const education: Education[] = [
    {
        id: '1',
        degree: 'Diploma in Computer Engineering',
        institution: 'LJ Polytechnic',
        period: '2018 — 2022',
        description: 'Specialized in software engineering and web technologies. Graduated with distinction.',
    },
    {
        id: '2',
        degree: 'Bachelors in Computer Engineering',
        institution: 'Gandhinagar University',
        period: '2025 — 2028',
        description: 'Science stream with Computer Science. Scored 92% in board examinations.',
    },
]

// ── Social Links ──
export const socialLinks: SocialLink[] = [
    { name: 'GitHub', url: 'https://github.com/Manas-bhavsar', icon: 'github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/manas-bhavsar-21a9a53a4/', icon: 'linkedin' },
    { name: 'Email', url: 'mailto:manas.bhavsar45@gmail.com', icon: 'email' },
    { name: 'Instagram', url: 'https://www.instagram.com/saras_manas/', icon: 'instagram' },
]

// ── Hobbies ──
export const hobbies: Hobby[] = [
    { name: 'Open Source', description: 'Contributing to open-source projects and building developer tools.', icon: '💻' },
    { name: 'UI/UX Design', description: 'Exploring design trends and crafting beautiful user interfaces.', icon: '🎨' },
    { name: 'Reading', description: 'Tech blogs, software architecture books, and sci-fi novels.', icon: '📚' },
    { name: 'Photography', description: 'Capturing landscapes and street photography in my spare time.', icon: '📸' },
    { name: 'Gaming', description: 'Strategy games and indie titles that push creative boundaries.', icon: '🎮' },
    { name: 'Music', description: 'Discovering new genres and creating lo-fi playlists for coding sessions.', icon: '🎵' },
]
