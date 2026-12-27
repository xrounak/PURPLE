const URL = import.meta.env.VITE_SERVER_URL;

export class ApiError extends Error {
  public readonly status: number;
  fieldErrors?: Record<string, string>
  constructor(
    status:number,
    message: string,
    fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.status=status
    this.name = "ApiError";
    this.fieldErrors = fieldErrors
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit,
  accessToken?: string,
): Promise<T> {
  const { headers: cutstomHeaders, ...rest } = options;
  const headers = new Headers(cutstomHeaders);

  if (!headers.has("Content-Type"))
    headers.set("Content-Type", "application/json");

  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);

  const res = await fetch(`${URL}${path}`, {
    ...rest,
    credentials: "include",
    headers,
  });

  if (res.status === 204) return undefined as T;

  let data;

  try {
    data = await res.json();
  } catch {
    data = null;
  }

  // console.log(data.fieldErrors);

      // console.log(data);
  if (!res.ok)
    throw new ApiError(res.status, data?.message || "API response is not ok",data.fieldErrors);

  return data as T;
}
