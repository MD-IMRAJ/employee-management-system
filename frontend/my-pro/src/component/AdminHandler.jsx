import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { FiTrash2, FiEdit2, FiEye, FiX } from "react-icons/fi";

function AdminHandler() {
  const [details, setDetails] = useState([]);
  const [force, setForce] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/contact")
      .then((res) => setDetails(res.data.payload || []))
      .catch((err) => console.error("Error fetching data:", err));
  }, [force]);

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
        alert("User deleted successfully!");
        setForce(force + 1);
      })
      .catch(() => alert("Failed to delete user"))
      .finally(() => {
        setShowModal(false);
        setSelectedUser(null);
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white py-20">
      <motion.h1
        className="text-5xl font-extrabold text-center text-emerald-400 mb-12"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        🧑‍💻 Jspider Students Data
      </motion.h1>

      {details.length === 0 ? (
        <motion.p
          className="text-center text-gray-300 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          No records found!
        </motion.p>
      ) : (
        <motion.div
          className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.1, duration: 0.4 },
            },
          }}
        >
          {details.map((data) => (
            <motion.div
              key={data._id}
              className="bg-gray-800 rounded-2xl shadow-lg p-6 text-center border border-gray-700 hover:border-emerald-400 hover:shadow-emerald-400/20 transition duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Avatar Circle */}
              <div className="w-20 h-20 mx-auto bg-emerald-600/20 text-emerald-400 flex items-center justify-center text-2xl font-bold rounded-full mb-4 shadow-inner">
                {data.first_name ? data.first_name.charAt(0).toUpperCase() : "?"}
              </div>

              {/* User Info */}
              <h3 className="text-2xl font-semibold text-emerald-300 mb-1">
                {data.first_name || "Unknown"}
              </h3>
              <p className="text-gray-400 mb-4 text-sm">{data.email}</p>

              {/* Action Buttons (Icons only) */}
              <div className="flex justify-center gap-5 mt-3">
                <motion.div whileHover={{ scale: 1.2 }}>
                  <Link
                    to={`/admin/user-details/${data._id}`}
                    state={data}
                    className="p-2 bg-blue-600/80 hover:bg-blue-700 rounded-full text-white transition"
                    title="View Details"
                  >
                    <FiEye size={20} />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.2 }}>
                  <button
                    onClick={() => editUser(data._id)}
                    className="p-2 bg-emerald-600/80 hover:bg-emerald-700 rounded-full text-white transition"
                    title="Edit User"
                  >
                    <FiEdit2 size={20} />
                  </button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.2 }}>
                  <button
                    onClick={() => confirmDelete(data)}
                    className="p-2 bg-red-600/80 hover:bg-red-700 rounded-full text-white transition"
                    title="Delete User"
                  >
                    <FiTrash2 size={20} />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          ))}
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
              className="bg-gray-800 rounded-2xl shadow-2xl p-8 w-[90%] max-w-sm text-center border border-gray-700"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-2xl font-bold text-emerald-400 mb-4">
                Confirm Delete
              </h2>
              <p className="text-gray-300 mb-6">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-red-400">
                  {selectedUser?.first_name}
                </span>
                ? This action cannot be undone.
              </p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex items-center gap-2 px-5 py-2 rounded-md bg-gray-600 hover:bg-gray-700 transition font-medium"
                >
                  <FiX /> Cancel
                </button>
                <button
                  onClick={deleteUser}
                  className="flex items-center gap-2 px-5 py-2 rounded-md bg-red-600 hover:bg-red-700 font-medium text-white transition"
                >
                  <FiTrash2 /> Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AdminHandler;
