import { useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import { parseArrayParam, joinArrayParam } from "../utils/queryHelpers";

/**
 * Returns [filters, setFilters] where filters is an object:
 * { tags: [], author: '', price: 'free' }
 *
 * setFilters merges and writes to search params.
 */
export default function useQueryParams(defaults = {}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(() => {
    const tags = parseArrayParam(searchParams.get("tags"));
    const author = searchParams.get("author") || "";
    const price = searchParams.get("price") || ""; // 'free' or ''
    const timeline = searchParams.get("timeline") || "";
    return {
      tags,
      author,
      price,
      timeline,
      ...defaults,
    };
  }, [searchParams, defaults]);

  function setFilters(next) {
    // merge with current filters
    const merged = { ...filters, ...next };

    const params = new URLSearchParams();

    if (merged.tags && merged.tags.length)
      params.set("tags", joinArrayParam(merged.tags));
    if (merged.author) params.set("author", merged.author);
    if (merged.price) params.set("price", merged.price);
    if (merged.timeline) params.set("timeline", merged.timeline);

    setSearchParams(params, { replace: false });
  }

  return [filters, setFilters];
}

// import { useNavigate, useLocation } from "react-router-dom";
// import { parseQueryString, buildQueryString } from "../utils/queryHelpers";

// export const useQueryParams = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const queryParams = parseQueryString(location.search);

//   const setQueryParams = (newParams, replace = false) => {
//     const merged = replace ? newParams : { ...queryParams, ...newParams };
//     const queryString = buildQueryString(merged);
//     navigate(`${location.pathname}?${queryString}`, { replace: true });
//   };

//   const clearQueryParams = () => {
//     navigate(location.pathname, { replace: true });
//   };

//   return { queryParams, setQueryParams, clearQueryParams };
// };
