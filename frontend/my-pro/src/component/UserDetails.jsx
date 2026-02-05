import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowLeft } from "lucide-react";

function UserDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state;

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600 text-lg">No user data available.</p>
      </div>
    );
  }

  const { first_name, last_name, email, phno, loc } = data;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex justify-center items-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md text-center relative overflow-hidden"
      >
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-5 left-5 text-gray-500 hover:text-gray-700 transition"
        >
          <ArrowLeft size={22} />
        </button>

        {/* Profile Image (Initial Circle) */}
        <motion.div
          whileHover={{ rotate: 10, scale: 1.05 }}
          className="w-24 h-24 mx-auto bg-gradient-to-br from-green-500 to-blue-500 text-white flex items-center justify-center text-3xl font-bold rounded-full mb-5 shadow-lg"
        >
          {first_name ? first_name.charAt(0).toUpperCase() : "?"}
        </motion.div>

        {/* Name */}
        <h3 className="text-2xl font-semibold text-gray-800 mb-1">
          {first_name || "Unknown"} {last_name || ""}
        </h3>

        {/* Email */}
        {email && (
          <div className="flex justify-center items-center text-gray-500 gap-2 mb-4 text-sm">
            <Mail size={16} /> {email}
          </div>
        )}

        {/* Contact Info */}
        <div className="space-y-3 mt-4">
          {/* Phone */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-center gap-3 bg-green-100 text-green-700 px-5 py-2 rounded-full font-medium shadow-sm"
          >
            <Phone size={18} />
            {phno || "No phone available"}
          </motion.div>

          {/* Location */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center justify-center gap-3 bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-medium shadow-sm"
          >
            <MapPin size={18} />
            {loc || "No location provided"}
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-xs text-gray-400"
        >
          Last updated just now ✨
        </motion.div>
      </motion.div>
    </div>
  );
}

export default UserDetails;
