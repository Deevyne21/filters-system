import { useEffect, useMemo, useState } from "react";
import TemplateCard from "./TemplateCard";
import { useFilteredTemplates } from "../../hooks/useFilters";

export default function TemplatesGrid({
  templates = [],
  filters = {},
  pageSize = 6,
  onSelect,
}) {
  const filtered = useFilteredTemplates(templates, filters);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const [page, setPage] = useState(1);

  useEffect(() => setPage(1), [filters]);

  const pageData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pageData.map((t) => (
          <TemplateCard key={t.id} template={t} onSelect={onSelect} />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="px-3 py-1 rounded border disabled:opacity-40"
        >
          Prev
        </button>
        <div className="text-sm">
          {page} / {totalPages}
        </div>
        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          className="px-3 py-1 rounded border disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}

// import { useState, useMemo } from "react";
// import { motion } from "framer-motion";
// import TemplateCard from "./TemplateCard";

// const TemplateGrid = ({ templates, filters, itemsPerPage = 12 }) => {
//   const [currentPage, setCurrentPage] = useState(1);

//   const filteredTemplates = useMemo(() => {
//     return templates.filter((template) => {
//       return Object.entries(filters).every(([key, values]) => {
//         if (!values || (Array.isArray(values) && values.length === 0))
//           return true;

//         const filterValues = Array.isArray(values) ? values : [values];

//         if (key === "tags") {
//           return filterValues.some((v) => template.tags.includes(v));
//         }

//         if (key === "price") {
//           if (values === "free") return template.price === 0;
//           if (values === "paid") return template.price > 0;
//         }

//         return filterValues.includes(template[key]);
//       });
//     });
//   }, [templates, filters]);

//   const totalPages = Math.ceil(filteredTemplates.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const paginatedTemplates = filteredTemplates.slice(
//     startIndex,
//     startIndex + itemsPerPage
//   );

//   const handleSelectTemplate = (id) => {
//     console.log("Selected template:", id);
//   };

//   return (
//     <div>
//       <div className="mb-4 text-sm text-gray-600">
//         Showing {startIndex + 1}-
//         {Math.min(startIndex + itemsPerPage, filteredTemplates.length)} of{" "}
//         {filteredTemplates.length} templates
//       </div>

//       <motion.div
//         layout
//         className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
//       >
//         {paginatedTemplates.map((template) => (
//           <TemplateCard
//             key={template.id}
//             {...template}
//             onSelect={handleSelectTemplate}
//           />
//         ))}
//       </motion.div>

//       {totalPages > 1 && (
//         <div className="flex items-center justify-center gap-2">
//           <button
//             onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
//             disabled={currentPage === 1}
//             className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
//           >
//             Previous
//           </button>

//           <div className="flex gap-1">
//             {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
//               <button
//                 key={page}
//                 onClick={() => setCurrentPage(page)}
//                 className={`w-10 h-10 rounded-md ${
//                   currentPage === page
//                     ? "bg-blue-600 text-white"
//                     : "border border-gray-300 hover:bg-gray-50"
//                 }`}
//               >
//                 {page}
//               </button>
//             ))}
//           </div>

//           <button
//             onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
//             disabled={currentPage === totalPages}
//             className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
//           >
//             Next
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default TemplateGrid;
