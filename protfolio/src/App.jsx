import aloimg from "/src/assets/aloimg.jpg"
import projimg from "/src/assets/image.png"
import dashimg from "/src/assets/dashboard.png"
import React, { useState, useEffect, useRef, useContext, createContext } from 'react';

// --- SVG ICONS ---
// Using inline SVGs to keep everything in one file.
// In a real project, you'd typically use a library like lucide-react.

const MailIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const GithubIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const DribbbleIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="10" />
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.02 2.86-7.44 6.32" />
    </svg>
);

const SunIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m4.93 19.07 1.41-1.41" />
        <path d="m17.66 6.34 1.41-1.41" />
    </svg>
);

const MoonIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
);

const ArrowUpRightIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M7 17l9.2-9.2M17 17V7H7" />
  </svg>
);

const MenuIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="4" x2="20" y1="12" y2="12" />
        <line x1="4" x2="20" y1="6" y2="6" />
        <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
);

const XIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
    </svg>
);


// --- MOCK DATA ---
const portfolioData = {
    name: "Aliya",
    role: "Full-Stack Developer | Frontend & UI/UX ",
    heroDescription: "I craft beautiful, user-focused digital experiences—from idea to execution. By blending design thinking with clean, efficient React development, I aim to build interfaces that not only look great but feel effortless to use.",
    contact: {
        email: "aliyamohammadi043@gmail.com",
        linkedin: "http://Linkedin.com/in/aliya-m",
        github: "http://github.com/aliya9686"
    },
    projects: [
        {
            title: "Fintech Dashboard - 'Finan-C'",
            description: "A comprehensive UI/UX redesign and front-end build for a personal finance dashboard. Focused on data visualization and intuitive user flows.",
            image: "/src/assets/dashboard.png",
            tags: ["UI/UX Design", "React", "JavaScript", "Recharts"],
            githubUrl: "https://github.com/aliya9686/finance-tracker-dashboard.git",
            caseStudy: {
                problem: "The original app had a cluttered interface and users struggled to find key information. The goal was to simplify navigation and create a visually appealing, data-driven experience.",
                designProcess: "Started with user interviews to identify pain points. Created low-fidelity wireframes in Miro and high-fidelity, interactive prototypes in Figma. Iterated on designs based on usability testing feedback.",
                devProcess: "Built with React and JavaScript . Used Recharts for complex, interactive charts. State managed with Zustand for simplicity.",
            }
        },
       {
    title: "Tour Booking App - 'Voyago'",
    description: "A full-stack tour booking platform where users can browse and book trips seamlessly. Built a modern, responsive front-end with React.js and Tailwind CSS, implemented JWT authentication, optimized REST APIs, and integrated Stripe for secure payments.",
    image: "/src/assets/image.png",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Stripe API"],
    liveUrl: "#",
    githubUrl: "https://github.com/aliya9686/Voyago",
},
    ],
    experience: [
        {
            role: "Software Development Intern (Full Stack)",
            company: "Dyashin Technosoft Pvt Ltd",
            date: "Mar 2025 – Aug 2025",
            description: [
                "Worked in a 4-member team to design and develop a full-stack Tour Booking Application using React.js, Node.js, Express, and MongoDB.",
                "Integrated the Stripe Payment Gateway to enable secure online payments, ensuring seamless user transactions.",
                "Built a responsive frontend with React.js and Tailwind CSS, delivering a smooth booking experience across devices.",
                "Gained hands-on experience in JavaScript, React.js, Node.js, and Express.js, contributing to both frontend and backend development."
            ]
        },
        {
            role: "Java development Intern",
            company: "QSpiders",
            date: "Nov 2023 – Dec 2023",
            description: [
                "Gained hands-on experience in Java programming, focusing on Object-Oriented Programming (OOPs) concepts such as inheritance, polymorphism, abstraction, and encapsulation.",
                "Learned and applied Java Collections, Exception Handling, and Multithreading to build efficient and reusable applications."
            ]
        }
    ],
    about: {
        bio: "Hi, I’m Aliya — full-stack developer with a strong passion for building engaging front-end experiences. My internship at Dyashin Technosoft gave me hands-on exposure to React.js, Tailwind CSS, and real-world project development. I enjoy crafting responsive, user-friendly interfaces and blending functionality with clean design. Beyond coding, I’m eager to keep learning and contribute to impactful digital products.",
        imageUrl: "https://placehold.co/256x256/1e293b/e2e8f0?text=Aliya",
    },
    skills: {
        design: ["UI/UX Design", "Wireframing", "Design Systems", "Usability Testing"],
        designTools: ["Figma"],
        frontend: ["HTML5 & CSS3", "JavaScript (ES6+)", "React", "Tailwind CSS","Boostrap"],
        backend:["Node.js","Express.js","MongoDb","PostgreSql"],
        tools: ["Git & GitHub", "Vercel", "Firebase"],
    }
};

