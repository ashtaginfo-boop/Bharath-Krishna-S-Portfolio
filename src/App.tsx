import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiAdobepremierepro,
  SiAdobeaftereffects,
  SiAdobephotoshop,
  SiAdobeillustrator, // ✅ Added Illustrator
  SiDavinciresolve,
  SiCanva,
} from "react-icons/si";
import { FaVideo, FaEnvelope, FaLinkedin, FaPhone, FaWhatsapp } from "react-icons/fa";
import { HiDotsVertical } from "react-icons/hi";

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

const healthcarePosters = posters.slice(0, 9);
const otherPosters = posters.slice(9);

// ✅ Updated Tools List
const tools = [
  { name: "Premiere Pro", icon: <SiAdobepremierepro size={28} /> },
  { name: "After Effects", icon: <SiAdobeaftereffects size={28} /> },
  { name: "Photoshop", icon: <SiAdobephotoshop size={28} /> },
  { name: "Illustrator", icon: <SiAdobeillustrator size={28} /> }, // ✅ Illustrator Added
  { name: "DaVinci Resolve", icon: <SiDavinciresolve size={28} /> },
  { name: "Canva", icon: <SiCanva size={28} /> },
  { name: "CapCut", icon: <FaVideo size={28} /> },
];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % healthcarePosters.length);
    }, 3000);
    return () => clearInterval(interval);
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
      { threshold: 0.6 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  const nextPoster = () =>
    setCurrent((prev) => (prev + 1) % healthcarePosters.length);
  const prevPoster = () =>
    setCurrent((prev) => (prev - 1 + healthcarePosters.length) % healthcarePosters.length);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = ["Home", "Posters", "Other", "Logo Designs", "Services", "About", "Tools", "Contact"];
  const idMap: Record<string, string> = {
    home: "home",
    posters: "healthcare",
    other: "other",
    "logo designs": "logos",
    services: "services",
    about: "about",
    tools: "tools",
    contact: "contact",
  };

  return (
    <motion.div className="min-h-screen antialiased bg-gradient-to-b from-gray-900 via-slate-900 to-black text-slate-100">
      {/* Header */}
      <motion.header
        className="sticky top-0 z-50 flex flex-wrap items-center justify-between max-w-6xl px-4 py-6 mx-auto bg-transparent"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="text-xl font-semibold tracking-tight md:text-2xl whitespace-nowrap"
          whileHover={{ scale: 1.1, color: "#fbbf24" }}
        >
          Bharath Krishna S
        </motion.h1>

        {/* Navbar */}
        <nav className="flex items-center gap-4 mt-2 text-sm sm:mt-0 opacity-90">
          {/* Desktop menu */}
          <div className="hidden gap-4 sm:flex">
            {navItems.map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`hover:underline transition-all ${
                  activeSection === item.toLowerCase()
                    ? "text-amber-400 scale-110 font-semibold"
                    : "text-slate-100"
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(idMap[item.toLowerCase()]);
                }}
              >
                {item}
              </motion.a>
            ))}
          </div>

          {/* Mobile 3-dot menu */}
          <div className="relative sm:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 text-xl">
              <HiDotsVertical />
            </button>

            {menuOpen && (
              <div className="absolute right-0 z-50 flex flex-col w-40 gap-2 p-4 rounded-lg bg-slate-800">
                {navItems.map((item) => (
                  <button
                    key={item}
                    className="text-left text-slate-100 hover:text-amber-400"
                    onClick={() => {
                      scrollToSection(idMap[item.toLowerCase()]);
                      setMenuOpen(false);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>
      </motion.header>

      <motion.main
        className="max-w-6xl px-4 pb-20 mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Home Section */}
        <section id="home" className="grid items-center grid-cols-1 gap-8 py-12 md:grid-cols-2">
          <motion.div
            className="space-y-6"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.2 } },
            }}
          >
            <motion.p
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
              className="text-sm uppercase text-amber-400"
            >
              Motion • Video • Design
            </motion.p>
            <motion.h2
              variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              className="text-3xl font-bold leading-tight md:text-4xl"
            >
              Hi, I'm Bharath Krishna S — motion editor & visual designer.
            </motion.h2>
            <motion.p
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
              className="max-w-xl text-slate-300"
            >
              I’m a passionate graphic designer specializing in creating visually compelling posters, motion graphics, and digital content.
            </motion.p>
            <motion.div
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
              className="flex flex-wrap gap-3"
            >
              <button
                onClick={() => scrollToSection("healthcare")}
                className="inline-flex items-center gap-2 px-4 py-2 text-black bg-amber-400 rounded-2xl hover:scale-105"
              >
                View My Works
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 px-4 py-2 border rounded-2xl hover:bg-slate-800"
              >
                Contact
              </button>
            </motion.div>
          </motion.div>

          <div className="w-full">
            <div className="p-4 shadow-2xl bg-gradient-to-br from-slate-800 to-slate-700 rounded-3xl">
              <div className="relative flex items-center justify-center h-64 overflow-hidden md:h-80 rounded-xl">
                <video
                  src="/images/showcase.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="object-cover w-full h-full rounded-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Tools Section */}
        <section id="tools" className="py-12">
          <h3 className="mb-6 text-2xl font-semibold">Tools I Use</h3>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-7">
            {tools.map((tool) => (
              <motion.div
                key={tool.name}
                className="flex flex-col items-center p-4 transition cursor-pointer bg-slate-800 rounded-xl"
                whileHover={{ scale: 1.15, rotate: 5, backgroundColor: "#fbbf24" }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div className="text-amber-300">{tool.icon}</div>
                <p className="mt-2 text-sm text-center">{tool.name}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ✅ Health Care Poster Slider */}
        <section id="healthcare" className="py-12">
          <h3 className="mb-6 text-2xl font-semibold text-center">Health Care Posters</h3>
          <div className="relative w-full h-[60vh] sm:h-[70vh] md:h-[80vh] flex justify-center items-center overflow-hidden">
            <AnimatePresence>
              {healthcarePosters.map((poster, idx) =>
                idx === current && (
                  <motion.img
                    key={poster.id}
                    src={poster.src}
                    alt={poster.title}
                    className="absolute w-auto max-w-[70%] md:max-w-[50%] rounded-2xl shadow-2xl cursor-pointer hover:scale-105"
                    initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.8, rotate: 2 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    whileHover={{ scale: 1.05, rotate: 1 }}
                  />
                )
              )}
            </AnimatePresence>
            <button
              onClick={prevPoster}
              className="absolute p-2 text-white transition -translate-y-1/2 rounded-full top-1/2 left-2 bg-black/30 hover:bg-black/50"
            >
              ‹
            </button>
            <button
              onClick={nextPoster}
              className="absolute p-2 text-white transition -translate-y-1/2 rounded-full top-1/2 right-2 bg-black/30 hover:bg-black/50"
            >
              ›
            </button>
            <div className="absolute flex gap-2 bottom-4">
              {healthcarePosters.map((_, idx) => (
                <span
                  key={idx}
                  className={`w-3 h-3 rounded-full transition cursor-pointer ${
                    idx === current ? "bg-amber-400" : "bg-slate-600"
                  }`}
                  onClick={() => setCurrent(idx)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ✅ Other Designs */}
        <section id="other" className="py-12">
          <h3 className="mb-6 text-2xl font-semibold text-center">Other Designs</h3>
          <div className="relative w-full overflow-hidden">
            <motion.div
              className="flex gap-4 w-max"
              animate={{ x: ["0%", "-100%"] }}
              transition={{
                repeat: Infinity,
                duration: otherPosters.length * 4,
                ease: "linear",
              }}
            >
              {otherPosters.concat(otherPosters).map((poster, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 min-w-[220px] sm:min-w-[260px] md:min-w-[300px] flex justify-center"
                >
                  <img
                    src={poster.src}
                    alt={poster.title}
                    className="object-contain h-48 transition-transform duration-300 shadow-lg rounded-xl sm:h-56 md:h-64 hover:scale-105"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ✅ Logo Designs Section */}
<section id="logos" className="py-12">
  <h3 className="mb-6 text-2xl font-semibold text-center">Logo Designs</h3>
  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 justify-items-center">
    {[
      { src: "/images/logo1.png", alt: "Logo 1" },
      { src: "/images/logo2.png", alt: "Logo 2" },
    ].map((logo, idx) => (
      <motion.div
        key={idx}
        className="p-4 rounded-full shadow-lg cursor-pointer bg-slate-800"
        whileHover={{ scale: 1.1, rotate: 2, boxShadow: "0 0 20px #fbbf24" }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <img
          src={logo.src}
          alt={logo.alt}
          className="object-contain w-40 h-40 rounded-full md:w-48 md:h-48"
        />
      </motion.div>
    ))}
  </div>
</section>

        {/* ✅ Services */}
<section id="services" className="max-w-6xl px-4 py-12 mx-auto bg-slate-900/20 rounded-2xl">
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="mb-8 text-center"
  >
    <h3 className="text-2xl font-semibold">Services I Offer</h3>
    <p className="max-w-xl mx-auto mt-2 text-slate-300">
      I provide a range of services to bring your ideas to life with professional visual content.
    </p>
  </motion.div>

  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
    {[
      {
        title: "Motion Graphics",
        desc: "Create dynamic animations for videos, ads, and social media.",
        icon: <FaVideo size={28} />,
      },
      {
        title: "Poster Design",
        desc: "Design visually striking posters for events, campaigns, and promotions.",
        icon: <SiAdobephotoshop size={28} />,
      },
      {
        title: "Video Editing",
        desc: "Edit and enhance videos for projects, ads, and YouTube content.",
        icon: <SiAdobepremierepro size={28} />,
      },
      {
        title: "Social Media Content",
        desc: "Craft engaging content optimized for Instagram, Facebook, and YouTube.",
        icon: <SiCanva size={28} />,
      },
      {
        title: "Logo Designs",  // ✅ New Service
        desc: "Create unique and memorable logos for brands, businesses, and projects.",
        icon: <SiAdobeillustrator size={28} />, // Illustrator icon
      },
    ].map((service) => (
      <motion.div
        key={service.title}
        className="flex flex-col items-center p-6 transition cursor-pointer bg-slate-800 rounded-xl hover:bg-amber-400 hover:text-black"
        whileHover={{ scale: 1.05 }}
      >
        <div className="mb-4 text-amber-300">{service.icon}</div>
        <h4 className="text-lg font-semibold">{service.title}</h4>
        <p className="mt-2 text-center text-slate-200">{service.desc}</p>
      </motion.div>
    ))}
  </div>
</section>


        {/* ✅ About */}
        <section id="about" className="max-w-6xl px-4 py-12 mx-auto">
          <motion.div
            className="grid items-center grid-cols-1 gap-8 p-6 md:grid-cols-2 bg-slate-800/20 rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Profile PNG */}
            <div className="flex justify-center order-last md:justify-start md:order-first">
              <motion.div
                className="p-1 rounded-full"
                animate={{
                  borderColor: ["#fbbf24", "#38bdf8", "#f472b6", "#fbbf24"],
                }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "loop" }}
                style={{ borderWidth: "4px", borderStyle: "solid" }}
              >
                <img
                  src="/images/profile.png"
                  alt="Bharath Krishna S"
                  className="w-40 h-40 rounded-full shadow-2xl md:w-56 md:h-56 lg:w-72 lg:h-72"
                />
              </motion.div>
            </div>

            {/* About Text */}
            <div className="flex flex-col justify-center order-first space-y-4 text-center md:order-last md:text-left">
              <h3 className="text-3xl font-bold text-amber-400">About Me</h3>
              <p className="leading-relaxed text-slate-300">
                I’m a creative designer and video editor who loves combining visuals with storytelling. I specialize in graphic design, motion editing, and promotional content that speaks directly to the audience.
              </p>
              <p className="text-slate-400">
                Always learning and experimenting with new tools, I aim to create designs that inspire and communicate clearly.
              </p>
            </div>
          </motion.div>
        </section>

        {/* ✅ Contact */}
        <section id="contact" className="py-12 text-center">
          <h3 className="mb-6 text-2xl font-semibold">Contact Me</h3>
          <div className="flex flex-wrap justify-center gap-6 text-2xl">
            <motion.a
              href="mailto:bharathkrishnas@gmail.com"
              className="text-amber-400 hover:scale-110"
              whileHover={{ scale: 1.2 }}
            >
              <FaEnvelope />
            </motion.a>
            <motion.a
              href="tel:+919876543210"
              className="text-amber-400 hover:scale-110"
              whileHover={{ scale: 1.2 }}
            >
              <FaPhone />
            </motion.a>
            <motion.a
              href="https://wa.me/919876543210"
              className="text-amber-400 hover:scale-110"
              whileHover={{ scale: 1.2 }}
            >
              <FaWhatsapp />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/bharathkrishnas"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:scale-110"
              whileHover={{ scale: 1.2 }}
            >
              <FaLinkedin />
            </motion.a>
          </div>
        </section>
      </motion.main>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-500">
        © {new Date().getFullYear()} Bharath Krishna S — All Rights Reserved.
      </footer>
    </motion.div>
  );
}
