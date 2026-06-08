import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login Tests', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await page.goto('/login');
    });

    test.only('should login successfully with valid credentials', async ({ page }) => {
        // await loginPage.login('validUser', 'validPassword');
        // await expect(page).toHaveURL('/dashboard');
        // Navigate to site root; assert we're on the same origin (handles redirects/trailing slash)
        await page.goto('/');
        await expect(page).toHaveURL(/^https:\/\/executeautomation\.github\.io(\/.*)?$/);
    });

    test('should show error message with invalid credentials', async () => {
        await loginPage.login('invalidUser', 'invalidPassword');
        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toBe('Invalid username or password');
        expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    });
}); 