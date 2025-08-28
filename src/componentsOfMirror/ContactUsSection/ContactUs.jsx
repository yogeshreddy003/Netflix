import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";         

function ContactUs() {
  const navigate = useNavigate();

  const goBack = () => {
    navigate('/home'); // Go back to previous page
  };

  return (
    <div className="bg-black text-white min-h-screen flex flex-col items-center justify-center p-10 overflow-hidden">
      
      {/* Background subtle red gradient animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 bg-gradient-to-tr from-red-900 via-black to-red-700 blur-3xl z-0"
      ></motion.div>

      {/* Main content animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 text-center"
      >
        <motion.h1
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl font-extrabold mb-5 tracking-wider"
        >
          Contact Us
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mb-2 text-lg"
        >
          Email: support@example.com
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mb-2 text-lg"
        >
          Phone: +91 98765 43210
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mb-6 text-lg"
        >
          Address: 123 Movie Street, Film City, India
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={goBack}
          className="bg-red-600 px-5 py-2 rounded-md hover:bg-red-700 transition-colors"
        >
          Go Back
        </motion.button>
      </motion.div>
    </div>
  );
}

export default ContactUs;
