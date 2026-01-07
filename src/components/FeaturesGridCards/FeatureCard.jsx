import React from "react";
import { motion } from "framer-motion";

export default function FeatureCards({ features = [], cols = 3 }) {
  const gridCols =
    cols === 4 ? "grid-cols-1 md:grid-cols-4" : "grid-cols-1 md:grid-cols-3";
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`grid gap-6 ${gridCols}`}
    >
      {features.map((f) => (
        <motion.article
          key={f.id}
          whileHover={{ y: -6 }}
          className="bg-white p-4 rounded-xl shadow"
        >
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-slate-100 text-xl">
              {f.icon}
            </div>
            <div>
              <h4 className="font-heading text-sm">{f.title}</h4>
              <p className="text-sm text-slate-600">{f.description}</p>
            </div>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
