// src/app/features/auth/auth.model.ts

/**
 * Interface para os dados enviados no login
 */
export interface LoginRequest {
    username: string; // ou email, dependendo do sistema
    password: string;
}

/**
 * Interface para a resposta do backend ao fazer login
 */
export interface LoginResponse {
    accessToken: string;
    refreshToken?: string; // se você estiver usando refresh token
    expiresIn: number; // tempo de expiração em segundos
    user: AuthUser; // informações básicas do usuário autenticado
}

/**
 * Interface para os dados do usuário autenticado
 */
export interface AuthUser {
    id: number;
    username: string;
    email?: string;
    role: string; // exemplo: "admin", "secretariado", "tecnico"
}
