"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { TypeAnimation } from "react-type-animation";
import { Menu, X, Moon, Sun, Mail, ExternalLink, Download, ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Layers } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants, AnimatePresence } from "framer-motion";
import ImageSlider from "../components/ImageSlider";
import dynamic from "next/dynamic";
import { supabase } from "../lib/supabase";
import emailjs from '@emailjs/browser';


const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Background3D = dynamic(() => import("../components/Background3D"), { ssr: false });

type ProjectItem = {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  images: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  overview: string;
  challenge: string;
  approach: string[];
  results: string[];
};

const projectsData: ProjectItem[] = [
  {
    id: "axon-vision",
    title: "Axon Vision: 3D Brain Tumor Detection",
    category: "Undergraduate Thesis • Full-Stack & AI",
    year: "2026",
    summary: "A role-based clinical web platform for 3D brain tumor segmentation and visualization powered by the MedNeXt AI architecture.",
    images: ["/3d-brain.png", "/2d-brain.png"],
    tags: ["Flutter Web", "FastAPI", "MedNeXt", "Docker", "PostgreSQL"],
    githubUrl: "https://github.com/nabilaekasd/brain-tumor-detection-app",
    overview: "Undergraduate thesis system designed to turn a peer-developed MedNeXt 3D brain tumor segmentation model into a practical, browser-based clinical tool.",
    challenge: "Manual MRI review takes time and precision, while raw AI segmentation models lack an accessible, role-based interface for doctors and radiologists.",
    approach: [
      "Mapped clinical workflows into As-Is/To-Be BPMN diagrams via RAD methodology.",
      "Built a three-tier architecture with Flutter Web (WebGL 3D), FastAPI, PostgreSQL, and Docker.",
      "Integrated role-based access control and minimalist clinical UI for focused inspection."
    ],
    results: [
      "Turned a complex AI model into an accessible browser-based clinical prototype.",
      "Validated with 26/26 passing black-box tests and a 75.0 SUS score ('Good').",
      "Co-authored an accepted TAIIS 2026 conference paper (scheduled for Jan 2027)."
    ]
  },
  {
    id: "data-warehouse",
    title: "Retail Data Warehouse Design",
    category: "Published Journal • SINTA 5",
    year: "2025",
    summary: "A retail Data Warehouse blueprint built using Ralph Kimball's Four-Step Dimensional Design Process with a star schema architecture.",
    images: ["/data-warehouse.png"],
    tags: ["Data Warehouse", "Star Schema", "Kimball Method"],
    liveUrl: "https://garuda.kemdiktisaintek.go.id/documents/detail/5966881",
    liveLabel: "Read Journal",
    overview: "Co-authored research project modeling an analytical data warehouse for Toko 21, published in JNKTI (SINTA 5, Dec 2025).",
    challenge: "Fragmented retail transaction records made historical sales, inventory, and purchasing analysis slow and difficult to consolidate.",
    approach: [
      "Applied Ralph Kimball's Four-Step Dimensional Design Process.",
      "Defined business processes, grain, dimensions, and facts for retail operations.",
      "Modeled a unified star schema optimized for business reporting."
    ],
    results: [
      "Unified fragmented retail records into an analysis-ready star schema (3 fact tables, 7 dimension tables).",
      "Streamlined conceptual reporting for sales, inventory, and purchasing.",
      "Published as a peer-reviewed SINTA 5 journal article in JNKTI."
    ]
  },
  {
    id: "sentiment-analysis",
    title: "Sentiment Analysis: Import Tariffs",
    category: "NLP • Machine Learning",
    year: "2025",
    summary: "Public sentiment research analyzing 10,154 tweets regarding the April 2025 32% import tariff policy using SVM and BiLSTM.",
    images: ["/analisis-sentimen.png"],
    tags: ["Python", "BiLSTM", "SVM", "NLP"],
    githubUrl: "https://github.com/nabilaekasd/sentiment-analysis-import-trump",
    overview: "An NLP classification study comparing traditional machine learning (SVM) and deep learning (BiLSTM) on Indonesian public discourse.",
    challenge: "Unstructured social media reactions to the 32% tariff policy made public sentiment hard to measure objectively.",
    approach: [
      "Collected 10,154 tweets using tweet-harvest.",
      "Performed text preprocessing and sentiment labeling pipelines in Python.",
      "Trained and evaluated both SVM and BiLSTM classification models."
    ],
    results: [
      "Turned 10,154 unstructured tweets into measurable public sentiment insights.",
      "Achieved a top model accuracy of 91% in comparative evaluation."
    ]
  },
  {
    id: "daraz-analytics",
    title: "Data Analytics: Daraz E-Commerce",
    category: "Data Analytics • MSIB 7",
    year: "2024",
    summary: "An interactive Power BI dashboard uncovering key drivers behind high order cancellations and refunds in e-commerce operations.",
    images: ["/dashboard.jpeg"],
    tags: ["Power BI", "BigQuery", "Data Analytics"],
    liveUrl: "/capstone_project.pdf",
    liveLabel: "View Report",
    overview: "Capstone project for Kampus Merdeka MSIB Batch 7 x RevoU Tech Academy (Data Analytics & GenAI).",
    challenge: "High order cancellation (28.93%) and refund (12.65%) rates obscured which categories and operational steps drove revenue loss.",
    approach: [
      "Queried and cleaned transaction records using Google BigQuery and Spreadsheets.",
      "Designed an interactive Power BI dashboard with clear visual hierarchy.",
      "Identified root-cause patterns across categories, timelines, and order statuses."
    ],
    results: [
      "Surfaced key cancellation and refund drivers for operational decision-making.",
      "Formulated data-backed recommendations targeting a 15% lift in completed orders.",
      "Completed the program with a 96/100 final score."
    ]
  }
];


