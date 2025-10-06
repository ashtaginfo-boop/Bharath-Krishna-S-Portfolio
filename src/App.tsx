import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import {
  SiAdobepremierepro,
  SiAdobeaftereffects,
  SiAdobephotoshop,
  SiDavinciresolve,
  SiCanva,
  SiAdobeillustrator,
} from "react-icons/si";
import { FaVideo, FaEnvelope, FaLinkedin, FaPhone, FaWhatsapp, FaPalette } from "react-icons/fa";

const posters = [
  { id: 1, title: "LOVE YOUR EYES", src: "/images/1.png" },
  { id: 2, title: "EARLY DETECTION SAVES LIVES", src: "/images/2.png" },
  { id: 3, title: "A SIGN OF WEAKNESS", src: "/images/3.png" },
  { id: 4, title: "EARLY DETECTION SAVES LIVES", src: "/images/4.png" },
  { id: 5, title: "Diwali", src: "/images/5.png" },
  { id: 6, title: "UNACCEPTABLE WORLD", src: "/images/6.png" },
  { id: 7, title: "One Day, One Focus", src: "/images/7.png" },
  { id: 8, title: "Minute Safety", src: "/images/8.png" },
  { id: 9, title: "Restaurant Psoriatic Disease", src: "/images/9.png" },
  { id: 10, title: "School App Launch", src: "/images/10.png" },
  { id: 11, title: "World Wetlands Day", src: "/images/11.png" },
  { id: 12, title: "Glow Like Never Before", src: "/images/12.png" },
  { id: 13, title: "Product Design", src: "/images/13.png" },
  { id: 14, title: "School Admission", src: "/images/14.png" },
  { id: 15, title: "Guest Lecture", src: "/images/15.png" },
];

const logos = [
  { id: 1, title: "Designs Startup ", src: "/images/logo1.png.jpg" },
  { id: 2, title: "Tech Startup ", src: "/images/logo2.png.jpg" },
];

const healthcarePosters = posters.slice(0, 9);
const otherPosters = posters.slice(9);

const tools = [
  { name: "Illustrator", Icon: SiAdobeillustrator, color: "from-orange-500 to-orange-600" },
  { name: "Premiere Pro", Icon: SiAdobepremierepro, color: "from-blue-500 to-blue-600" },
  { name: "After Effects", Icon: SiAdobeaftereffects, color: "from-purple-500 to-purple-600" },
  { name: "Photoshop", Icon: SiAdobephotoshop, color: "from-cyan-500 to-cyan-600" },
  { name: "DaVinci Resolve", Icon: SiDavinciresolve, color: "from-red-500 to-red-600" },
  { name: "Canva", Icon: SiCanva, color: "from-teal-500 to-teal-600" },
  { name: "CapCut", Icon: FaVideo, color: "from-pink-500 to-pink-600" },
];

export { posters, logos, healthcarePosters, otherPosters, tools };

