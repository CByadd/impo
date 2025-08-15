import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  const [targetCount, setTargetCount] = useState("");
  const [currentCount, setCurrentCount] = useState(0);
  const [showText, setShowText] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const line = "I blushed because of you only 🍂";
  const [displayedLines, setDisplayedLines] = useState([]);
  const bottomRef = useRef(null); // scroll target

  const handleStart = () => {
    if (targetCount > 0) {
      setShowText(true);
      setDisplayedLines([]);
      setCurrentCount(0);
    }
  };

  useEffect(() => {
    if (showText && currentCount < Number(targetCount)) {
      const timer = setTimeout(() => {
        setDisplayedLines((prev) => [...prev, line]);
        setCurrentCount((prev) => prev + 1);
      }, 100); // speed between lines
      return () => clearTimeout(timer);
    } else if (currentCount === Number(targetCount) && showText) {
      setTimeout(() => setModalOpen(true), 500);
    }
  }, [currentCount, showText, targetCount]);

  // Smooth scroll when new line is added
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [displayedLines]);

  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center p-6">
      {!showText && (
        <div className="bg-white p-6 rounded-xl shadow-md max-w-sm w-full">
          <h1 className="text-2xl font-bold text-pink-600 mb-4">
          
          </h1>
          <input
            type="number"
            placeholder="How many times?(eg. 100)"
            className="border p-2 rounded w-full mb-4"
            value={targetCount}
            onChange={(e) => setTargetCount(e.target.value)}
          />
          <button
            onClick={handleStart}
            className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600"
          >
            Start
          </button>
          <p className="mt-2">and wait till it finish</p>
        </div>
      )}

      {showText && (
        <div className="w-full max-w-lg">
          <h2 className="text-xl font-semibold text-pink-700 mb-4">
            Count: {currentCount} / {targetCount}
          </h2>
          <div className="space-y-1">
            {displayedLines.map((text, i) => (
              <TypewriterLine key={i} index={i + 1} text={text} />
            ))}
            <div ref={bottomRef} />
          </div>
        </div>
      )}

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-6 rounded-xl shadow-lg text-center"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <h2 className="text-2xl font-bold text-pink-600 mb-2">Done! 💖</h2>
              <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1755281231/20250815_131123_portraitss_1_xcr89b.png" alt="logo" />
              <p className="mb-4">
               Now You Belive?
              </p>
              <button
                onClick={() => setModalOpen(false)}
                className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TypewriterLine({ text, index }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, 30); // speed of letters
    return () => clearInterval(interval);
  }, [text]);

  return (
    <div className="bg-white p-2 rounded shadow flex gap-2">
      <span className="text-pink-500 font-bold">{index}.</span>
      <span>{displayed}</span>
    </div>
  );
}
