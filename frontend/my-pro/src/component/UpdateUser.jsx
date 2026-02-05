import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Loader2, Save, ArrowLeft } from "lucide-react";

function UpdateUser() {
  const [details, setDetails] = useState({
    first_name: "",
    last_name: "",
    phno: "",
    loc: "",
  });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/contact/${id}`)
      .then((res) => {
        setDetails(res.data.payload || {});
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const submitDetails = (e) => {
    e.preventDefault();
    setUpdating(true);
    axios
      .put(`http://localhost:5000/api/contact/${id}`, details)
      .then(() => {
        alert("✅ User updated successfully!");
        navigate("/admin");
      })
      .catch((err) => {
        alert("❌ Failed to update user");
        console.error(err);
      })
      .finally(() => setUpdating(false));
  };

  if (loading) {
    return (
      <motion.div
        className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900 text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <Loader2 className="w-14 h-14 text-emerald-400 animate-spin mb-6" />
        <p className="text-lg tracking-wider text-emerald-300 animate-pulse">
          Fetching user data...
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900 p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.form
        onSubmit={submitDetails}
        className="relative backdrop-blur-xl bg-white/10 border border-white/20 p-10 rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Gradient Border Glow */}
        <motion.div
          className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-emerald-400 to-teal-300 opacity-20"
          animate={{
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <motion.h2
          className="text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 mb-8 relative z-10"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          🧾 Update User Details
        </motion.h2>

        <div className="space-y-6 relative z-10">
          {/* First Name */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <label className="block text-emerald-300 font-medium mb-1">
              First Name
            </label>
            <input
              name="first_name"
              value={details.first_name}
              onChange={handleChange}
              type="text"
              placeholder="Enter first name"
              className="w-full px-4 py-3 rounded-xl bg-gray-900/70 text-white border border-gray-600 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 outline-none transition-all"
            />
          </motion.div>

          {/* Last Name */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <label className="block text-emerald-300 font-medium mb-1">
              Last Name
            </label>
            <input
              name="last_name"
              value={details.last_name}
              onChange={handleChange}
              type="text"
              placeholder="Enter last name"
              className="w-full px-4 py-3 rounded-xl bg-gray-900/70 text-white border border-gray-600 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 outline-none transition-all"
            />
          </motion.div>

          {/* Phone */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <label className="block text-emerald-300 font-medium mb-1">
              Phone Number
            </label>
            <input
              name="phno"
              value={details.phno}
              onChange={handleChange}
              type="number"
              placeholder="Enter phone number"
              className="w-full px-4 py-3 rounded-xl bg-gray-900/70 text-white border border-gray-600 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 outline-none transition-all"
            />
          </motion.div>

          {/* Location */}
          <motion.div whileHover={{ scale: 1.02 }}>
            <label className="block text-emerald-300 font-medium mb-1">
              Location
            </label>
            <select
              name="loc"
              value={details.loc}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-gray-900/70 text-white border border-gray-600 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/30 outline-none transition-all"
            >
              <option value="">Select Location</option>
              <option value="sim">Sim</option>
              <option value="mobile">Mobile</option>
              <option value="mail">Mail</option>
            </select>
          </motion.div>

          {/* Buttons */}
          <div className="flex justify-between gap-4 mt-8">
            <motion.button
              type="button"
              onClick={() => navigate("/admin")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 w-1/2 py-3 bg-gray-800/60 text-white rounded-xl hover:bg-gray-700 transition-all"
            >
              <ArrowLeft className="w-5 h-5" /> Back
            </motion.button>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={updating}
              className={`flex items-center justify-center gap-2 w-1/2 py-3 font-semibold rounded-xl text-lg shadow-md transition-all ${
                updating
                  ? "bg-emerald-700 text-gray-300 cursor-not-allowed"
                  : "bg-gradient-to-r from-emerald-500 to-teal-400 text-white hover:from-emerald-600 hover:to-teal-500"
              }`}
            >
              {updating ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" /> Updating...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" /> Update User
                </>
              )}
            </motion.button>
          </div>
        </div>
      </motion.form>
    </motion.div>
  );
}

export default UpdateUser;
