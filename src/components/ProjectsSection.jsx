import { useState } from 'react';
import { createPortal } from 'react-dom';
import { FaExternalLinkAlt, FaGithub, FaLaptopCode, FaMobileAlt, FaChevronLeft, FaChevronRight, FaSearchPlus, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
    {
        title: 'Cramwell',
        description: 'A mobile study app that puts flashcards, deadlines, and a focus timer in one place. It starts with a short onboarding, then lets users organize subjects, folders, and decks in a Library. Cards are studied with Got it, Not sure, and Got wrong, and a card only counts as known after being answered right on the first try in two sessions on different days. The app also includes a progress dashboard with accuracy and cards due, a Pomodoro focus timer, a calendar with to-dos and reminders, a daily review reminder, offline decks, shared decks, card import, and light and dark themes. Cramwell, a sloth mascot, guides users through the app. 🦥\n Note: Not yet deployed in playstore and apple store',
        techStack: ['Flutter', 'Dart', 'MongoDB'],
        githubUrl: 'https://github.com/mikephaul0917/cramwell.git', // replace with your repo link
        liveUrl: 'https://cramwell-mjzs.onrender.com/',   // APK, Play Store, or TestFlight link if you have one
        icon: <FaMobileAlt style={{ fontSize: '1.75rem' }} />,
        mobile: true, // shows tall phone screenshots in a scrollable row instead of the 16:9 carousel
        images: [
            'projects/cramwell1.jpg', // welcome screen
            'projects/cramwell6.jpg', // pomodoro timer
            'projects/cramwell7.jpg', // calendar
            'projects/cramwell8.jpg', // settings
            'projects/cramwell9.jpg', // onboarding
            'projects/cramwell10.jpg', // shared deck
            'projects/cramwell11.jpg', // card import
            'projects/cramwell12.jpg', // light theme
            'projects/cramwell13.jpg', // dark theme
            'projects/cramwell14.jpg', // offline decks
            'projects/cramwell15.jpg', // daily review reminder
            'projects/cramwell16.jpg', // deck settings
            'projects/cramwell17.jpg', // deck stats
            'projects/cramwell18.jpg', // deck study settings
            'projects/cramwell19.jpg', // deck share
            'projects/cramwell20.jpg', // deck delete
            'projects/cramwell21.jpg', // deck rename
        ],
    },
    {
        title: 'Ramen Song Notes',
        description: (
            <>
                Like a warm bowl of ramen, the right song can make someone’s day a
                little better. Pair a Spotify track with a personal note, then share
                it by link or let someone find it by searching their name.{' '}
                <a
                    href="https://ramen-song-notes.onrender.com/index.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        color: '#FB2C36',
                        textDecoration: 'underline',
                        textUnderlineOffset: '3px',
                        fontWeight: 600,
                    }}
                >
                    Try it now
                </a>
            </>
        ),
        techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB Atlas', 'Spotify Embed', 'Render'],
        githubUrl: 'https://github.com/mikephaul0917/ramen',
        liveUrl: 'https://ramen-song-notes.onrender.com/index.html', // Replace with your public Render URL
        icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
        images: [
            'projects/ramen-notes-browse.png',
            'projects/ramen-notes-search-results.png',
            'projects/ramen-notes-song-note.png',
            'projects/ramen-notes-write.png',
        ],
    },
    {
        title: 'BahaBantay - Community Hazard Reporting App',
        description: 'A mobile app for reporting and tracking community hazards in Lucena City, such as flooding, potholes, broken streetlights, blocked drainage, and debris on the road. Residents file a report with a photo, hazard type, severity level, and exact location in under a minute. A home feed with search and filters shows what others have reported nearby, along with the rain outlook and distances, and a hazard map shows every report as a pin. Each report has a progress timeline from Reported to Verified, Responding, and Subsided, and a report is verified once enough residents confirm it. Admins can manage roles for officials and review reports that residents flag as false. Available in English and Filipino, with light and dark themes. 🌊',
        techStack: ['Flutter', 'Dart', 'Firebase', 'Google Maps API'], // e.g. 'Flutter', 'Dart', 'Firebase', 'Google Maps API'
        githubUrl: 'https://github.com/mikephaul0917/BahaBantay.git', // replace with your repo link
        liveUrl: '#',   // APK or Play Store link if you have one
        icon: <FaMobileAlt style={{ fontSize: '1.75rem' }} />,
        mobile: true,
        images: [
            'projects/bahabantay1.jpg', // onboarding
            'projects/bahabantay2.jpg', // home feed
            'projects/bahabantay3.jpg', // hazard map
            'projects/bahabantay4.jpg', // my reports
            'projects/bahabantay5.jpg', // new report
            'projects/bahabantay6.jpg', // report details
            'projects/bahabantay7.jpg', // progress + confirmations
            'projects/bahabantay8.jpg', // settings (admin tools)
        ],
    },
    {
        title: 'ClearEd - E-Clearance System',
        description: 'The E-Clearance System is a web-based application developed to automate and manage student and employee clearance processes for academic institutions. ',
        techStack: ['React', 'Tailwind v4', 'Framer Motion', 'Vite', 'Typescript', 'node.js', 'mongoDB'],
        githubUrl: 'https://github.com/mikephaul0917/ClearEd.git',
        liveUrl: 'https://clear-ed-8u77.vercel.app/',
        icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
        images: ['projects/ClearEd1.png', 'projects/ClearEd2.png', 'projects/ClearEd3.png', 'projects/ClearEd4.png', 'projects/ClearEd5.png', 'projects/ClearEd6.png', 'projects/ClearEd7.png', 'projects/ClearEd8.png'], // Add more images here to enable the carousel
    },
    {
        title: 'SenseMed AI Chatbot',
        description: 'Agentic Clinical Intelligence Tracker',
        techStack: ['Python', 'Flask', 'SQLite', 'gemini ai', 'OpenRouter', 'MCP tools'],
        githubUrl: 'https://github.com/mikephaul0917/SenseMed-AI.git',
        liveUrl: '#',
        icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
        images: ['projects/sm1.png', 'projects/sm2.png', 'projects/sm3.png', 'projects/sm4.png'], // Add more images here to enable the carousel
    },
    {
        title: 'Way of the Blade - 2D Sword-Duel Fighting Game',
        description: 'A pixel-art 2D fighting game built in Unity 6 with C#. Features best-of-3 rounds, three unique fighters with special moves, a CPU opponent with three difficulty levels, six stages, and 1P or 2P modes on one keyboard or one Android phone with split touch controls. Built with data-driven fighters (ScriptableObjects), a state machine, the Observer pattern, procedurally generated audio, and 101 automated tests. 🗡️',
        techStack: ['Unity 6', 'C#', '2D URP', 'Input System', 'Python', 'Android'],
        githubUrl: 'https://github.com/mikephaul0917/WayOfTheBlade.git', // replace, or use '#'
        liveUrl: '#', // replace with an itch.io or GitHub Releases link if you upload a build
        icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
        images: [
            'projects/wob1.png', // title screen
            'projects/wob2.png', // character select
            'projects/wob3.png', // fight HUD / combo
            'projects/wob4.png', // special move cut-in
            'projects/wob5.png', // Northern Lights stage
            'projects/wob6.png', // victory screen
            'projects/wob7.png', // two players on one phone
        ],
    },
    {
        title: 'My Portfolio (This website!)',
        description: 'A unique digital experience exploring skeuomorphic design in a modern web context. Features custom physics-based animations for the folder interaction.',
        techStack: ['React', 'Tailwind v4', 'Framer Motion', 'Vite'],
        githubUrl: 'https://github.com/mikephaul0917/portfolio-website.git',
        liveUrl: 'https://portfolio-website-abc.vercel.app/',
        icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
        images: ['projects/myportfolio.png', 'projects/myportfolio2.png', 'projects/myportfolio3.png', 'projects/myportfolio4.png', 'projects/myportfolio5.png'], // Add more images here to enable the carousel
    },
    {
        title: 'PUNLA - Organic Coconut Supplier',
        description: 'PUNLA Website – A responsive e-commerce and showcase website built using HTML, CSS, and JavaScript. The site highlights sustainably sourced, organic coconut products, featuring an interactive product catalog, company mission, sourcing locations, and wholesale contact information. It focuses on user-friendly navigation and a fresh, modern layout to enhance the sustainable B2B and consumer experience. 🌴',
        techStack: ['HTML', 'JavaScript', 'CSS'],
        githubUrl: 'https://github.com/mikephaul0917/PUNLA---Coconut-Supplier.git',
        liveUrl: 'https://mikephaul0917.github.io/PUNLA---Coconut-Supplier/index.html',
        icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
        images: ['projects/punla1.png', 'projects/punla2.png', 'projects/punla3.png', 'projects/punla4.png', 'projects/punla5.png', 'projects/punla6.png'], // Add more images here to enable the carousel
    },
    {
        title: 'VERTEX - Law Firm',
        description: 'Vertex Technologies Ltd. Website – A responsive corporate website built using HTML, CSS, and JavaScript. The site showcases the company’s innovative technology solutions, professional services, mission, and vision through a modern and intuitive interface. It features service highlights, company information, and contact sections, focusing on clean design, responsive performance, and a seamless user experience for businesses seeking reliable digital solutions. 💻',
        techStack: ['HTML', 'JavaScript', 'CSS'],
        githubUrl: 'https://github.com/mikephaul0917/VERTEX---Law-Firm.git',
        liveUrl: 'https://mikephaul0917.github.io/VERTEX---Law-Firm/',
        icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
        images: ['projects/vertex1.png', 'projects/vertex2.png', 'projects/vertex3.png', 'projects/vertex4.png', 'projects/vertex5.png'], // Add more images here to enable the carousel
    },
    {
        title: 'Hotel Kiosk System',
        description: 'A self-service machine or digital platform that allows guests to check in, book rooms, make payments, and check out without needing staff assistance.',
        techStack: ['Python', 'Flask'],
        githubUrl: '#',
        liveUrl: '#',
        icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
        images: ['projects/k1.png', 'projects/k2.png', 'projects/k3.png', 'projects/k4.png', 'projects/k5.png', 'projects/k6.png', 'projects/k7.png', 'projects/k8.png'], // Add more images here to enable the carousel
    },
    {
        title: 'Student Grade Management System',
        description: 'Student Grade Management System – A web-based application built using C#, ASP.NET, and SQL Server that helps manage student grades efficiently. The system allows instructors to input, update, and compute student grades while storing all records securely in a database. It provides an organized way to track academic performance and generate grade reports.',
        techStack: ['C#', 'ASP.NET', 'SQL Server'],
        githubUrl: 'https://github.com/mikephaul0917/Student-Grade-Management-System.git',
        liveUrl: '#',
        icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
        images: ['projects/sg1.png', 'projects/sg2.png', 'projects/sg3.png', 'projects/sg4.png', 'projects/sg5.png', 'projects/sg6.png', 'projects/sg7.png', 'projects/sg8.png'], // Add more images here to enable the carousel
    },
    {
        title: 'Symptom-Based Diagnosis System',
        description: 'A Java desktop application that helps users identify potential medical conditions from their reported symptoms. It opens with a splash screen, then lets users register with their name and age for personalized results. The main interface offers three features: home remedies and prevention tips based on symptoms, a medicine list that can be sorted alphabetically or in reverse, and a medicine search by name that also shows the medicine image. Built with Java Swing, event-driven listeners, and input validation, with a sizable dataset behind it. 🩺',
        techStack: ['Java', 'Java Swing', 'Eclipse IDE'],
        githubUrl: 'https://github.com/mikephaul0917/SYMPTOM-BASED-DIAGNOSIS-SYSTEM.git', // replace with your repo link, e.g. 'https://github.com/mikephaul0917/Symptom-Based-Diagnosis-System.git'
        liveUrl: '#',   // desktop app, so no live demo
        icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
        images: [
            'projects/java1.png', // splash screen
            'projects/java2.png', // sign up
            'projects/java3.png', // home
            'projects/java4.png', // recommendations
            'projects/java5.png', // display medicines
            'projects/java6.png', // search medicine + image popup
        ],
    },
    {
        title: 'Weather Analysis Dashboard',
        description: 'A data visualization dashboard built using Power BI and a Weather REST API that analyzes real-time and historical weather data. The dashboard presents insights such as temperature trends, precipitation patterns, and weather conditions through interactive charts and reports, helping users easily understand and explore weather patterns. 🌦️📊',
        techStack: ['Power BI', 'Weather REST API'],
        githubUrl: '#',
        liveUrl: '#',
        icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
        images: ['projects/powerbi.png'], // Add more images here to enable the carousel
    },
    // {
    //     title: 'Kentouka Restaurant Website',
    //     description: 'Kentouka Restaurant Website – A responsive restaurant website built using HTML, CSS, and JavaScript. The site showcases the restaurant’s menu, featured dishes, location, and contact information with a clean and modern design. It focuses on user-friendly navigation and an engaging layout to enhance the online dining experience. 🍜',
    //     techStack: ['HTML', 'JavaScript', 'CSS'],
    //     githubUrl: 'https://github.com/mikephaul0917/Kentouka-Restaurant-Website.git',
    //     liveUrl: 'https://mikephaul0917.github.io/Kentouka-Restaurant-Website/',
    //     icon: <FaLaptopCode style={{ fontSize: '1.75rem' }} />,
    //     images: ['projects/food1.png', 'projects/food2.png', 'projects/food3.png', 'projects/food4.png', 'projects/food5.png'], // Add more images here to enable the carousel
    // },

];

