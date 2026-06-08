import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    // Selectores
    private readonly usernameInput = '#username';
    private readonly passwordInput = '#password';
    private readonly loginButton = '#login-button';
    private readonly errorMessage = '.error-message';

    constructor(page: Page) {
        super(page);
    }

    /**
     * Realiza el login en la aplicación
     * @param username Nombre de usuario
     * @param password Contraseña
     */
    async login(username: string, password: string): Promise<void> {
        await this.type(this.usernameInput, username);
        await this.type(this.passwordInput, password);
        await this.click(this.loginButton);
    }

    /**
     * Obtiene el mensaje de error
     * @returns El texto del mensaje de error
     */
    async getErrorMessage(): Promise<string> {
        return await this.getText(this.errorMessage);
    }

    /**
     * Verifica si el mensaje de error está visible
     * @returns true si el mensaje de error está visible
     */
    async isErrorMessageVisible(): Promise<boolean> {
        return await this.isVisible(this.errorMessage);
    }
} 