export default function Portfolio() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

const openProjectModal = (project: ProjectItem) => {
  setSelectedProject(project);
  setActiveImgIndex(0);
};

  
// --- STATE EMAILJS ---
  const form = useRef<HTMLFormElement>(null);
  const [isEmailSending, setIsEmailSending] = useState(false);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;
    
    setIsEmailSending(true);

    emailjs.sendForm(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
      form.current,
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
    )
    .then(() => {
        alert("Pesan berhasil dikirim! Saya akan segera membalasnya.");
        form.current?.reset();
        setIsEmailSending(false);
    }, (error) => {
        alert("Gagal mengirim pesan: " + error.text);
        setIsEmailSending(false);
    });
  };

  // --- STATE SUPABASE GUESTBOOK ---
  const [comments, setComments] = useState<any[]>([]);
  const [guestName, setGuestName] = useState("");
  const [guestMessage, setGuestMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchComments = async () => {
    const { data } = await supabase
      .from("guestbook")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setComments(data);
  };

  useEffect(() => {
    setMounted(true);
    fetchComments();

    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let currentSection = "";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 150) {
          currentSection = section.getAttribute("id") || "";
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestMessage) return;
    
    setIsSubmitting(true);
    const { error } = await supabase
      .from("guestbook")
      .insert([{ name: guestName, message: guestMessage }]);
      
    if (!error) {
      setGuestName("");
      setGuestMessage("");
      fetchComments(); 
    } else {
      alert("Gagal mengirim komentar.");
    }
    setIsSubmitting(false);
  };

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const [year, setYear] = useState(2026);
    useEffect(() => {
      setYear(new Date().getFullYear());
    }, []);

  return (
    <div className="min-h-screen selection:bg-blue-300/30 selection:text-blue-600 dark:selection:text-blue-400 relative overflow-hidden">
      
      {/* 3D PARTICLE BACKGROUND */}
      <Background3D />

      {/* NAVBAR MELAYANG (FLOATING CAPSULE NAVBAR) */}
      <nav className="fixed w-[90%] max-w-4xl z-50 top-4 left-1/2 -translate-x-1/2 backdrop-blur-xl bg-white/70 dark:bg-black/60 border border-gray-200/60 dark:border-white/10 rounded-2xl shadow-lg shadow-black/5 transition-all">
        <div className="px-5 sm:px-8">
          <div className="flex justify-between h-14 items-center">
            <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              nabilaekasd.
            </span>

            {/* Menu Desktop */}
            <div className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                
                return (
                  <Link 
                    key={link.name} 
                    href={link.href} 
                    className={`text-xs font-bold tracking-wide transition-all duration-300 py-1 px-2.5 rounded-lg ${
                      isActive 
                        ? "text-blue-600 dark:text-cyan-400 bg-blue-50/80 dark:bg-white/10" 
                        : "text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100/50 dark:hover:bg-white/5" 
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              
              {mounted && (
                <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 rounded-xl bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 transition-all active:scale-90 text-gray-600 dark:text-gray-300">
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              )}
            </div>

            {/* Menu Mobile Button */}
            <div className="md:hidden flex items-center gap-3">
              {mounted && (
                <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 rounded-xl active:scale-90 transition-transform bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300">
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              )}
              <button onClick={() => setIsOpen(!isOpen)} className="p-2 active:scale-90 transition-transform text-gray-700 dark:text-gray-300">
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t border-gray-200/50 dark:border-white/10 px-4 py-4 space-y-1 bg-white/90 dark:bg-black/90 backdrop-blur-2xl rounded-b-2xl shadow-xl"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              
              return (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)} 
                  className={`block px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                    isActive
                      ? "bg-blue-50 dark:bg-white/10 text-blue-600 dark:text-cyan-400" 
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5" 
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </motion.div>
        )}
      </nav>

      <main className="pt-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        
        {/* HERO SECTION */}
        <section id="hero" className="py-24 md:py-32 flex flex-col-reverse md:flex-row items-center gap-12">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="flex-1 space-y-6 text-center md:text-left">
            <h2 className="text-lg font-semibold text-blue-600 dark:text-cyan-400 tracking-wide uppercase text-sm">Hello, I am</h2>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">Nabila Eka Syntia Dewi</span>
            </h1>
            <div className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-400 h-16 md:h-auto">
              <TypeAnimation
                sequence={[
                  'Information Systems Graduate', 2000,
                  'Full-Stack Web Developer', 2000,
                  'System Analyst', 2000,
                  'AI & Data Analyst', 2000,
                ]}
                wrapper="span" speed={50} repeat={Infinity}
                className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 font-semibold"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-6">
              <a href="#projects" className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 active:scale-95 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/30">
                View Projects <ArrowDown size={18} />
              </a>
              <a href="/CV_Nabila_Dev.pdf" target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 backdrop-blur-sm bg-white/50 dark:bg-black/50 border border-gray-300/50 dark:border-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-900 active:scale-95 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 hover:shadow-lg shadow-sm">
                <Download size={18} /> Download CV
              </a>
            </div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }} className="w-64 h-64 md:w-80 md:h-80 relative flex-shrink-0 group">
            <div className="w-full h-full relative rounded-full overflow-hidden border-4 border-white/50 dark:border-white/10 shadow-2xl group-hover:shadow-blue-500/20 transition-all duration-500">
              <Image src="/foto-profile.jpeg" alt="Nabila Eka Syntia Dewi" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </motion.div>
        </section>

        {/* ABOUT SECTION & TECH STACK KATEGORI */}
        <motion.section id="about" className="py-20 scroll-mt-16" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeInUp}>
          <div className="backdrop-blur-md bg-white/40 dark:bg-gray-900/40 border border-white/50 dark:border-white/5 p-8 md:p-12 rounded-3xl shadow-xl shadow-gray-200/20 dark:shadow-none">
            <h2 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">About Me</h2>
            <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300 mb-12 text-center max-w-3xl mx-auto">
              Hello, I&apos;m an Information Systems graduate with practical experience in Web Development, AI Integration, and System Analysis. My focus lies in analyzing complex system requirements, building scalable end-to-end applications, and translating data into actionable business insights.
            </p>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Kategori 1 */}
              <motion.div whileHover={{ y: -6, scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="p-6 rounded-2xl bg-white/60 dark:bg-black/30 border border-gray-200/50 dark:border-white/5 hover:border-blue-500/50 dark:hover:border-cyan-400/50 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 transition-colors">
                <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-cyan-400 animate-pulse"></span>
                  Frontend & Mobile
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Flutter", "React.js", "Next.js", "HTML/CSS", "Tailwind CSS"].map((tech) => (
                    <span key={tech} className="px-3.5 py-1.5 bg-white dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-semibold text-gray-700 dark:text-gray-300 hover:scale-105 transition-transform cursor-default">{tech}</span>
                  ))}
                </div>
              </motion.div>

              {/* Kategori 2 */}
              <motion.div whileHover={{ y: -6, scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="p-6 rounded-2xl bg-white/60 dark:bg-black/30 border border-gray-200/50 dark:border-white/5 hover:border-blue-500/50 dark:hover:border-cyan-400/50 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 transition-colors">
                <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-cyan-400 animate-pulse"></span>
                  Backend & Database
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Node.js", "FastAPI", "PostgreSQL", "Docker", "REST API"].map((tech) => (
                    <span key={tech} className="px-3.5 py-1.5 bg-white dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-semibold text-gray-700 dark:text-gray-300 hover:scale-105 transition-transform cursor-default">{tech}</span>
                  ))}
                </div>
              </motion.div>

              {/* Kategori 3 */}
              <motion.div whileHover={{ y: -6, scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="p-6 rounded-2xl bg-white/60 dark:bg-black/30 border border-gray-200/50 dark:border-white/5 hover:border-blue-500/50 dark:hover:border-cyan-400/50 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 transition-colors">
                <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-cyan-400 animate-pulse"></span>
                  AI & Data Science
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Python", "TensorFlow", "PyTorch", "MedNeXt", "NLP / BiLSTM", "Power BI", "Data Warehouse"].map((tech) => (
                    <span key={tech} className="px-3.5 py-1.5 bg-white dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-semibold text-gray-700 dark:text-gray-300 hover:scale-105 transition-transform cursor-default">{tech}</span>
                  ))}
                </div>
              </motion.div>

              {/* Kategori 4 */}
              <motion.div whileHover={{ y: -6, scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="p-6 rounded-2xl bg-white/60 dark:bg-black/30 border border-gray-200/50 dark:border-white/5 hover:border-blue-500/50 dark:hover:border-cyan-400/50 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 transition-colors">
                <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-cyan-400 animate-pulse"></span>
                  Analysis & Tools
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["System Analysis", "BPMN / UML / ERD", "Draw.io", "RAD Methodology", "Black-box Testing", "Swagger UI", "SUS Evaluation", "Git / GitHub"].map((tech) => (
                    <span key={tech} className="px-3.5 py-1.5 bg-white dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-semibold text-gray-700 dark:text-gray-300 hover:scale-105 transition-transform cursor-default">{tech}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

                {/* EXPERIENCE SECTION */}
        <section id="experience" className="py-20 scroll-mt-16">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeInUp} className="text-3xl font-bold mb-12 flex items-center gap-4">
            <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
            Experience & Activities
          </motion.h2>

          <div className="relative space-y-6 md:pl-8 md:before:content-[''] md:before:absolute md:before:left-2.5 md:before:top-4 md:before:bottom-4 md:before:w-[2px] md:before:bg-gradient-to-b md:before:from-blue-600 md:before:via-cyan-500/50 md:before:to-transparent">
            {[
              {
                title: "Web Developer Intern",
                org: "KNEKS (Komite Nasional Ekonomi dan Keuangan Syariah)",
                type: "Internship",
                meta: "Independent Internship",
                date: "March 2026 - July 2026",
                bullets: [
                  "Delivered 45+ functional and responsive UI/UX updates across the internal CMS and main institutional portal using React.js, Node.js, and PostgreSQL, streamlining editorial publishing and cross-device accessibility.",
                  "Engineered core CMS editorial upgrades, implementing multi-image upload workflows for news modules and resolving rich-text editor sanitization defects (preserving italic, justification, and paragraph spacing from MS Word pastes).",
                  "Redesigned CMS workspace navigation by building a full-collapse sidebar, consolidating breadcrumbs into the top bar, and fixing dynamic routing/rendering bugs (such as undefined sub-menu headers) backed by before-and-after technical documentation."
                ],
                tags: ["React.js", "Node.js", "PostgreSQL", "CMS"]
              },

              {
                title: "IoT Workshop Facilitator",
                org: "Community Service - SMA Negeri 14 Kota Bekasi",
                type: "Community Service",
                meta: "Teaching & Mentoring",
                date: "June 2025",
                bullets: [
                  "Facilitated a hands-on IoT simulation workshop for ~20 high school students using Wokwi.",
                  "Delivered interactive learning materials guiding students to build a smart home security alarm simulation."
                ],
                tags: ["Wokwi", "IoT Simulation"]
              },
              {
                title: "Student Relations Staff",
                org: "Code Unity (Coding Class & Coding Festival)",
                type: "Organization",
                meta: "Campus Committee",
                date: "Dec 2023 - Feb 2024",
                bullets: [
                  "Engaged 200+ students to participate in coding classes and festival events.",
                  "Managed broadcast communications, acted as primary contact person, and built automated assessment tables to streamline evaluation."
                ],
                tags: []
              },
              {
                title: "Student Relations Staff",
                org: "Ikatan Mahasiswa Fakultas Ilmu Komputer (IMF)",
                type: "Organization",
                meta: "Campus Organization",
                date: "May 2023 - Feb 2024",
                bullets: [
                  "Facilitated communication between 500+ students and faculty members.",
                  "Coordinated planning and execution for multiple student activities."
                ],
                tags: []
              }
            ].map((exp, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={fadeInUp}
                className="relative p-7 md:p-8 backdrop-blur-md bg-white/60 dark:bg-gray-900/40 rounded-3xl border border-gray-200/50 dark:border-white/5 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
              >
                {/* Titik Timeline */}
                <span className="hidden md:block absolute -left-[29px] top-9 w-3.5 h-3.5 rounded-full bg-blue-600 dark:bg-cyan-400 ring-4 ring-white/80 dark:ring-gray-950" />

                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-100/80 dark:bg-blue-900/30 text-blue-700 dark:text-cyan-300 border border-blue-200/60 dark:border-blue-800/40">
                        {exp.type}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                        {exp.meta}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                    <p className="text-blue-600 dark:text-cyan-400 font-semibold text-sm md:text-base">{exp.org}</p>
                  </div>
                  <span className="w-fit text-xs md:text-sm font-medium whitespace-nowrap bg-blue-50/60 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-4 py-1.5 rounded-full border border-blue-100 dark:border-blue-800/30">
                    {exp.date}
                  </span>
                </div>

                <ul className="space-y-2 text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed list-disc pl-5">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>

                {exp.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-gray-200/50 dark:border-white/5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-semibold bg-white/80 dark:bg-black/40 border border-gray-200 dark:border-gray-700 px-3 py-1 rounded-full text-gray-700 dark:text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="py-20 scroll-mt-16">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeInUp} className="text-3xl font-bold mb-12 flex items-center gap-4">
            <span className="w-8 h-1 bg-cyan-500 rounded-full"></span>
            Education
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Kartu 1: Universitas Esa Unggul */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeInUp} className="p-8 rounded-3xl backdrop-blur-md bg-gradient-to-br from-white/80 to-blue-50/30 dark:from-gray-900/80 dark:to-black/50 border border-blue-100/50 dark:border-white/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group flex flex-col">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 rounded-bl-full transition-transform group-hover:scale-110" />
              
              <div className="relative z-10 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-100/80 dark:bg-blue-900/30 text-blue-700 dark:text-cyan-300 border border-blue-200/60 dark:border-blue-800/40">
                  Bachelor&apos;s Degree
                </span>
              </div>

              <div className="flex flex-col xl:flex-row xl:justify-between xl:items-start gap-2 mb-2 relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  B.Sc. in Information Systems
                </h3>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider xl:mt-2 whitespace-nowrap">
                  Aug 2022 - Aug 2026
                </span>
              </div>

              <p className="text-blue-600 dark:text-cyan-400 font-semibold mb-5 relative z-10">
                Universitas Esa Unggul • S.Kom
              </p>

              <div className="flex flex-wrap items-center gap-2 mb-6 relative z-10">
                <span className="text-sm font-bold bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200 px-4 py-1.5 rounded-full border border-blue-200 dark:border-blue-800">
                  GPA: 3.93/4.00 • Cumlaude
                </span>
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed relative z-10 flex-1 mb-6">
                Undergraduate thesis focused on designing and developing a 3D medical image segmentation web system (Axon Vision) for brain tumor detection using MedNeXt AI architecture.
              </p>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-blue-200/40 dark:border-white/5 relative z-10">
                {["System Analysis", "Software Engineering", "Data Warehouse", "Published in JNKTI & TAIIS"].map((tag) => (
                  <span key={tag} className="text-xs font-semibold bg-white/80 dark:bg-black/40 border border-gray-200 dark:border-gray-700 px-3 py-1 rounded-full text-gray-700 dark:text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Kartu 2: MSIB 7 x RevoU */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeInUp} className="p-8 rounded-3xl backdrop-blur-md bg-gradient-to-br from-white/80 to-cyan-50/30 dark:from-gray-900/80 dark:to-black/50 border border-cyan-100/50 dark:border-white/5 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group flex flex-col">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 rounded-bl-full transition-transform group-hover:scale-110" />
              
              <div className="relative z-10 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-100/80 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 border border-cyan-200/60 dark:border-cyan-800/40">
                  Independent Study
                </span>
              </div>

              <div className="flex flex-col xl:flex-row xl:justify-between xl:items-start gap-2 mb-2 relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Data Analytics & GenAI
                </h3>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider xl:mt-2 whitespace-nowrap">
                  Sept 2024 - Dec 2024
                </span>
              </div>

              <p className="text-blue-600 dark:text-cyan-400 font-semibold mb-5 relative z-10">
                Kampus Merdeka (MSIB 7) x RevoU
              </p>

              <div className="flex flex-wrap items-center gap-2 mb-6 relative z-10">
                <span className="text-sm font-bold bg-cyan-100 dark:bg-cyan-900/40 text-cyan-800 dark:text-cyan-200 px-4 py-1.5 rounded-full border border-cyan-200 dark:border-cyan-800">
                  Final Score: 96/100
                </span>
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed relative z-10 flex-1 mb-6">
                Completed intensive training in end-to-end data analytics and generative AI, culminating in a capstone dashboard analyzing e-commerce order cancellations (28.93%) and refunds (12.65%).
              </p>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-cyan-200/40 dark:border-white/5 relative z-10">
                {["Power BI", "Google BigQuery", "Spreadsheets", "GenAI"].map((tag) => (
                  <span key={tag} className="text-xs font-semibold bg-white/80 dark:bg-black/40 border border-gray-200 dark:border-gray-700 px-3 py-1 rounded-full text-gray-700 dark:text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-20 scroll-mt-16">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeInUp} className="text-3xl font-bold mb-12 flex items-center gap-4">
            <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
            Featured Projects
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projectsData.map((project) => (
              <motion.div
                key={project.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={fadeInUp}
                onClick={() => openProjectModal(project)}
                className="group cursor-pointer backdrop-blur-md bg-white/70 dark:bg-gray-900/50 border border-gray-200/50 dark:border-white/10 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-500/15 hover:-translate-y-2 transition-all duration-300 flex flex-col p-5"
              >
                {/* Thumbnail */}
                <div className="h-56 bg-gray-100 dark:bg-black/60 rounded-2xl relative overflow-hidden mb-5">
                  <Image src={project.images[0]} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-black/60 text-white backdrop-blur-sm">
                    {project.year}
                  </span>
                  {project.images.length > 1 && (
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/60 text-white backdrop-blur-sm flex items-center gap-1">
                      <Layers size={12} /> {project.images.length} Images
                    </span>
                  )}
                </div>

                {/* Category & Arrow */}
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[11px] font-bold tracking-wider uppercase text-blue-600 dark:text-cyan-400">
                    {project.category}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors">
                    <ArrowUpRight size={15} />
                  </span>
                </div>

                {/* Title & Short Desc */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed flex-1 mb-5">
                  {project.summary}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((t) => (
                    <span key={t} className="text-[11px] font-semibold bg-white/80 dark:bg-black/40 border border-gray-200 dark:border-gray-700 px-2.5 py-1 rounded-full text-gray-700 dark:text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200/60 dark:border-white/5" onClick={(e) => e.stopPropagation()}>
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/80 text-gray-700 dark:text-gray-200 hover:border-blue-500 transition-colors">
                      <GithubIcon size={13} /> GitHub
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/80 text-gray-700 dark:text-gray-200 hover:border-blue-500 transition-colors">
                      <ExternalLink size={13} /> {project.liveLabel || "Live Preview"}
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CASE STUDY MODAL */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-white/10 shadow-2xl p-6 sm:p-8"
              >
                {/* Modal Header */}
                <div className="flex justify-between items-start gap-4 mb-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-1">
                      Case Study
                    </p>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">
                      {selectedProject.category} • {selectedProject.year}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-full border border-gray-200 dark:border-gray-700 text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    aria-label="Close modal"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Image Carousel */}
                <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-gray-100 dark:bg-black/60 mb-3">
                  <Image
                    src={selectedProject.images[activeImgIndex]}
                    alt={selectedProject.title}
                    fill
                    className="object-contain"
                  />
                  {selectedProject.images.length > 1 && (
                    <>
                      <button
                        onClick={() => setActiveImgIndex((prev) => (prev === 0 ? selectedProject.images.length - 1 : prev - 1))}
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        onClick={() => setActiveImgIndex((prev) => (prev === selectedProject.images.length - 1 ? 0 : prev + 1))}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                      >
                        <ChevronRight size={18} />
                      </button>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-black/60 text-white">
                        {activeImgIndex + 1} / {selectedProject.images.length}
                      </span>
                    </>
                  )}
                </div>

                {/* Thumbnails */}
                {selectedProject.images.length > 1 && (
                  <div className="flex gap-2 mb-5">
                    {selectedProject.images.map((img, i) => (
                      <button
                        key={img}
                        onClick={() => setActiveImgIndex(i)}
                        className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                          i === activeImgIndex ? "border-blue-600 dark:border-cyan-400" : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image src={img} alt="thumbnail" fill className="object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Summary Callout */}
                <p className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-white/5 border border-gray-200/70 dark:border-white/10 rounded-2xl p-4 mb-4">
                  {selectedProject.summary}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((t) => (
                    <span key={t} className="text-xs font-semibold bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-cyan-300 border border-blue-200/60 dark:border-blue-800/40 px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>

                {/* 2x2 Grid: Overview, Challenge, Approach, Results */}
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-white/[0.03]">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">Overview</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{selectedProject.overview}</p>
                  </div>
                  <div className="p-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-white/[0.03]">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">Challenge</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{selectedProject.challenge}</p>
                  </div>
                  <div className="p-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-white/[0.03]">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">Approach</h4>
                    <ul className="space-y-1.5 text-sm text-gray-600 dark:text-gray-300 list-disc pl-4">
                      {selectedProject.approach.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div className="p-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-white/[0.03]">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">Results</h4>
                    <ul className="space-y-1.5 text-sm text-gray-600 dark:text-gray-300 list-disc pl-4">
                      {selectedProject.results.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="flex flex-wrap gap-3">
                  {selectedProject.githubUrl && (
                    <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors">
                      <GithubIcon size={14} /> GitHub
                    </a>
                  )}
                  {selectedProject.liveUrl && (
                    <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                      <ExternalLink size={14} /> {selectedProject.liveLabel || "Live Preview"}
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    Back to projects
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CONTACT SECTION EMAIL & LIVE GUESTBOOK */}
        <motion.section 
          id="contact" 
          className="py-24 scroll-mt-16" 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, amount: 0.1 }} 
          variants={fadeInUp}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
              Let&apos;s Work Together
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Have a question, an opportunity, or just want to leave a friendly note? Drop a message or sign the guestbook below!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            
            {/* KOLOM 1: FORMULIR KIRIM EMAIL */}
            <div className="backdrop-blur-md bg-white/70 dark:bg-gray-900/60 border border-gray-200/50 dark:border-white/10 p-8 rounded-3xl shadow-xl shadow-blue-500/5 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
                  <Mail className="text-blue-600 dark:text-cyan-400" size={22} />
                  Send a Direct Message
                </h3>
                <form ref={form} onSubmit={sendEmail} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">Your name</label>
                    <input type="text" name="user_name" required placeholder="Name" className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-blue-500 text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">Email</label>
                    <input type="email" name="user_email" required placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-blue-500 text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">Subject</label>
                    <input type="text" name="subject" required placeholder="Opportunity / collaboration" className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-blue-500 text-sm" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">Message</label>
                    <textarea name="message" rows={4} required placeholder="Tell me about the opportunity..." className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-blue-500 text-sm resize-none" />
                  </div>
                  <motion.button type="submit" disabled={isEmailSending} whileHover={{ scale: 1.01, y: -2 }} whileTap={{ scale: 0.98 }} className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-cyan-500/30 flex items-center justify-center gap-2 cursor-pointer mt-2 disabled:opacity-70">
                    {isEmailSending ? "Sending..." : "Send Message"} 
                    {!isEmailSending && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>}
                  </motion.button>
                </form>
              </div>
            </div>

            {/* KOLOM 2: LIVE GUESTBOOK / COMMENTS */}
            <div className="backdrop-blur-md bg-white/70 dark:bg-gray-900/60 border border-gray-200/50 dark:border-white/10 p-8 rounded-3xl shadow-xl shadow-purple-500/5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6 border-b border-gray-200 dark:border-gray-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-purple-500/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 rounded-xl">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      Guestbook <span className="text-purple-600 dark:text-purple-400 text-base font-semibold">({comments.length})</span>
                    </h3>
                  </div>
                </div>

                <form onSubmit={handlePostComment} className="space-y-4 mb-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">Name</label>
                    <input 
                      type="text" 
                      required 
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Enter your name" 
                      className="w-full px-4 py-3 rounded-xl bg-white/60 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400">Message</label>
                    <textarea 
                      rows={3} 
                      required 
                      maxLength={500}
                      value={guestMessage}
                      onChange={(e) => setGuestMessage(e.target.value)}
                      placeholder="Write your message here..." 
                      className="w-full px-4 py-3 rounded-xl bg-white/60 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all text-sm resize-none"
                    />
                  </div>

                  <motion.button 
                    type="submit" 
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.01, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-purple-500/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {isSubmitting ? "Posting..." : "Post Comment"}
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                  </motion.button>
                </form>

                <div className="space-y-3 max-h-[260px] overflow-y-auto pr-2 custom-scrollbar">
                  {comments.length === 0 ? (
                    <p className="text-center text-sm text-gray-500 py-4">Belum ada pesan. Jadilah yang pertama!</p>
                  ) : (
                    comments.map((comment, index) => (
                      <motion.div 
                        key={comment.id} 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3 rounded-xl bg-white/80 dark:bg-gray-800/60 border border-gray-200/80 dark:border-gray-700 shadow-sm relative overflow-hidden"
                      >

                        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500 to-indigo-500"></div>
                        
                        <div className="flex items-center justify-between mb-1.5 pl-2">
                          <div className="flex items-center gap-2.5">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center text-white text-[10px] font-bold justify-center uppercase shadow-sm">
                              {comment.name.charAt(0)}
                            </div>
                            <span className="text-xs font-bold text-gray-900 dark:text-white">
                              {comment.name}
                            </span>
                          </div>
                          <span className="text-[9px] uppercase font-semibold text-gray-500">
                            {new Date(comment.created_at).toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                        <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed pl-[38px]">
                          {comment.message}
                        </p>
                      </motion.div>
                    ))
                  )}
                </div>

              </div>
            </div>

          </div>
        </motion.section>
      </main>

      <footer className="border-t border-gray-200/50 dark:border-white/10 py-10 text-center relative z-10 backdrop-blur-sm bg-white/30 dark:bg-black/30">
        <div className="flex justify-center items-center gap-6 mb-6">
          <a href="https://github.com/nabilaekasd" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors hover:scale-110 active:scale-90 p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm">
            <GithubIcon size={24} />
          </a>
          <a href="https://linkedin.com/in/nabilaekasd" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors hover:scale-110 active:scale-90 p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm">
            <LinkedinIcon size={24} />
          </a>
          <a href="mailto:email-nabilaekasd@gmail.com" className="text-gray-500 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors hover:scale-110 active:scale-90 p-3 bg-white dark:bg-gray-800 rounded-full shadow-sm">
            <Mail size={24} />
          </a>
        </div>
        <p suppressHydrationWarning className="text-sm font-medium text-gray-500 dark:text-gray-400 tracking-wide">
          © {year} nabilaekasd. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}