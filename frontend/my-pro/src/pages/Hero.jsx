import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-100 min-h-screen flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 py-20">
      
      {/* Floating Background Elements */}
      <motion.div
        className="absolute top-10 left-10 w-40 h-40 bg-blue-300 rounded-full opacity-20 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-56 h-56 bg-purple-300 rounded-full opacity-20 blur-3xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, type: "spring" }}
        className="max-w-xl z-10 text-center md:text-left"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 leading-tight mb-6">
          <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-transparent bg-clip-text animate-gradient">
            Crafting Digital Magic
          </span>
          <span className="block mt-2">with Modern Web Tech ✨</span>
        </h1>

        <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto md:mx-0">
          Hi, I’m <span className="font-semibold text-blue-600">MD Imraj</span> — a passionate developer building fast, scalable, and user-friendly web experiences with <strong>MERN Stack</strong> and modern UI design.
        </p>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center md:justify-start"
        >
          <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-2xl hover:from-indigo-600 hover:to-blue-600 transition-all">
            Get Started
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </motion.div>

      {/* Right Image */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, type: "spring" }}
        className="relative mt-10 md:mt-0 z-10"
      >
        <motion.img
          src="https://cdn.dribbble.com/users/1162077/screenshots/3848914/programmer.gif"
          alt="Developer illustration"
          className="w-[320px] md:w-[500px] rounded-2xl shadow-2xl border border-white/40 backdrop-blur-lg"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Floating Tag Card */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white/70 backdrop-blur-md border border-white/30 px-5 py-2 rounded-xl shadow-md text-sm font-medium text-gray-700"
        >
          💻 React | Node | MongoDB | Express
        </motion.div> */}
      </motion.div>
    </section>
  );
};

export default Hero;
