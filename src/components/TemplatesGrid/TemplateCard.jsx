import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

/**
 Props:
  - template: {id,title,author,price,tags,preview}
  - onSelect(template)
*/
export default function TemplateCard({ template, onSelect }) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative bg-white rounded-xl shadow overflow-hidden"
    >
      <div className="aspect-video bg-slate-100 overflow-hidden">
        <img
          src={template.preview}
          alt={template.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-3">
        <div className="flex items-start">
          <div>
            <h5 className="font-heading text-sm">{template.title}</h5>
            <div className="text-xs text-slate-500">{template.author}</div>
          </div>
          <div className="ml-auto text-sm font-semibold">
            {template.price ? `$${template.price}` : "Free"}
          </div>
        </div>
        <div className="mt-3 flex gap-2 flex-wrap">
          {template.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-1 rounded-full bg-slate-100"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Hover overlay with CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.15 }}
        className="absolute inset-0 bg-black/30 flex items-center justify-center p-4 opacity-0"
      >
        <div className="flex gap-3">
          <button
            onClick={() => onSelect && onSelect(template)}
            className="bg-primary text-white px-4 py-2 rounded-lg"
          >
            Use Template
          </button>
          <button
            onClick={() => navigate(`/template/${template.id}`)}
            className="bg-white text-slate-900 px-3 py-2 rounded-lg"
          >
            Preview
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// import { motion } from "framer-motion";
// import { useState } from "react";

// const TemplateCard = ({
//   id,
//   title,
//   tags,
//   author,
//   price,
//   preview,
//   onSelect,
// }) => {
//   const [isHovered, setIsHovered] = useState(false);

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.95 }}
//       animate={{ opacity: 1, scale: 1 }}
//       whileHover={{ y: -8 }}
//       onHoverStart={() => setIsHovered(true)}
//       onHoverEnd={() => setIsHovered(false)}
//       className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow cursor-pointer relative"
//     >
//       <div className="relative h-48 bg-gradient-to-br from-blue-50 to-purple-50 overflow-hidden">
//         {preview ? (
//           <img
//             src={preview}
//             alt={title}
//             className="w-full h-full object-cover"
//           />
//         ) : (
//           <div className="w-full h-full flex items-center justify-center text-gray-400">
//             <span className="text-6xl">📄</span>
//           </div>
//         )}

//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: isHovered ? 1 : 0 }}
//           className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center"
//         >
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             onClick={() => onSelect(id)}
//             className="px-6 py-3 bg-white text-gray-900 rounded-lg font-medium hover:bg-gray-100"
//           >
//             Use Template
//           </motion.button>
//         </motion.div>
//       </div>

//       <div className="p-4">
//         <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
//           {title}
//         </h3>

//         <div className="flex items-center text-sm text-gray-600 mb-3">
//           <span>By {author}</span>
//           {price !== undefined && (
//             <span className="ml-auto font-semibold text-blue-600">
//               {price === 0 ? "Free" : `$${price}`}
//             </span>
//           )}
//         </div>

//         <div className="flex flex-wrap gap-2">
//           {tags.slice(0, 3).map((tag, index) => (
//             <span
//               key={index}
//               className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
//             >
//               {tag}
//             </span>
//           ))}
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default TemplateCard;