export default function ProjectsSection() {
    const [selectedProjectIndex, setSelectedProjectIndex] = useState(null);
    // Track current image index for each project
    const [currentImageIndices, setCurrentImageIndices] = useState(
        projects.reduce((acc, _, i) => ({ ...acc, [i]: 0 }), {})
    );

    const nextImage = (projectIndex) => {
        setCurrentImageIndices(prev => ({
            ...prev,
            [projectIndex]: (prev[projectIndex] + 1) % projects[projectIndex].images.length
        }));
    };

    const prevImage = (projectIndex) => {
        setCurrentImageIndices(prev => ({
            ...prev,
            [projectIndex]: (prev[projectIndex] - 1 + projects[projectIndex].images.length) % projects[projectIndex].images.length
        }));
    };

    return (
        <div style={{ padding: 'clamp(1rem, 4vw, 2.5rem) clamp(0.75rem, 3vw, 2rem)' }}>

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h2 className="font-[family-name:var(--font-handwritten)]" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', color: '#1f2937', marginBottom: '0.5rem' }}>
                    Projects & Creations
                </h2>
                <div style={{ height: '4px', width: '6rem', background: '#ef4444', margin: '0 auto', borderRadius: '9999px' }}></div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                {projects.map((project, pIdx) => (
                    <div key={pIdx} style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', inset: '-2px', background: 'linear-gradient(to right, rgba(239, 68, 68, 0.1), rgba(59, 130, 246, 0.1))', borderRadius: '1rem', filter: 'blur(3px)', opacity: 0.4 }}></div>
                        <div style={{ position: 'relative', border: '1px solid #f3f4f6', background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(8px)', padding: 'clamp(1rem, 3vw, 2rem)', borderRadius: '1.25rem', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>

                            {project.mobile ? (
                                /* Mobile project: scrollable row of tall phone screenshots */
                                <div style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    overflowX: 'auto',
                                    scrollSnapType: 'x mandatory',
                                    padding: '1.25rem',
                                    marginBottom: '1.5rem',
                                    borderRadius: '1rem',
                                    background: 'linear-gradient(135deg, #f8fafc, #eef2ff)',
                                    border: '1px solid #f1f5f9',
                                }}>
                                    {project.images.map((src, i) => (
                                        <img
                                            key={src}
                                            src={src}
                                            alt={`${project.title} screen ${i + 1}`}
                                            loading="lazy"
                                            onClick={() => {
                                                setCurrentImageIndices(prev => ({ ...prev, [pIdx]: i }));
                                                setSelectedProjectIndex(pIdx);
                                            }}
                                            style={{
                                                height: 'clamp(320px, 55vw, 480px)',
                                                width: 'auto',
                                                flexShrink: 0,
                                                scrollSnapAlign: 'start',
                                                borderRadius: '1.25rem',
                                                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                                                cursor: 'zoom-in',
                                            }}
                                        />
                                    ))}
                                </div>
                            ) : (
                            /* Project Image Carousel / Placeholder */
                            <div style={{
                                position: 'relative',
                                width: '100%',
                                aspectRatio: '16/9',
                                background: '#f8fafc',
                                borderRadius: '1rem',
                                marginBottom: '1.5rem',
                                overflow: 'hidden',
                                border: '1px solid #f1f5f9',
                                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
                            }}>
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentImageIndices[pIdx]}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                        style={{ width: '100%', height: '100%', cursor: 'zoom-in', position: 'relative' }}
                                        onClick={() => setSelectedProjectIndex(pIdx)}
                                        className="group"
                                    >
                                        <img
                                            src={project.images[currentImageIndices[pIdx]]}
                                            alt={`${project.title} screenshot`}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'contain',
                                                background: '#f8fafc'
                                            }}
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.parentElement.innerHTML = `
                                                    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:1rem;color:#94a3b8">
                                                        <div style="width:4rem;height:4rem;border-radius:1rem;background:white;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.05)">
                                                            <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 640 512" height="2rem" width="2rem" xmlns="http://www.w3.org/2000/svg"><path d="M624 448H16c-8.84 0-16 7.16-16 16v32c0 8.84 7.16 16 16 16h608c8.84 0 16-7.16 16-16v-32c0-8.84-7.16-16-16-16zM80 32C35.82 32 0 67.82 0 112v288c0 8.84 7.16 16 16 16h56c8.84 0 16-7.16 16-16V112c0-8.84-7.16-16-16-16H80zm544 64H176c-8.84 0-16 7.16-16 16v256c0 8.84 7.16 16 16 16h448c8.84 0 16-7.16 16-16V112c0-8.84-7.16-16-16-16zm-8 256H184V112h432v240zM496 160c-26.51 0-48 21.49-48 48s21.49 48 48 48 48-21.49 48-48-21.49-48-48-48zM192 336h416V227.17L494.63 113.8a48.016 48.016 0 0 0-67.81 0L304 236.44l-44.17-44.17a48.016 48.016 0 0 0-67.81 0L192 192.21V336z"></path></svg>
                                                        </div>
                                                        <span style="font-weight:700;text-transform:uppercase;letter-spacing:0.1em;font-size:0.75rem">Project Preview</span>
                                                    </div>
                                                `;
                                            }}
                                        />
                                        <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 flex items-center justify-center absolute inset-0 pointer-events-none">
                                            <FaSearchPlus className="text-white text-3xl" />
                                        </div>
                                    </motion.div>
                                </AnimatePresence>

                                {/* Carousel Controls */}
                                {project.images.length > 1 && (
                                    <>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); prevImage(pIdx); }}
                                            style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', backgroundColor: 'rgba(255,255,255,0.85)', border: 'none', width: '2rem', height: '2rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 10 }}
                                        >
                                            <FaChevronLeft style={{ color: '#ef4444', fontSize: '0.85rem' }} />
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); nextImage(pIdx); }}
                                            style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', backgroundColor: 'rgba(255,255,255,0.85)', border: 'none', width: '2rem', height: '2rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 10 }}
                                        >
                                            <FaChevronRight style={{ color: '#ef4444', fontSize: '0.85rem' }} />
                                        </button>
                                        <div style={{ position: 'absolute', bottom: '0.75rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '0.4rem', zIndex: 10 }}>
                                            {project.images.map((_, i) => (
                                                <div
                                                    key={i}
                                                    style={{
                                                        width: '5px',
                                                        height: '5px',
                                                        borderRadius: '50%',
                                                        backgroundColor: i === currentImageIndices[pIdx] ? '#ef4444' : 'rgba(255,255,255,0.5)',
                                                        transition: 'all 0.3s ease'
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                            )}

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                                <h3 className="font-[family-name:var(--font-handwritten)]" style={{ fontSize: 'clamp(1.25rem, 3vw, 1.85rem)', color: '#1f2937' }}>{project.title}</h3>
                                <div style={{ display: 'flex', gap: '0.85rem' }}>
                                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-tooltip hover:scale-110 transition-transform text-red-500" data-tooltip="View on GitHub"><FaGithub size={20} /></a>
                                    {project.liveUrl && project.liveUrl !== '#' ? (
                                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-tooltip hover:scale-110 transition-transform text-red-500" data-tooltip="View Live Demo"><FaExternalLinkAlt size={18} /></a>
                                    ) : (
                                        <span className="project-tooltip transition-transform text-gray-300 cursor-not-allowed" data-tooltip="Live demo not available"><FaExternalLinkAlt size={18} /></span>
                                    )}
                                </div>
                            </div>

                            <p style={{ color: '#4b5563', fontSize: 'clamp(0.8rem, 2vw, 1rem)', lineHeight: '1.75', marginBottom: '1rem' }}>
                                {project.description}
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                                {project.techStack.map((tech) => (
                                    <span key={tech} style={{ padding: '0.25rem 0.75rem', background: '#fef2f2', color: '#ef4444', fontSize: 'clamp(0.65rem, 1.5vw, 0.75rem)', fontWeight: 600, borderRadius: '9999px', border: '1px solid #fee2e2' }}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal Overlay using Portal */}
            {selectedProjectIndex !== null && createPortal(
                <div
                    onClick={() => setSelectedProjectIndex(null)}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.95)',
                        backdropFilter: 'blur(15px)',
                        zIndex: 9999,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '2rem',
                        cursor: 'zoom-out'
                    }}
                >
                    <div
                        onClick={e => e.stopPropagation()}
                        style={{
                            position: 'relative',
                            width: 'min(1400px, 92vw)',
                            maxHeight: '85vh',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'default',
                            animation: 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                        }}
                    >
                        {/* Modal Carousel Controls */}
                        {projects[selectedProjectIndex].images.length > 1 && (
                            <>
                                <button
                                    onClick={() => prevImage(selectedProjectIndex)}
                                    style={{ position: 'absolute', left: 'clamp(8px, 2vw, -80px)', background: 'white', border: 'none', width: 'clamp(2rem, 5vw, 3.5rem)', height: 'clamp(2rem, 5vw, 3.5rem)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', transition: 'all 0.3s ease', zIndex: 10001, top: '50%', transform: 'translateY(-50%)' }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    <FaChevronLeft style={{ color: '#ef4444', fontSize: '1.25rem' }} />
                                </button>
                                <button
                                    onClick={() => nextImage(selectedProjectIndex)}
                                    style={{ position: 'absolute', right: 'clamp(8px, 2vw, -80px)', background: 'white', border: 'none', width: 'clamp(2rem, 5vw, 3.5rem)', height: 'clamp(2rem, 5vw, 3.5rem)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', transition: 'all 0.3s ease', zIndex: 10001, top: '50%', transform: 'translateY(-50%)' }}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    <FaChevronRight style={{ color: '#ef4444', fontSize: '1.25rem' }} />
                                </button>
                            </>
                        )}

                        <button
                            onClick={() => setSelectedProjectIndex(null)}
                            style={{
                                position: 'absolute',
                                top: '-65px',
                                right: '-20px',
                                width: '45px',
                                height: '45px',
                                borderRadius: '50%',
                                background: 'white',
                                border: 'none',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.5rem',
                                color: '#ef4444',
                                cursor: 'pointer',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                                transition: 'all 0.3s ease',
                                zIndex: 10002
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'scale(1.1) rotate(90deg)';
                                e.currentTarget.style.background = '#ef4444';
                                e.currentTarget.style.color = 'white';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                                e.currentTarget.style.background = 'white';
                                e.currentTarget.style.color = '#ef4444';
                            }}
                        >
                            <FaTimes />
                        </button>

                        <div style={{
                            borderRadius: '1.5rem',
                            overflow: 'hidden',
                            boxShadow: '0 40px 100px -20px rgba(0, 0, 0, 0.9)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            background: '#f8fafc'
                        }}>
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={currentImageIndices[selectedProjectIndex]}
                                    src={projects[selectedProjectIndex].images[currentImageIndices[selectedProjectIndex]]}
                                    alt="Full Project Screenshot"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.3 }}
                                    style={{
                                        display: 'block',
                                        width: projects[selectedProjectIndex].mobile ? 'auto' : '100%',
                                        maxWidth: '100%',
                                        height: 'auto',
                                        maxHeight: '80vh',
                                        objectFit: 'contain'
                                    }}
                                />
                            </AnimatePresence>
                        </div>
                    </div>

                    <style>
                        {`
                            @keyframes scaleIn {
                                from { transform: scale(0.9); opacity: 0; }
                                to { transform: scale(1); opacity: 1; }
                            }
                        `}
                    </style>
                </div>,
                document.body
            )}
        </div>
    );
}
