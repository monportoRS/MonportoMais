import { api } from "./axios";

export interface LoginResponse {
  token: string;
  usuario: {
    id: number;
    name: string;
    email: string;
    role: string;
    perfis: [];
  };
}

export async function loginService(name: string, password: string): Promise<LoginResponse | null> {
  try {
    const response = await api.post("/auth", {
      login: name, // ✅ conforme o backend espera
      senha: password,
    });
    return response.data;
  } catch (error: any) {
    console.error("Erro no login:", error.response?.data || error.message);
    return null;
  }
}
