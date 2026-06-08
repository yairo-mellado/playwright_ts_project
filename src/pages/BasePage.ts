import { Page } from '@playwright/test';

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Navega a una URL específica
     * @param url La URL a la que navegar
     */
    async navigate(url: string): Promise<void> {
        await this.page.goto(url);
    }

    /**
     * Espera a que un elemento sea visible
     * @param selector El selector del elemento
     */
    async waitForElement(selector: string): Promise<void> {
        await this.page.waitForSelector(selector, { state: 'visible' });
    }

    /**
     * Hace clic en un elemento
     * @param selector El selector del elemento
     */
    async click(selector: string): Promise<void> {
        await this.waitForElement(selector);
        await this.page.click(selector);
    }

    /**
     * Escribe texto en un elemento
     * @param selector El selector del elemento
     * @param text El texto a escribir
     */
    async type(selector: string, text: string): Promise<void> {
        await this.waitForElement(selector);
        await this.page.fill(selector, text);
    }

    /**
     * Obtiene el texto de un elemento
     * @param selector El selector del elemento
     * @returns El texto del elemento
     */
    async getText(selector: string): Promise<string> {
        await this.waitForElement(selector);
        return await this.page.textContent(selector) || '';
    }

    /**
     * Verifica si un elemento está visible
     * @param selector El selector del elemento
     * @returns true si el elemento está visible, false en caso contrario
     */
    async isVisible(selector: string): Promise<boolean> {
        return await this.page.isVisible(selector);
    }
} 