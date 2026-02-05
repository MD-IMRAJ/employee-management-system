import React from "react";
import { motion } from "framer-motion";
import { Target, Eye, Heart } from "lucide-react";

const aboutData = [
  {
    id: 1,
    title: "Our Mission",
    desc: "To deliver innovative software solutions that help businesses grow and users enjoy seamless experiences.",
    icon: <Target className="w-10 h-10 text-blue-600 mb-3" />,
  },
  {
    id: 2,
    title: "Our Vision",
    desc: "To become a trusted global brand in the field of software development and digital transformation.",
    icon: <Eye className="w-10 h-10 text-blue-600 mb-3" />,
  },
  {
    id: 3,
    title: "Our Values",
    desc: "We believe in integrity, innovation, and teamwork — the foundation of every successful project we build.",
    icon: <Heart className="w-10 h-10 text-blue-600 mb-3" />,
  },
];

const About = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white" id="about">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-6"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Us
        </motion.h2>

        {/* Subtext */}
        <motion.p
          className="text-gray-700 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Welcome to{" "}
          <span className="font-semibold text-blue-600">MyBrand</span> — we are
          passionate about creating modern, user-friendly, and responsive web
          applications. Our goal is to make technology simple, efficient, and
          accessible for everyone.
        </motion.p>

        {/* Cards */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {aboutData.map((item, index) => (
            <motion.div
              key={item.id}
              className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              {item.icon}
              <h3 className="text-xl font-semibold text-blue-700 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-base">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
