import { API_URL } from "./config";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// The server answers in English; show the user-facing ones in Spanish
const messages: Record<string, string> = {
  "Invalid credentials": "Correo o contraseña incorrectos",
  "User already exists": "Ya existe un usuario con ese correo",
  "Invalid or expired token": "Tu sesión expiró, inicia sesión de nuevo",
};

type Options = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  token?: string | null;
};

export async function api<T>(
  path: string,
  { method = "GET", body, token }: Options = {},
): Promise<T> {
  let res: Response;

  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, "No se pudo conectar con el servidor");
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const serverMessage: string | undefined = data?.error;
    throw new ApiError(
      res.status,
      (serverMessage && messages[serverMessage]) ??
        serverMessage ??
        "Error inesperado",
    );
  }

  return data as T;
}
