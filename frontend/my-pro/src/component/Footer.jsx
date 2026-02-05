import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
    const year = new Date().getFullYear();

    const socialLinks = [
        { icon: <FaGithub />, url: "https://github.com/mdimraj" },
        { icon: <FaLinkedin />, url: "https://linkedin.com/in/mdimraj" },
        { icon: <FaTwitter />, url: "https://twitter.com/mdimraj" },
        { icon: <FaInstagram />, url: "https://instagram.com/mdimraj" },
    ];

    const navLinks = [
        { name: "Home", url: "/" },
        { name: "About", url: "/about" },
        { name: "Projects", url: "/projects" },
        { name: "Contact", url: "/contact" },
    ];

    return (
        <footer className="bg-gradient-to-br from-blue-50 to-blue-100 text-gray-700 py-10 px-6 md:px-16 mt-10 border-t border-gray-200">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                
                {/* Logo + Title */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center md:text-left"
                >
                    <h1 className="text-2xl font-bold text-blue-700">MD IMRAJ</h1>
                    <p className="text-gray-500 text-sm">
                        Building modern web experiences with passion.
                    </p>
                </motion.div>

                {/* Navigation Links */}
                <motion.ul
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-6 text-sm font-medium"
                >
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.url}
                                className="hover:text-blue-600 transition-colors duration-200"
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </motion.ul>

                {/* Social Icons */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex gap-5 text-xl"
                >
                    {socialLinks.map((social, index) => (
                        <motion.a
                            key={index}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.2, rotate: 10 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-gray-600 hover:text-blue-600 transition"
                        >
                            {social.icon}
                        </motion.a>
                    ))}
                </motion.div>
            </div>

            {/* Bottom Text */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8 text-center text-gray-500 text-sm"
            >
                <p>© {year} MD IMRAJ. All rights reserved.</p>
                
            </motion.div>
        </footer>
    );
};

export default Footer;