export default function App() {
  const [current, setCurrent] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % healthcarePosters.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  const nextPoster = () =>
    setCurrent((prev) => (prev + 1) % healthcarePosters.length);
  const prevPoster = () =>
    setCurrent(
      (prev) => (prev - 1 + healthcarePosters.length) % healthcarePosters.length
    );

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Tools", id: "tools" },
    { label: "Healthcare", id: "healthcare" },
    { label: "Designs", id: "other" },
    { label: "Logos", id: "logos" },
    { label: "Services", id: "services" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div className="min-h-screen antialiased bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* Header */}
      <motion.header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-slate-900/95 backdrop-blur-lg shadow-lg shadow-slate-900/50"
            : "bg-transparent"
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center justify-between px-4 py-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <motion.h1
            className="text-xl font-bold tracking-tight text-transparent sm:text-2xl bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            Bharath Krishna S
          </motion.h1>

          <nav className="items-center hidden gap-4 lg:flex xl:gap-8">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? "text-amber-400"
                    : "text-slate-300 hover:text-white"
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-500"
                    layoutId="activeSection"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 transition-colors rounded-lg lg:hidden hover:bg-slate-800"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t lg:hidden bg-slate-900/98 backdrop-blur-lg border-slate-800"
            >
              <div className="flex flex-col gap-2 p-4 sm:p-6">
                {navItems.map((item) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left py-3 px-4 rounded-lg transition-all ${
                      activeSection === item.id
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white"
                        : "text-slate-300 hover:bg-slate-800"
                    }`}
                    whileTap={{ scale: 0.98 }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main className="px-4 pb-20 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        {/* Hero Section */}
        <section id="home" className="flex items-center min-h-screen py-12 sm:py-20">
          <div className="grid items-center w-full grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            <motion.div
              className="space-y-6 sm:space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm border rounded-full bg-slate-800/50 border-amber-500/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                
                <span className="font-medium text-amber-400">
                  Motion • Video • Design • Logo
                </span>
              </motion.div>

              <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                Hi, I'm{" "}
                <span className="text-transparent bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 bg-clip-text">
                  Bharath Krishna S
                </span>
              </h2>

              <p className="text-base leading-relaxed sm:text-lg lg:text-xl text-slate-400">
                Motion editor & visual designer crafting visually compelling
                posters, motion graphics, and digital content that tell stories
                and capture attention.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <motion.button
                  onClick={() => scrollToSection("healthcare")}
                  className="px-6 py-3 text-sm font-semibold text-white transition-all sm:px-8 sm:py-4 sm:text-base bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl hover:shadow-lg hover:shadow-amber-500/50"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View My Works
                </motion.button>
                <motion.button
                  onClick={() => scrollToSection("contact")}
                  className="px-6 py-3 text-sm font-semibold text-white transition-all border sm:px-8 sm:py-4 sm:text-base bg-slate-800 border-slate-700 rounded-xl hover:bg-slate-700"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact Me
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              className="relative mt-8 lg:mt-0"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="relative overflow-hidden border shadow-2xl rounded-2xl sm:rounded-3xl shadow-amber-500/20 border-slate-800">
                <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900">
                  <video
                    src="/images/showcase.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-900/80 to-transparent" />
              </div>
              <div className="absolute w-48 h-48 rounded-full -bottom-6 -right-6 sm:w-72 sm:h-72 bg-amber-500/20 blur-3xl -z-10" />
              <div className="absolute w-48 h-48 rounded-full -top-6 -left-6 sm:w-72 sm:h-72 bg-orange-500/20 blur-3xl -z-10" />
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-12 sm:py-20">
          <motion.div
            className="grid items-center grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center lg:justify-start">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 blur-2xl opacity-30 animate-pulse" />
                <div className="relative w-48 h-48 overflow-hidden border-4 rounded-full shadow-2xl sm:w-64 sm:h-64 md:w-80 md:h-80 border-slate-800">
                  <img
                    src="/images/profile.png"
                    alt="Bharath Krishna S"
                    className="object-cover w-full h-full"
                  />
                </div>
              </motion.div>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <div>
                <h3 className="mb-2 text-3xl font-bold sm:text-4xl">About Me</h3>
                <div className="w-16 h-1 rounded-full sm:w-20 bg-gradient-to-r from-amber-400 to-orange-500" />
              </div>

              <p className="text-base leading-relaxed sm:text-lg text-slate-300">
                I am a motion editor & visual designer specializing in creating
                visually compelling posters, motion graphics, and digital
                content. My passion lies in transforming ideas into engaging
                visuals that tell a story and capture attention.
              </p>

              <p className="text-base leading-relaxed sm:text-lg text-slate-300">
                With expertise in Adobe Creative Suite and various design tools,
                I bring precision, creativity, and professionalism to every
                project I take on.
              </p>

              <motion.button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white transition-all sm:px-8 sm:py-4 sm:text-base bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl hover:shadow-lg hover:shadow-amber-500/50"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                Get in Touch
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
            </div>
          </motion.div>
        </section>

        {/* Tools Section */}
        <section id="tools" className="py-12 sm:py-20">
          <motion.div
            className="mb-8 text-center sm:mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-3 text-3xl font-bold sm:mb-4 sm:text-4xl">Tools I Master</h3>
            <p className="text-base sm:text-lg text-slate-400">
              Professional software I use to bring ideas to life
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="relative p-4 transition-all duration-300 border sm:p-6 bg-slate-800/50 backdrop-blur-sm border-slate-700 rounded-2xl hover:border-amber-500/50">
                  <div
                    className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 bg-gradient-to-br ${tool.color} rounded-xl flex items-center justify-center shadow-lg`}
                  >
                    <tool.Icon className="w-6 h-6 text-white sm:w-8 sm:h-8" />
                  </div>
                  <p className="text-xs font-medium text-center transition-colors sm:text-sm text-slate-300 group-hover:text-white">
                    {tool.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Healthcare Posters Section */}
        <section id="healthcare" className="py-12 sm:py-20">
          <motion.div
            className="mb-8 text-center sm:mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-3 text-3xl font-bold sm:mb-4 sm:text-4xl">Healthcare Posters</h3>
            <p className="text-base sm:text-lg text-slate-400">
              Impactful designs for health awareness campaigns
            </p>
          </motion.div>

          <div className="relative h-[400px] sm:h-[500px] md:h-[600px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {healthcarePosters.map(
                (poster, idx) =>
                  idx === current && (
                    <motion.div
                      key={poster.id}
                      className="absolute px-4 sm:px-0"
                      initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      exit={{ opacity: 0, scale: 0.8, rotateY: 20 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    >
                      <div className="relative cursor-pointer group">
                        <img
                          src={poster.src}
                          alt={poster.title}
                          className="w-full max-w-xs border shadow-2xl sm:max-w-md rounded-2xl border-slate-800"
                        />
                        <div className="absolute inset-0 flex items-end p-4 transition-opacity duration-300 opacity-0 sm:p-6 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent group-hover:opacity-100 rounded-2xl">
                          <h4 className="text-base font-bold text-white sm:text-xl">
                            {poster.title}
                          </h4>
                        </div>
                      </div>
                    </motion.div>
                  )
              )}
            </AnimatePresence>

            <motion.button
              onClick={prevPoster}
              className="absolute z-10 p-2 transition-all -translate-y-1/2 border rounded-full sm:p-3 left-2 sm:left-4 top-1/2 bg-slate-800/80 backdrop-blur-sm border-slate-700 hover:bg-amber-500 hover:border-amber-500"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.button>

            <motion.button
              onClick={nextPoster}
              className="absolute z-10 p-2 transition-all -translate-y-1/2 border rounded-full sm:p-3 right-2 sm:right-4 top-1/2 bg-slate-800/80 backdrop-blur-sm border-slate-700 hover:bg-amber-500 hover:border-amber-500"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.button>

            <div className="absolute flex gap-1.5 sm:gap-2 -translate-x-1/2 bottom-4 sm:bottom-8 left-1/2">
              {healthcarePosters.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all ${
                    idx === current
                      ? "bg-amber-500 w-6 sm:w-8"
                      : "bg-slate-600 hover:bg-slate-500"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Other Designs Section */}
        <section id="other" className="py-12 overflow-hidden sm:py-20">
          <motion.div
            className="mb-8 text-center sm:mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-3 text-3xl font-bold sm:mb-4 sm:text-4xl">Other Designs</h3>
            <p className="text-base sm:text-lg text-slate-400">
              Diverse creative work across various projects
            </p>
          </motion.div>

          <div className="relative">
            <motion.div
              className="flex gap-4 sm:gap-6"
              animate={{
                x: [0, -1800],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear",
                },
              }}
            >
              {[...otherPosters, ...otherPosters, ...otherPosters].map(
                (poster, idx) => (
                  <motion.div
                    key={idx}
                    className="flex-shrink-0 w-64 cursor-pointer sm:w-80 group"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="relative overflow-hidden border shadow-xl rounded-2xl border-slate-800">
                      <img
                        src={poster.src}
                        alt={poster.title}
                        className="object-cover w-full h-80 sm:h-96"
                      />
                      <div className="absolute inset-0 flex items-end p-4 transition-opacity duration-300 opacity-0 sm:p-6 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent group-hover:opacity-100">
                        <h4 className="text-base font-bold text-white sm:text-lg">
                          {poster.title}
                        </h4>
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </motion.div>
            <div className="absolute inset-y-0 left-0 w-16 pointer-events-none sm:w-32 bg-gradient-to-r from-slate-950 to-transparent" />
            <div className="absolute inset-y-0 right-0 w-16 pointer-events-none sm:w-32 bg-gradient-to-l from-slate-950 to-transparent" />
          </div>
        </section>

{/* Logos Section */}
<section id="logos" className="flex flex-col items-center py-12 sm:py-20">
  <motion.div
    className="mb-8 text-center sm:mb-12"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    <h3 className="mb-3 text-3xl font-bold sm:mb-4 sm:text-4xl">Logo Designs</h3>
    <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400">
      Creating memorable brand identities that leave lasting impressions
    </p>
  </motion.div>

  <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
    {logos.map((logo, index) => (
      <motion.div
        key={logo.id}
        className="relative flex flex-col items-center p-4 overflow-hidden transition-all duration-500 border-2 border-transparent rounded-full group"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.15 }}
        whileHover={{ scale: 1.08 }}
      >
        <div className="flex items-center justify-center w-32 h-32 transition-all duration-500 border-2 rounded-full sm:w-36 sm:h-36 md:w-40 md:h-40 border-amber-400 bg-slate-800/70 group-hover:border-amber-500 group-hover:shadow-lg">
          <img
            src={logo.src}
            alt={logo.title}
            className="object-contain w-24 h-24 transition-transform duration-300 rounded-full sm:w-28 sm:h-28 md:w-32 md:h-32 group-hover:scale-110"
          />
        </div>
        <div className="mt-3 text-center">
          <h4 className="text-sm font-bold text-white sm:text-base">{logo.title}</h4>
          <p className="text-xs sm:text-sm text-slate-400">{logo.description}</p>
        </div>
        <div className="absolute inset-0 transition-opacity duration-300 rounded-full opacity-0 pointer-events-none bg-gradient-to-t from-amber-500/20 to-transparent group-hover:opacity-100" />
      </motion.div>
    ))}
  </div>
</section>




        {/* Services Section */}
        <section id="services" className="py-12 sm:py-20">
          <motion.div
            className="mb-8 text-center sm:mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-3 text-3xl font-bold sm:mb-4 sm:text-4xl">Services I Offer</h3>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400">
              Professional services to bring your creative vision to life
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Motion Graphics",
                desc: "Dynamic animations for videos, ads, and social media that engage and captivate audiences.",
                Icon: SiAdobeaftereffects,
                gradient: "from-blue-500 to-cyan-500",
              },
              {
                title: "Poster Design",
                desc: "Visually striking posters for events, campaigns, and promotions that leave an impact.",
                Icon: SiAdobephotoshop,
                gradient: "from-purple-500 to-pink-500",
              },
              {
                title: "Video Editing",
                desc: "Professional video editing for projects, advertisements, and content creation.",
                Icon: SiAdobepremierepro,
                gradient: "from-orange-500 to-red-500",
              },
              {
                title: "Logo Design",
                desc: "Unique brand identities and logos that capture your vision and stand out from the crowd.",
                Icon: SiAdobeillustrator,
                gradient: "from-amber-500 to-yellow-500",
              },
              {
                title: "Social Media Content",
                desc: "Engaging content optimized for Instagram, Facebook, YouTube, and more.",
                Icon: SiCanva,
                gradient: "from-green-500 to-teal-500",
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="h-full p-6 transition-all duration-300 border sm:p-8 bg-slate-800/50 backdrop-blur-sm border-slate-700 rounded-2xl hover:border-amber-500/50">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 mb-4 sm:mb-6 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center shadow-lg`}
                  >
                    <service.Icon className="w-6 h-6 text-white sm:w-7 sm:h-7" />
                  </div>
                  <h4 className="mb-2 text-lg font-bold text-white sm:mb-3 sm:text-xl">
                    {service.title}
                  </h4>
                  <p className="text-sm leading-relaxed sm:text-base text-slate-400">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-12 sm:py-20">
          <motion.div
            className="mb-8 text-center sm:mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-3 text-3xl font-bold sm:mb-4 sm:text-4xl">Let's Connect</h3>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400">
              Ready to start your next project? Reach out and let's create
              something amazing together.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
              {[
                {
                  label: "Email",
                  Icon: FaEnvelope,
                  href: "mailto:bharath290520@gmail.com",
                  text: "bharath290520@gmail.com",
                  gradient: "from-blue-500 to-cyan-500",
                },
                {
                  label: "Phone",
                  Icon: FaPhone,
                  href: "tel:+919080226656",
                  text: "+91 9080226656",
                  gradient: "from-green-500 to-teal-500",
                },
                {
                  label: "WhatsApp",
                  Icon: FaWhatsapp,
                  href: "https://wa.me/919080226656",
                  text: "Chat on WhatsApp",
                  gradient: "from-emerald-500 to-green-500",
                },
                {
                  label: "LinkedIn",
                  Icon: FaLinkedin,
                  href: "https://www.linkedin.com/in/bharath-krishna-s-ba29752b4",
                  text: "Connect on LinkedIn",
                  gradient: "from-blue-600 to-blue-700",
                },
              ].map((contact, index) => (
                <motion.a
                  key={contact.label}
                  href={contact.href}
                  target={contact.href.startsWith("http") ? "_blank" : undefined}
                  rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="relative overflow-hidden group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="relative p-4 transition-all duration-300 border sm:p-6 bg-slate-800/50 backdrop-blur-sm border-slate-700 rounded-2xl hover:border-amber-500/50">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${contact.gradient} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}
                      >
                        <contact.Icon className="w-5 h-5 text-white sm:w-6 sm:h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="mb-1 text-xs sm:text-sm text-slate-400">
                          {contact.label}
                        </p>
                        <p className="text-sm font-semibold text-white truncate transition-colors sm:text-base group-hover:text-amber-400">
                          {contact.text}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t sm:py-8 border-slate-800">
        <div className="px-4 mx-auto text-center sm:px-6 lg:px-8 max-w-7xl text-slate-400">
          <p className="text-sm sm:text-base">
            © {new Date().getFullYear()} Bharath Krishna S. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