// --- THEME CONTEXT & PROVIDER ---
const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.add("dark");
    }, []);

    return (
        <ThemeContext.Provider value={{ theme: "dark" }}>
            {children}
        </ThemeContext.Provider>
    );
};



// --- HELPER HOOK for fade-in animations ---
const useFadeIn = () => {
    const ref = useRef(null);
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove('opacity-0', 'translate-y-10');
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );
        if (ref.current) {
            observer.observe(ref.current);
        }
        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, []);
    return ref;
};

// --- COMPONENTS ---

const ThemeToggle = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);
    
    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-300 focus:outline-none"
            aria-label="Toggle theme"
        >
            {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
        </button>
    );
};


const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Work', href: '#work' },
        { name: 'Experience', href: '#experience' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#" className="text-2xl font-bold text-gray-800 dark:text-white tracking-wider">ALIYA</a>
                <nav className="hidden md:flex space-x-8 items-center">
                    {navLinks.map(link => (
                        <a key={link.name} href={link.href} className="text-gray-600 dark:text-gray-300 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors duration-300">{link.name}</a>
                    ))}
                     <a href={`mailto:${portfolioData.contact.email}`} className="bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-2 px-4 rounded-md transition-transform duration-300 hover:scale-105">
                        Get In Touch
                    </a>
                    <ThemeToggle />
                </nav>
                <div className="md:hidden flex items-center gap-4 cursor-pointer">
                     <ThemeToggle />
                    <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800 dark:text-white focus:outline-none  cursor-pointer">
                        {isOpen ? <XIcon /> : <MenuIcon />}
                    </button>
                </div>
            </div>
            {/* Mobile Menu */}
            <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm`}>
                <nav className="flex flex-col items-center space-y-4 py-8">
                     {navLinks.map(link => (
                        <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-gray-600 dark:text-gray-300 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors duration-300 text-lg">{link.name}</a>
                    ))}
                     <a href={`mailto:${portfolioData.contact.email}`} className="bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-3 px-6 rounded-md transition-transform duration-300 hover:scale-105">
                        Get In Touch
                    </a>
                </nav>
            </div>
        </header>
    );
};

const HeroSection = () => {
    const fadeInRef = useFadeIn();
    return (
        <section ref={fadeInRef} id="home" className="min-h-screen flex items-center  dark:bg-gray-900 text-gray-800 dark:text-white relative overflow-hidden">
            {/* New PatternCraft-style background */}
            <div className="absolute inset-0 z-0">
                <div 
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,0,0,0.04)_1px,_transparent_1px)] dark:bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.04)_1px,_transparent_1px)]"
                    style={{backgroundSize: '20px 20px'}}
                ></div>
            </div>

            <div className="container mx-auto px-6 text-center z-10">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4">
                    <span className="block text-gray-700 dark:text-gray-300 mb-2">Hi, I'm {portfolioData.name}.</span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-purple-600">{portfolioData.role}</span>
                </h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-400 my-8">
                    {portfolioData.heroDescription}
                </p>
                <div className="flex justify-center gap-4 flex-wrap">
                    <a href="#work" className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20">
                        View My Work
                    </a>
                    <a href="#contact" className="bg-gray-700/10 dark:bg-gray-700/50 hover:bg-gray-700/20 dark:hover:bg-gray-700 text-gray-800 dark:text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 border border-gray-300 dark:border-gray-600">
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
};

const ProjectCard = ({ project, isFeatured = false }) => {
    const fadeInRef = useFadeIn();

    if (isFeatured) {
        return (
            <div ref={fadeInRef} className="opacity-0 translate-y-10 transition-all duration-700 ease-out bg-white dark:bg-gray-800/50 rounded-2xl overflow-hidden shadow-2xl shadow-black/5 dark:shadow-black/20 border border-gray-200 dark:border-gray-700 grid md:grid-cols-2 gap-8 items-center p-8">
                <img src={project.image} alt={project.title} className="w-full h-auto object-cover rounded-lg shadow-lg" />
                <div className="flex flex-col h-full">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map(tag => (
                            <span key={tag} className="bg-cyan-100 dark:bg-cyan-900/50 text-cyan-800 dark:text-cyan-300 text-xs font-medium px-2.5 py-1 rounded-full">{tag}</span>
                        ))}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
                    
                    <div className="bg-gray-100 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700 mb-6 flex-grow">
                        <h4 className="font-semibold text-cyan-600 dark:text-cyan-400 mb-2">Case Study Highlight</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400"><strong className="text-gray-800 dark:text-gray-300">Problem:</strong> {project.caseStudy.problem}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2"><strong className="text-gray-800 dark:text-gray-300">Process:</strong> {project.caseStudy.devProcess}</p>
                    </div>

                    <div className="flex items-center gap-4 mt-auto">
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-semibold flex items-center gap-2 transition-colors">
                            GitHub <GithubIcon className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div ref={fadeInRef} className="opacity-0 translate-y-10 transition-all duration-700 ease-out bg-white dark:bg-gray-800/50 rounded-2xl overflow-hidden shadow-lg shadow-black/5 dark:shadow-black/20 border border-gray-200 dark:border-gray-700 flex flex-col group">
            <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 flex-grow">{project.description}</p>
                 <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                        <span key={tag} className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-medium px-2 py-1 rounded-full">{tag}</span>
                    ))}
                </div>
                <div className="flex items-center gap-4 mt-auto">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 font-semibold flex items-center gap-2 transition-colors">
                        {/* Live Site <ArrowUpRightIcon className="w-4 h-4" /> */}
                    </a>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-semibold flex items-center gap-2 transition-colors">
                        GitHub <GithubIcon className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </div>
    );
};

const WorkSection = () => {
    const fadeInRef = useFadeIn();
    const [featuredProject, ...otherProjects] = portfolioData.projects;

    return (
        <section id="work" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white">
            <div className="container mx-auto px-6">
                <div ref={fadeInRef} className="opacity-0 translate-y-10 transition-all duration-700 ease-out text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-4">My Work</h2>
                    {/* <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
                        Here's a selection of projects where I've blended design and code.
                    </p> */}
                </div>
                
                <div className="space-y-16">
                    {featuredProject && <ProjectCard project={featuredProject} isFeatured={true} />}
                    
                    <div className="grid md:grid-cols-2 gap-8">
                        {otherProjects.map((project, index) => (
                            <ProjectCard key={index} project={project} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

const ExperienceSection = () => {
    const fadeInRef = useFadeIn();
    const experiences = portfolioData.experience;

    return (
        <section id="experience" className="py-20 md:py-32 bg-gray-100 dark:bg-gray-900/95 text-gray-800 dark:text-white">
            <div ref={fadeInRef} className="container mx-auto px-6 opacity-0 translate-y-10 transition-all duration-700 ease-out">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Work Experience</h2>
                    <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
                        My professional journey and hands-on experience.
                    </p>
                </div>
                <div className="max-w-3xl mx-auto">
                    {experiences.map((exp, index) => (
                        <div key={index} className="relative pl-8 sm:pl-12 py-6 border-l-2 border-gray-200 dark:border-gray-700 last:border-l-transparent">
                            <div className="absolute -left-[9px] top-6 w-4 h-4 bg-cyan-500 rounded-full border-4 border-gray-100 dark:border-gray-900/95"></div>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{exp.date}</p>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                            <p className="font-semibold text-cyan-600 dark:text-cyan-400 mb-3">{exp.company}</p>
                            <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                                {exp.description.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};


const AboutSection = () => {
    const fadeInRef = useFadeIn();
    return (
        <section ref={fadeInRef} id="about" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white opacity-0 translate-y-10 transition-all duration-700 ease-out">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-4">About Me</h2>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
                    <div className="md:w-1/3">
                        <img src={aloimg} alt={portfolioData.name} className="rounded-full w-48 h-48 md:w-64 md:h-64 mx-auto object-cover shadow-2xl shadow-cyan-500/10 dark:shadow-cyan-500/20 border-4 border-white dark:border-gray-800" />
                    </div>
                    <div className="md:w-2/3 text-center md:text-left">
                        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                           {portfolioData.about.bio}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

const SkillsSection = () => {
    const fadeInRef = useFadeIn();
    const skills = portfolioData.skills;
    
    const SkillCategory = ({ title, skills }) => (
        <div className="bg-white dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-bold text-cyan-600 dark:text-cyan-400 mb-4">{title}</h3>
            <ul className="space-y-2">
                {skills.map(skill => (
                    <li key={skill} className="text-gray-700 dark:text-gray-300 flex items-center gap-3">
                        <span className="text-cyan-500">&#10003;</span>
                        {skill}
                    </li>
                ))}
            </ul>
        </div>
    );

    return (
        <section id="skills" className="py-20 md:py-32 bg-gray-100 dark:bg-gray-900/95 text-gray-800 dark:text-white">
            <div ref={fadeInRef} className="container mx-auto px-6 opacity-0 translate-y-10 transition-all duration-700 ease-out">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold mb-4">My Tech & Design Stack</h2>
                    <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
                        The tools and technologies I use to bring ideas to life.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <SkillCategory title="Design" skills={skills.design} />
                    <SkillCategory title="Design Tools" skills={skills.designTools} />
                    <SkillCategory title="Front-End" skills={skills.frontend} />
                    <SkillCategory title="Back-End" skills={skills.backend}/>
                    <SkillCategory title="Developer Tools" skills={skills.tools} />
                </div>
            </div>
        </section>
    );
};


const ContactSection = () => {
    const fadeInRef = useFadeIn();
    const contact = portfolioData.contact;
    const socials = [
        { name: "LinkedIn", icon: LinkedinIcon, url: contact.linkedin },
        { name: "GitHub", icon: GithubIcon, url: contact.github },
    ];
    
    return (
        <section ref={fadeInRef} id="contact" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white opacity-0 translate-y-10 transition-all duration-700 ease-out">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4">In for a Colab</h2>
                <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-400 mb-8">
                    I'm currently open to new opportunities and collaborations. Feel free to reach out!
                </p>
                <a href={`mailto:${contact.email}`} className="inline-block bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20 mb-12">
                    Say Hello
                </a>
                <div className="flex justify-center gap-8">
                    {socials.map(social => (
                        <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors duration-300" aria-label={social.name}>
                            <social.icon className="w-8 h-8"/>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-500 py-6 border-t border-gray-200 dark:border-gray-800">
            <div className="container mx-auto px-6 text-center text-sm">
                <p>&copy; {new Date().getFullYear()} {portfolioData.name}. All Rights Reserved.</p>
            </div>
        </footer>
    );
};


// --- MAIN APP COMPONENT ---
function App() {
  return (
    <div className="bg-white  dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <main>
        <HeroSection />
        <ExperienceSection />
        <WorkSection />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default function PortfolioApp() {
    return (
        <ThemeProvider>
            <App />
        </ThemeProvider>
    );
}
