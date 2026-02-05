import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { User, Phone, MapPin, SendHorizonal } from "lucide-react";

function Contact() {
  const [details, setDetails] = useState({
    first_name: "",
    last_name: "",
    phno: "",
    loc: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  };

  const submitDetails = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/contact", details);
      setSubmitted(true);
      setDetails({ first_name: "", last_name: "", phno: "", loc: "" });
      setTimeout(() => setSubmitted(false), 3000);
    } catch {
      alert("❌ Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-indigo-50 via-purple-50 to-pink-50 p-6 relative overflow-hidden">
      {/* Animated Background Circles */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-purple-300 rounded-full opacity-20 blur-2xl"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-40 h-40 bg-pink-300 rounded-full opacity-20 blur-2xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      {/* Form Card */}
      <motion.form
        onSubmit={submitDetails}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-lg backdrop-blur-lg bg-white/60 shadow-2xl border border-white/30 rounded-3xl p-10"
      >
        <h2 className="text-3xl font-extrabold text-center text-purple-700 mb-8 tracking-wide">
          ✨ Get in Touch
        </h2>

        <div className="grid gap-6">
          {/* First Name */}
          <div className="relative">
            <User className="absolute left-3 top-3 text-purple-400" size={20} />
            <input
              type="text"
              name="first_name"
              value={details.first_name}
              onChange={handleChange}
              placeholder="First Name"
              className="w-full pl-10 pr-3 py-2 rounded-xl border border-purple-300 focus:ring-2 focus:ring-purple-400 focus:outline-none bg-white/80"
              required
            />
          </div>

          {/* Last Name */}
          <div className="relative">
            <User className="absolute left-3 top-3 text-purple-400" size={20} />
            <input
              type="text"
              name="last_name"
              value={details.last_name}
              onChange={handleChange}
              placeholder="Last Name"
              className="w-full pl-10 pr-3 py-2 rounded-xl border border-purple-300 focus:ring-2 focus:ring-purple-400 focus:outline-none bg-white/80"
              required
            />
          </div>

          {/* Phone */}
          <div className="relative">
            <Phone className="absolute left-3 top-3 text-purple-400" size={20} />
            <input
              type="number"
              name="phno"
              value={details.phno}
              onChange={handleChange}
              placeholder="Contact Number"
              className="w-full pl-10 pr-3 py-2 rounded-xl border border-purple-300 focus:ring-2 focus:ring-purple-400 focus:outline-none bg-white/80"
              required
            />
          </div>

          {/* Location */}
          <div className="relative">
            <MapPin className="absolute left-3 top-3 text-purple-400" size={20} />
            <select
              name="loc"
              value={details.loc}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 rounded-xl border border-purple-300 focus:ring-2 focus:ring-purple-400 focus:outline-none bg-white/80"
              required
            >
              <option value="">Select Location</option>
              <option value="sim">Sim</option>
              <option value="mobile">Mobile</option>
              <option value="mail">Mail</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          disabled={loading}
          className="mt-8 w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
        >
          {loading ? "Submitting..." : "Submit"}
          <SendHorizonal className="w-5 h-5" />
        </motion.button>

        {/* Success Message */}
        {submitted && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-green-600 font-medium text-center mt-4"
          >
            ✅ Thank you! Your details have been submitted.
          </motion.p>
        )}
      </motion.form>
    </div>
  );
}

export default Contact;
