import { APIRequestContext, request } from '@playwright/test';

export class BaseAPI {
    protected context!: APIRequestContext;
    protected baseURL: string;

    constructor(baseURL: string) {
        this.baseURL = baseURL;
    }

    /**
     * Inicializa el contexto de la API
     */
    async init(): Promise<void> {
        this.context = await request.newContext({
            baseURL: this.baseURL,
        });
    }

    /**
     * Realiza una petición GET
     * @param endpoint El endpoint a consultar
     * @param params Parámetros de la consulta
     */
    async get(endpoint: string, params?: Record<string, string>): Promise<any> {
        const response = await this.context.get(endpoint, {
            params,
        });
        return await response.json();
    }

    /**
     * Realiza una petición POST
     * @param endpoint El endpoint a consultar
     * @param data Datos a enviar
     */
    async post(endpoint: string, data: any): Promise<any> {
        const response = await this.context.post(endpoint, {
            data,
        });
        return await response.json();
    }

    /**
     * Realiza una petición PUT
     * @param endpoint El endpoint a consultar
     * @param data Datos a enviar
     */
    async put(endpoint: string, data: any): Promise<any> {
        const response = await this.context.put(endpoint, {
            data,
        });
        return await response.json();
    }

    /**
     * Realiza una petición DELETE
     * @param endpoint El endpoint a consultar
     */
    async delete(endpoint: string): Promise<any> {
        const response = await this.context.delete(endpoint);
        return await response.json();
    }

    /**
     * Cierra el contexto de la API
     */
    async dispose(): Promise<void> {
        await this.context.dispose();
    }
} 