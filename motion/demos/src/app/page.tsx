"use client";
import React from "react";
import { motion } from "motion/react";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0, scale: 1.5 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-extrabold mb-10 text-red-700"
      >
        Welcome to Motion!
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, y: 250, scale: 0.5 }}
        animate={{ opacity: 1, y: 0, scale: [.5,1,1,.5]}}
        transition={{ duration: 0.5, delay: 0.4 , ease: "easeIn"}}
        className="box"
      ></motion.div>
    </div>
  );
};

export default Home;
