import type { ErrorResponse, HttpError } from "@/shared/types/api.types";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function refreshAccessToken(): Promise<boolean> {
	try {
		const refreshRes = await fetch(`${BASE_URL}/api/v1/auth/refresh-token`, {
			method: "POST",
			credentials: "include",
		});

		return refreshRes.ok;
	} catch (e) {
		return false;
	}
}

async function request<T>(
	endpoint: string,
	options: RequestInit = {},
): Promise<T> {
	const headers = new Headers(options.headers);

	if (options.body && !headers.has("Content-Type")) {
		headers.set("Content-Type", "application/json");
	}

	const config: RequestInit = {
		...options,
		headers,
		credentials: "include",
	};

	const response = await fetch(`${BASE_URL}${endpoint}`, config);

	if (response.status === 401) {
		const refreshed = await refreshAccessToken();
		if (refreshed) {
			return request<T>(endpoint, options);
		} else {
			throw new Error("Expired login. Please login again.", {
				cause: "UNAUTHORIZED",
			});
		}
	}

	if (!response.ok) {
		let errorData: Partial<ErrorResponse> = {};

		try {
			errorData = await response.json();
		} catch {}

		const apiError: HttpError = {
			message: errorData.message || "Something went wrong",
			code: errorData.code || "UNKNOWN",
			path: errorData.path || "",
			details: errorData.details || [],
			timestamp: errorData.timestamp || new Date().toISOString(),

			status: response.status,
		};

		throw apiError;
	}

	return response.json();
}

export const httpClient = {
	get: <T>(url: string, options?: RequestInit) =>
		request<T>(url, { ...options, method: "GET" }),

	post: <T>(url: string, body: unknown, options?: RequestInit) =>
		request<T>(url, {
			...options,
			method: "POST",
			body: JSON.stringify(body),
		}),

	patch: <T>(url: string, body: unknown, options?: RequestInit) =>
		request<T>(url, {
			...options,
			method: "PATCH",
			body: JSON.stringify(body),
		}),

	delete: <T>(url: string, options?: RequestInit) =>
		request<T>(url, { ...options, method: "DELETE" }),
};
