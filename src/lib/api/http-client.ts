import { API_BASE_URL } from "./config";
import { ApiError, type ApiErrorResponse } from "./errors";

type RequestOptions = Omit<RequestInit, "headers"> & {
  headers?: HeadersInit;
  auth?: boolean;
};

const getAuthToken = (): string | null => {
  // Implement your authentication token retrieval here.
  return null;
};

const handleResponse = async <T>(response: Response): Promise<T> => {
  const contentType = response.headers.get("content-type");

  const data = contentType?.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const error = data as ApiErrorResponse;

    throw new ApiError(
      error.message ?? response.statusText ?? "Request failed",
      response.status,
      error.code,
      error.errors,
    );
  }

  return data as T;
};

export const request = async <T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> => {
  try {
    const { auth = false, headers, ...fetchOptions } = options;

    const requestHeaders = new Headers(headers);

    if (!requestHeaders.has("Content-Type") && fetchOptions.body) {
      requestHeaders.set("Content-Type", "application/json");
    }

    requestHeaders.set("Accept", "application/json");

    if (auth) {
      const token = getAuthToken();

      if (token) {
        requestHeaders.set("Authorization", `Bearer ${token}`);
      }
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...fetchOptions,
      headers: requestHeaders,
      credentials: "include",
    });

    return handleResponse<T>(response);
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const api = {
  get: <T>(endpoint: string, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: "GET" }),

  post: <T>(endpoint: string, body?: unknown, options?: RequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: "POST",
      body: body === undefined ? undefined : JSON.stringify(body),
    }),

  put: <T>(endpoint: string, body?: unknown, options?: RequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: body === undefined ? undefined : JSON.stringify(body),
    }),

  patch: <T>(endpoint: string, body?: unknown, options?: RequestOptions) =>
    request<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: body === undefined ? undefined : JSON.stringify(body),
    }),

  delete: <T>(endpoint: string, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: "DELETE" }),
};
