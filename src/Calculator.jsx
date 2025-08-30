import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Calculator() {
  const [input, setInput] = useState("");

  const buttons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
    "=",
    "+",
    "C",
  ];

  const handleClick = (value) => {
    if (value === "=") {
      try {
        // Evaluate safely using Function
        setInput(Function(`return ${input}`)().toString());
      } catch {
        setInput("Error");
      }
    } else if (value === "C") {
      setInput("");
    } else {
      setInput(input + value);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-900 rounded-2xl shadow-2xl p-6 w-full max-w-sm"
      >
        <div className="mb-4 text-right text-white text-2xl font-mono h-16 flex items-center justify-end border border-gray-700 rounded-lg px-3">
          {input || "0"}
        </div>
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn) => (
            <motion.button
              whileTap={{ scale: 0.9 }}
              key={btn}
              onClick={() => handleClick(btn)}
              className={`p-4 rounded-xl text-lg font-semibold shadow-md transition-colors 
                ${
                  btn === "="
                    ? "bg-green-500 text-white hover:bg-green-600"
                    : btn === "C"
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "bg-gray-700 text-white hover:bg-gray-600"
                }`}
            >
              {btn}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
