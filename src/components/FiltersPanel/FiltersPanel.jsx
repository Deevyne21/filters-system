import React from "react";
import FilterSection from "./FilterSection";
import { motion } from "framer-motion";

export default function FiltersPanel({ options = [], filters = {}, onChange }) {
  const toggleCheckbox = (key, value) => {
    const cur = filters[key] || [];
    const next = cur.includes(value)
      ? cur.filter((v) => v !== value)
      : [...cur, value];
    onChange({ ...filters, [key]: next });
  };

  const handleSelect = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <aside className="w-full lg:w-72 p-4 bg-white rounded-xl shadow">
      <h3 className="text-lg font-heading mb-4">Filters</h3>
      <div className="space-y-4">
        {options.map((opt) => (
          <div key={opt.id}>
            <div className="text-sm font-medium mb-2">{opt.label}</div>

            {opt.type === "checkbox" && (
              <div className="flex flex-col gap-2">
                {opt.choices.map((c) => {
                  const checked = (filters[opt.id] || []).includes(c.value);
                  return (
                    <label
                      key={c.value}
                      className="inline-flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="rounded text-primary"
                        checked={checked}
                        onChange={() => toggleCheckbox(opt.id, c.value)}
                      />
                      <span className="text-sm">{c.label}</span>
                    </label>
                  );
                })}
              </div>
            )}

            {opt.type === "select" && (
              <select
                value={filters[opt.id] || ""}
                onChange={(e) => handleSelect(opt.id, e.target.value)}
                className="w-full rounded border px-3 py-2"
              >
                <option value="">All</option>
                {opt.choices.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            )}

            {opt.type === "timeline" && (
              <div className="flex gap-2">
                {opt.choices.map((c) => (
                  <button
                    key={c.value}
                    className={`px-3 py-1 text-sm rounded-full ${
                      filters[opt.id] === c.value
                        ? "bg-primary text-white"
                        : "bg-slate-100"
                    }`}
                    onClick={() => handleSelect(opt.id, c.value)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
