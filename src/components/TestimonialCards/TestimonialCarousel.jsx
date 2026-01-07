import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 items: [{id,name,role,avatar,rating,quote}]
 interval: ms
*/
export default function TestimonialsCarousel({ items = [], interval = 4000 }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef();

  useEffect(() => {
    start();
    return stop;
    // eslint-disable-next-line
  }, [index, items]);

  function start() {
    stop();
    timerRef.current = setTimeout(() => {
      setIndex((i) => (i + 1) % items.length);
    }, interval);
  }

  function stop() {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  if (!items || items.length === 0) return null;

  return (
    <div className="relative" onMouseEnter={stop} onMouseLeave={start}>
      <AnimatePresence>
        <motion.blockquote
          key={items[index].id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.35 }}
          className="bg-white p-6 rounded-xl shadow"
        >
          <div className="flex items-center gap-4">
            <img
              src={items[index].avatar}
              alt={items[index].name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <div className="font-heading">{items[index].name}</div>
              <div className="text-xs text-slate-500">{items[index].role}</div>
            </div>
            <div className="ml-auto text-amber-500">
              {Array.from({ length: items[index].rating }).map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>
          </div>
          <p className="mt-4 text-slate-700">“{items[index].quote}”</p>
        </motion.blockquote>
      </AnimatePresence>

      <div className="flex gap-2 mt-3 justify-center">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full ${
              i === index ? "bg-primary" : "bg-slate-300"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}

// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import TestimonialCard from "./TestimonialCard";

// const TestimonialCarousel = ({ testimonials, autoPlayInterval = 5000 }) => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);

//   useEffect(() => {
//     if (isPaused) return;

//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % testimonials.length);
//     }, autoPlayInterval);

//     return () => clearInterval(interval);
//   }, [testimonials.length, autoPlayInterval, isPaused]);

//   const goToSlide = (index) => {
//     setCurrentIndex(index);
//   };

//   const goToPrevious = () => {
//     setCurrentIndex(
//       (prev) => (prev - 1 + testimonials.length) % testimonials.length
//     );
//   };

//   const goToNext = () => {
//     setCurrentIndex((prev) => (prev + 1) % testimonials.length);
//   };

//   return (
//     <div
//       className="relative max-w-4xl mx-auto"
//       onMouseEnter={() => setIsPaused(true)}
//       onMouseLeave={() => setIsPaused(false)}
//     >
//       <div className="relative overflow-hidden">
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={currentIndex}
//             initial={{ x: 300, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             exit={{ x: -300, opacity: 0 }}
//             transition={{ duration: 0.3 }}
//           >
//             <TestimonialCard {...testimonials[currentIndex]} />
//           </motion.div>
//         </AnimatePresence>
//       </div>

//       <button
//         onClick={goToPrevious}
//         className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//       >
//         <svg
//           className="w-6 h-6 text-gray-600"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M15 19l-7-7 7-7"
//           />
//         </svg>
//       </button>

//       <button
//         onClick={goToNext}
//         className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
//       >
//         <svg
//           className="w-6 h-6 text-gray-600"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M9 5l7 7-7 7"
//           />
//         </svg>
//       </button>

//       <div className="flex items-center justify-center gap-2 mt-6">
//         {testimonials.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => goToSlide(index)}
//             className={`w-2 h-2 rounded-full transition-all ${
//               index === currentIndex
//                 ? "bg-blue-600 w-8"
//                 : "bg-gray-300 hover:bg-gray-400"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default TestimonialCarousel;
