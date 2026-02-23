import { HttpResponse } from '../models/http-response-model';

// 200 OK: Requisição bem-sucedida
export const ok = async (data: unknown): Promise<HttpResponse> => {
  return {
    statusCode: 200,
    body: data,
  };
};

// 201 Created: Recurso criado com sucesso
export const created = async (data: unknown): Promise<HttpResponse> => {
  return {
    statusCode: 201,
    body: data,
  };
};

// 204 No Content: Requisição bem-sucedida, mas sem corpo de resposta
export const noContent = async (): Promise<HttpResponse> => {
  return {
    statusCode: 204,
    body: null,
  };
};

// 400 Bad Request: Erro no lado do cliente (requisição inválida)
export const badRequest = async (error: unknown): Promise<HttpResponse> => {
  return {
    statusCode: 400,
    body: error,
  };
};

// 401 Unauthorized: Não autorizado, falha de autenticação
export const unauthorized = async (error: unknown): Promise<HttpResponse> => {
  return {
    statusCode: 401,
    body: error,
  };
};

// 403 Forbidden: Acesso proibido, autorização falhou
export const forbidden = async (error: unknown): Promise<HttpResponse> => {
  return {
    statusCode: 403,
    body: error,
  };
};

// 404 Not Found: Recurso não encontrado
export const notFound = async (error: unknown): Promise<HttpResponse> => {
  return {
    statusCode: 404,
    body: error,
  };
};

// 409 Conflict: Conflito com o estado atual do recurso
export const conflict = async (error: unknown): Promise<HttpResponse> => {
  return {
    statusCode: 409,
    body: error,
  };
};

// 422 Unprocessable Entity: Entidade não processável (erro de validação)
export const unprocessableEntity = async (error: unknown): Promise<HttpResponse> => {
  return {
    statusCode: 422,
    body: error,
  };
};

// 500 Internal Server Error: Erro inesperado no servidor
export const serverError = async (error: unknown): Promise<HttpResponse> => {
  return {
    statusCode: 500,
    body: error,
  };
};
