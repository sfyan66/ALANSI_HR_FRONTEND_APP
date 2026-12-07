export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

console.log(API_BASE_URL);

export const getApiUrl = () => API_BASE_URL;
