import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiAdobepremierepro,
  SiAdobeaftereffects,
  SiAdobephotoshop,
  SiDavinciresolve,
  SiCanva,
} from "react-icons/si";
import { FaVideo, FaEnvelope, FaLinkedin, FaPhone, FaWhatsapp } from "react-icons/fa";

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

const tools = [
  { name: "Premiere Pro", icon: <SiAdobepremierepro size={28} /> },
  { name: "After Effects", icon: <SiAdobeaftereffects size={28} /> },
  { name: "Photoshop", icon: <SiAdobephotoshop size={28} /> },
  { name: "DaVinci Resolve", icon: <SiDavinciresolve size={28} /> },
  { name: "Canva", icon: <SiCanva size={28} /> },
  { name: "CapCut", icon: <FaVideo size={28} /> },
];

export default function App() {
  const [current, setCurrent] = useState(0);

  // Health Care Slider autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % healthcarePosters.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const nextPoster = () =>
    setCurrent((prev) => (prev + 1) % healthcarePosters.length);
  const prevPoster = () =>
    setCurrent((prev) => (prev - 1 + healthcarePosters.length) % healthcarePosters.length);

  return (
    <motion.div className="min-h-screen antialiased bg-gradient-to-b from-gray-900 via-slate-900 to-black text-slate-100">
      {/* Header */}
      <motion.header
        className="flex items-center justify-between max-w-6xl px-6 py-6 mx-auto"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="text-xl font-semibold tracking-tight md:text-2xl"
          whileHover={{ scale: 1.1, color: "#fbbf24" }}
        >
          Bharath Krishna S
        </motion.h1>
        <nav className="space-x-4 text-sm opacity-90">
          {["Home", "Portfolio", "Tools", "Contact"].map((item, idx) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:underline"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
              whileHover={{ scale: 1.1, color: "#fbbf24" }}
            >
              {item}
            </motion.a>
          ))}
        </nav>
      </motion.header>

      <motion.main
        className="max-w-6xl px-6 pb-20 mx-auto"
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
              className="flex gap-3"
            >
              <a
                href="#healthcare"
                className="inline-flex items-center gap-2 px-4 py-2 text-black bg-amber-400 rounded-2xl hover:scale-105"
              >
                View Portfolio
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2 border rounded-2xl hover:bg-slate-800"
              >
                Contact
              </a>
            </motion.div>
          </motion.div>

          {/* Showcase Video */}
          <div className="w-full">
            <div className="p-6 shadow-2xl bg-gradient-to-br from-slate-800 to-slate-700 rounded-3xl">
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
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6">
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

        {/* Health Care Slider */}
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

        {/* Other Designs Slider */}
        <section id="other" className="py-12">
          <h3 className="mb-6 text-2xl font-semibold text-center">Other Designs</h3>
          <div className="relative overflow-hidden">
            <motion.div
              className="flex gap-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: otherPosters.length * 3, ease: "linear" }}
            >
              {otherPosters.concat(otherPosters).map((poster, idx) => (
                <div key={idx} className="flex-shrink-0 w-auto">
                  <img
                    src={poster.src}
                    alt={poster.title}
                    className="object-contain rounded-lg h-60"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="p-6 mt-12 bg-slate-900/40 rounded-2xl">
          <motion.div
            className="flex flex-col items-center gap-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-2xl font-semibold">Get in Touch</h4>
            <p className="max-w-md text-slate-300">
              I'm open to freelance projects, collaborations, and commissions. Connect with me through email, LinkedIn, phone, or WhatsApp.
            </p>
            <div className="flex flex-col gap-4 mt-4 md:flex-row">
              <a
                href="mailto:bharath290520@gmail.com"
                className="flex items-center gap-2 px-4 py-2 transition rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-black"
              >
                <FaEnvelope size={20} /> Email
              </a>
              <a
                href="https://www.linkedin.com/in/bharath-krishna-s-ba29752b4"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 transition rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-black"
              >
                <FaLinkedin size={20} /> LinkedIn
              </a>
              <a
                href="tel:+919080226656"
                className="flex items-center gap-2 px-4 py-2 transition rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-black"
              >
                <FaPhone size={20} /> Phone
              </a>
              <a
                href="https://wa.me/919080226656"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 transition rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-black"
              >
                <FaWhatsapp size={20} /> WhatsApp
              </a>
            </div>
          </motion.div>
        </section>
      </motion.main>

      <motion.footer
        className="py-6 text-xs text-center text-slate-500"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        © 2025 Bharath Krishna S — All rights reserved
      </motion.footer>
    </motion.div>
  );
}
