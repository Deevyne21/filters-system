import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const FilterSection = ({ section, activeValues, onFilterChange }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleCheckboxChange = (value) => {
    onFilterChange(section.key, value);
  };

  const renderCheckboxes = () => (
    <div className="space-y-2">
      {section.options.map((option) => {
        const isActive = Array.isArray(activeValues)
          ? activeValues.includes(option.value)
          : activeValues === option.value;

        return (
          <label
            key={option.value}
            className="flex items-center cursor-pointer group"
          >
            <input
              type="checkbox"
              checked={isActive}
              onChange={() => handleCheckboxChange(option.value)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700 group-hover:text-gray-900">
              {option.label}
            </span>
            {option.count && (
              <span className="ml-auto text-xs text-gray-400">
                {option.count}
              </span>
            )}
          </label>
        );
      })}
    </div>
  );

  const renderDropdown = () => (
    <select
      value={activeValues || ""}
      onChange={(e) => onFilterChange(section.key, e.target.value)}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="">Select {section.label}</option>
      {section.options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );

  return (
    <div className="border-b border-gray-200 pb-4 last:border-0">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full text-left"
      >
        <span className="font-medium text-gray-900">{section.label}</span>
        <motion.svg
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-5 h-5 text-gray-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </motion.svg>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-3 overflow-hidden"
          >
            {section.type === "checkbox" && renderCheckboxes()}
            {section.type === "dropdown" && renderDropdown()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FilterSection;
