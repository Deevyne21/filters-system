// export const parseQueryString = (search) => {
//   const params = new URLSearchParams(search);
//   const result = {};

//   for (let [key, value] of params.entries()) {
//     if (result[key]) {
//       result[key] = Array.isArray(result[key])
//         ? [...result[key], value]
//         : [result[key], value];
//     } else {
//       result[key] = value;
//     }
//   }

//   return result;
// };

// export const buildQueryString = (params) => {
//   const searchParams = new URLSearchParams();

//   Object.entries(params).forEach(([key, value]) => {
//     if (Array.isArray(value)) {
//       value.forEach((v) => searchParams.append(key, v));
//     } else if (value) {
//       searchParams.set(key, value);
//     }
//   });

//   return searchParams.toString();
// };

// small helpers for parsing/writing arrays in query params
export function parseArrayParam(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return value.split(",").filter(Boolean);
}

export function joinArrayParam(arr) {
  if (!arr || !arr.length) return undefined;
  return arr.join(",");
}
