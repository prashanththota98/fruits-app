import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLeaf } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-primary/10 py-12 text-white mt-5">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="container flex justify-between items-center "
      >
        <div className="flex gap-2 items-center uppercase font-bold">
          <p className="text-primary">Fruit</p>
          <p className="text-secondary">Store</p>
          <FaLeaf className="text-green-500" />
        </div>
        <div className="flex items-center gap-3 text-3xl text-gray-700">
          <FaInstagram />
          <FaFacebookF />
          <FaTwitter />
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
