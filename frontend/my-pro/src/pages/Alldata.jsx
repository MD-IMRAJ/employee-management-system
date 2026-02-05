import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiTrash2, FiEdit2, FiEye, FiX, FiSearch } from "react-icons/fi";

function Alldata() {
  const [details, setDetails] = useState([]);
  const [search, setSearch] = useState("");
  const [force, setForce] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch data
  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5000/api/contact")
      .then((res) => setDetails(res.data.payload || []))
      .catch((err) => console.error("Error fetching data:", err))
      .finally(() => setLoading(false));
  }, [force]);

  // Search filter (robust phone number search)
  const filtered = details.filter((item) => {
    const phno = String(item.phno || "").replace(/\D/g, ""); // remove non-digit characters
    const query = search.replace(/\D/g, ""); // remove non-digit characters from search
    return phno.includes(query);
  });

  const editUser = (id) => navigate(`/admin/update-user/${id}`);

  const confirmDelete = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const deleteUser = () => {
    if (!selectedUser) return;
    axios
      .delete(`http://localhost:5000/api/contact/${selectedUser._id}`)
      .then(() => {
        alert("✅ Deleted successfully!");
        setForce(force + 1);
      })
      .catch(() => alert("❌ Failed to delete"))
      .finally(() => {
        setShowModal(false);
        setSelectedUser(null);
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 pt-24 pb-16">
      <motion.h1
        className="text-4xl font-extrabold text-center text-purple-700 mb-10 tracking-wide"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        ✨ All Users Data
      </motion.h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-12">
        <div className="relative w-[90%] md:w-[40%]">
          <FiSearch className="absolute left-3 top-3 text-gray-400 text-xl" />
          <input
            type="text"
            placeholder="Search by phone number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/60 backdrop-blur-md border border-purple-200 rounded-xl py-2 pl-10 pr-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          />
        </div>
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <div className="flex justify-center items-center h-60">
          <motion.div
            className="w-14 h-14 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1 }}
          />
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No matching users found 😔</p>
      ) : (
        <motion.div
          layout
          className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6"
        >
          <AnimatePresence>
            {filtered.map((data, index) => (
              <motion.div
                key={data._id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                className="bg-white/70 backdrop-blur-lg border border-white/40 rounded-2xl shadow-lg p-6 flex flex-col items-center justify-between hover:shadow-2xl transition-all duration-300"
              >
                <motion.div
                  className="w-20 h-20 bg-purple-200 text-purple-800 flex items-center justify-center text-3xl font-bold rounded-full mb-4 shadow-inner"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 1 }}
                >
                  {data.first_name ? data.first_name.charAt(0).toUpperCase() : "?"}
                </motion.div>

                <h3 className="text-xl font-semibold text-gray-800 mb-1 capitalize">
                  {data.first_name || "Unknown"}
                </h3>
                <p className="text-gray-500 text-sm mb-3">
                  {data.last_name || "No last name"}
                </p>
                {/* <p className="text-gray-500 text-sm mb-3">
                  {data.phno || "phone number"}
                </p> */}

                <div className="flex justify-center gap-3 mt-2">
                  <Link
                    to={`/admin/user-details/${data._id}`}
                    state={data}
                    className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg p-2 transition flex items-center justify-center"
                  >
                    <FiEye size={18} />
                  </Link>

                  <button
                    onClick={() => editUser(data._id)}
                    className="bg-green-500 hover:bg-green-600 text-white rounded-lg p-2 transition flex items-center justify-center"
                  >
                    <FiEdit2 size={18} />
                  </button>

                  <button
                    onClick={() => confirmDelete(data)}
                    className="bg-red-500 hover:bg-red-600 text-white rounded-lg p-2 transition flex items-center justify-center"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm text-center relative"
              initial={{ scale: 0.8, y: -40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 40 }}
              transition={{ type: "spring", stiffness: 120 }}
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-3">⚠ Confirm Delete</h2>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-red-600">
                  {selectedUser?.first_name}
                </span>
                ? This action cannot be undone.
              </p>

              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 rounded-md bg-gray-200 text-gray-700 hover:bg-gray-300 flex items-center gap-2 transition"
                >
                  <FiX /> Cancel
                </button>

                <motion.button
                  onClick={deleteUser}
                  whileTap={{ scale: 0.9 }}
                  className="px-5 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 flex items-center gap-2 transition"
                >
                  <FiTrash2 /> Delete
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Alldata;
