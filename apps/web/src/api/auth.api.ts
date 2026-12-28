
import { apiFetch } from "./client";

export interface User {
    id:number,
    name:string,
    email:string,
    username:string
}

export interface AuthResponse {
    success:boolean,
    user:User,
    accessToken:string
}

export interface LoginPayload {
    username : string,
    password :string
}

export async function loginRequest (payload: LoginPayload):Promise<AuthResponse> {
  const options: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  };

  return apiFetch("/auth/login", options);
}

export async function logoutRequest():Promise<{success : boolean, message?:string}> {
  const options: RequestInit = {
    method: "POST",
  };

  return apiFetch("/auth/logout", options);
}

let refreshPromise: Promise<AuthResponse> | null = null;

export function refreshRequest(): Promise<AuthResponse> {
  if (!refreshPromise) {
    refreshPromise = apiFetch<AuthResponse>("/auth/refresh", {
      method: "POST",
    }).finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}
