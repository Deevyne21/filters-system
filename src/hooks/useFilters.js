import { useMemo } from "react";

/**
 * apply client-side filters to dataset
 * filters: { tags:[], author:'', price:'', timeline:'' }
 */
export function useFilteredTemplates(templates, filters) {
  return useMemo(() => {
    if (!templates) return [];
    return templates.filter((t) => {
      // tags (all tags selected must be included)
      if (filters.tags && filters.tags.length) {
        const ok = filters.tags.every((tag) => t.tags.includes(tag));
        if (!ok) return false;
      }
      // author
      if (
        filters.author &&
        filters.author !== "" &&
        t.author !== filters.author
      )
        return false;
      // price: 'free' or ''
      if (filters.price === "free" && t.price && t.price > 0) return false;
      // timeline is ignored for mock data, implement as needed
      return true;
    });
  }, [templates, filters]);
}

// import { useQueryParams } from "./useQueryParams";

// export const useFilters = (filterOptions) => {
//   const { queryParams, setQueryParams } = useQueryParams();

//   const activeFilters = queryParams;

//   const updateFilter = (filterKey, value) => {
//     const currentValues = queryParams[filterKey];
//     let newValue;

//     if (Array.isArray(currentValues)) {
//       newValue = currentValues.includes(value)
//         ? currentValues.filter((v) => v !== value)
//         : [...currentValues, value];
//     } else if (currentValues === value) {
//       newValue = null;
//     } else {
//       newValue = value;
//     }

//     setQueryParams({ [filterKey]: newValue });
//   };

//   const clearFilters = () => {
//     setQueryParams({}, true);
//   };

//   return { activeFilters, updateFilter, clearFilters };
// };
